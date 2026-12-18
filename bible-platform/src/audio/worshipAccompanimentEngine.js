import { CacheStorage, DrumMachine, Reverb, Soundfont, SplendidGrandPiano } from 'smplr';
import { WORSHIP_AUDIO_CACHE_NAME } from './offlineWorshipStorage';
import { transposeChordSymbol } from './chordArrangementEngine';

function createFallbackHallConvolver(ctx) {
  const sampleRate = ctx.sampleRate || 44100;
  const length = Math.floor(sampleRate * 1.9);
  const impulse = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) {
      const decay = Math.pow(1 - i / length, 2.8);
      data[i] = (Math.random() * 2 - 1) * decay * 0.45;
    }
  }
  const convolver = ctx.createConvolver();
  convolver.buffer = impulse;
  return convolver;
}

// 초기 로딩 속도를 높이면서 전 음역대(C2~C6) 자연스러운 피아노 음색을 유지하기 위한 샘플 분포
const PIANO_NOTE_SPREAD = [
  36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81, 84,
];

export const TRACK_KEYS = ['melody', 'piano', 'guitar', 'strings', 'bass', 'pad', 'drums'];

export const TRACK_META = {
  melody: { label: '멜로디', icon: '🎶', color: '#2dd4bf' },
  piano: { label: '피아노', icon: '🎹', color: '#d4af37' },
  guitar: { label: '어쿠스틱 기타', icon: '🎸', color: '#f59e0b' },
  strings: { label: '스트링', icon: '🎻', color: '#c084fc' },
  bass: { label: '베이스', icon: '🎵', color: '#38bdf8' },
  pad: { label: '패드', icon: '✨', color: '#4ade80' },
  drums: { label: '드럼', icon: '🥁', color: '#fb7185' },
};

const DRUM_NOTE_FALLBACK = {
  kick: 'kick',
  snare: 'snare',
  hihat: 'hihat-closed',
};

// GM 드럼 노트 번호(MIDI) -> DrumMachine 그룹명 매핑
function mapMidiDrumToGroupName(ev) {
  if (typeof ev.note === 'string') return DRUM_NOTE_FALLBACK[ev.note] || ev.note;
  const m = Number(ev.midi);
  if (m === 35 || m === 36) return 'kick';
  if (m === 38 || m === 40 || m === 37) return 'snare';
  if (m === 42 || m === 44) return 'hihat-closed';
  if (m === 46) return 'hihat-open';
  if (m === 49 || m === 51 || m === 57) return 'cymbal';
  return 'hihat-closed';
}

class WorshipAccompanimentEngine {
  constructor() {
    this.ctx = null;
    this.storage = null;
    this.reverb = null;
    this.masterGain = null;
    this.subCleaner = null;
    this.preBoostGain = null;
    this.compressor = null;
    this.limiter = null;

    this.instruments = {};
    this.loadingPromises = {};
    this.loadedTracks = new Set();

    // 재생 상태
    this.state = 'stopped'; // 'stopped' | 'loading' | 'playing' | 'paused'
    this.performance = null; // { events, totalBeats, totalBars, beatsPerBar, sections }
    this.bpm = 72;
    this.transpose = 0;
    this.style = 'piano'; // 'piano' | 'worship' | 'meditation'
    this.repeatMode = 'off'; // 'off' | 'all' | 'verse'
    this.lockedSectionId = null;

    this.masterVolume = 85; // 0..100
    this.trackSettings = {
      melody: { enabled: true, volume: 95 },
      piano: { enabled: true, volume: 88 },
      guitar: { enabled: false, volume: 72 },
      strings: { enabled: false, volume: 70 },
      bass: { enabled: false, volume: 75 },
      pad: { enabled: false, volume: 78 },
      drums: { enabled: false, volume: 55 },
    };

    // 스케줄러 커서 (Web Audio hardware clock anchor)
    this.currentBeat = 0;
    this.anchorAudioTime = 0;
    this.anchorBeat = 0;
    this.nextEventIndex = 0;
    this.timerId = null;
    this.listeners = new Set();
    this.lastTickEmitMs = 0;
    this.lastTickStateKey = '';
  }

  reanchorClock(beat = this.currentBeat, leadInSec = 0) {
    this.anchorBeat = beat;
    const now = this.ctx ? this.ctx.currentTime : 0;
    this.anchorAudioTime = now + Math.max(0, leadInSec);
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(type = 'tick', extra = {}) {
    const info = this.getSnapshot();
    this.listeners.forEach((fn) => {
      try {
        fn({ type, ...info, ...extra });
      } catch {
        // ignore listener error
      }
    });
  }

  getActiveSection(beat = this.currentBeat) {
    const sections = this.performance?.sections || [];
    if (sections.length === 0) return null;
    const found = sections.find((s) => beat >= s.startBeat - 0.01 && beat < s.endBeat);
    return found || sections[sections.length - 1];
  }

  getActiveChord(beat = this.currentBeat) {
    const chordEvents = this.performance?.chordEvents || [];
    if (chordEvents.length === 0) return '';
    const found = chordEvents.find((c) => beat >= c.startBeat - 0.01 && beat < c.endBeat);
    const target = found || chordEvents[chordEvents.length - 1];
    return target?.chord ? transposeChordSymbol(target.chord, this.transpose) : '';
  }

  getSnapshot() {
    const totalBeats = this.performance?.totalBeats || 0;
    const beatsPerBar = this.performance?.beatsPerBar || 4;
    const totalBars = this.performance?.totalBars || 1;
    const activeSec = this.getActiveSection(this.currentBeat);
    const activeChord = this.getActiveChord(this.currentBeat);
    const currentBar = Math.min(totalBars, Math.max(1, Math.floor(this.currentBeat / beatsPerBar) + 1));
    const secPerBeat = 60 / Math.max(30, this.bpm || 72);

    return {
      state: this.state,
      currentBeat: this.currentBeat,
      totalBeats,
      currentBar,
      totalBars,
      currentSeconds: this.currentBeat * secPerBeat,
      totalSeconds: totalBeats * secPerBeat,
      bpm: this.bpm,
      transpose: this.transpose,
      style: this.style,
      repeatMode: this.repeatMode,
      activeChord,
      activeSectionId: activeSec?.id || null,
      activeSectionLabel: activeSec?.label || '',
      activeSectionLyricIndex: activeSec?.lyricIndex ?? null,
      loadedTracks: Array.from(this.loadedTracks),
      masterVolume: this.masterVolume,
      trackSettings: this.trackSettings,
    };
  }

  async ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.storage = CacheStorage(WORSHIP_AUDIO_CACHE_NAME);
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = (this.masterVolume / 100) * 1.05;

      // 소형 모바일 스피커 찢어짐(클리핑) 방지 + 부드러운 음압 보강 체인
      this.subCleaner = this.ctx.createBiquadFilter();
      this.subCleaner.type = 'highpass';
      this.subCleaner.frequency.setValueAtTime(55, this.ctx.currentTime);
      this.subCleaner.Q.setValueAtTime(0.7, this.ctx.currentTime);

      this.preBoostGain = this.ctx.createGain();
      this.preBoostGain.gain.value = 1.42;

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-15, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(2.8, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.002, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

      this.limiter = this.ctx.createDynamicsCompressor();
      this.limiter.threshold.setValueAtTime(-3.5, this.ctx.currentTime);
      this.limiter.knee.setValueAtTime(4, this.ctx.currentTime);
      this.limiter.ratio.setValueAtTime(10, this.ctx.currentTime);
      this.limiter.attack.setValueAtTime(0.001, this.ctx.currentTime);
      this.limiter.release.setValueAtTime(0.1, this.ctx.currentTime);

      this.masterGain.connect(this.subCleaner);
      this.subCleaner.connect(this.preBoostGain);
      this.preBoostGain.connect(this.compressor);
      this.compressor.connect(this.limiter);
      this.limiter.connect(this.ctx.destination);

      let reverbReady = false;
      try {
        const rev = Reverb(this.ctx);
        await rev.ready();
        if (rev.isReady) {
          rev.connect(this.masterGain);
          this.reverb = rev;
          reverbReady = true;
        }
      } catch {
        reverbReady = false;
      }

      if (!reverbReady) {
        try {
          const conv = createFallbackHallConvolver(this.ctx);
          conv.connect(this.masterGain);
          this.reverb = conv;
        } catch {
          this.reverb = null;
        }
      }
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    return this.ctx;
  }

  getReverbMixForTrack(trackKey) {
    if (trackKey === 'drums' || trackKey === 'bass') return 0;
    if (trackKey === 'melody') {
      return this.style === 'meditation' ? 0.30 : 0.18;
    }
    if (this.style === 'meditation') {
      return trackKey === 'pad' || trackKey === 'strings' ? 0.55 : 0.36;
    }
    if (this.style === 'worship') {
      return trackKey === 'pad' || trackKey === 'strings' ? 0.42 : 0.24;
    }
    return 0.22; // 피아노 단독 따뜻한 홀 잔향
  }

  applyTrackOutputVolumes() {
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime((this.masterVolume / 100) * 1.05, this.ctx.currentTime, 0.03);
    }
    TRACK_KEYS.forEach((key) => {
      const inst = this.instruments[key];
      const cfg = this.trackSettings[key];
      if (!inst || !cfg) return;
      const effectiveVol = cfg.enabled ? Math.round((cfg.volume / 100) * 118) : 0;
      try {
        inst.output.volume = effectiveVol;
        if (this.reverb && typeof inst.output.setEffectMix === 'function') {
          inst.output.setEffectMix('reverb', this.getReverbMixForTrack(key));
        }
      } catch {
        // ignore
      }
    });
  }

  async ensureInstrument(trackKey, onProgress) {
    if (this.loadedTracks.has(trackKey) && this.instruments[trackKey]) {
      return this.instruments[trackKey];
    }
    if (this.loadingPromises[trackKey]) {
      return this.loadingPromises[trackKey];
    }

    const ctx = await this.ensureContext();
    const storage = this.storage;
    const destination = this.masterGain;

    const promise = (async () => {
      let inst = null;
      if (trackKey === 'melody') {
        inst = SplendidGrandPiano(ctx, {
          storage,
          destination,
          decayTime: 1.28,
          volume: 112,
          notesToLoad: {
            notes: PIANO_NOTE_SPREAD,
            velocityRange: [30, 110],
          },
          onLoadProgress: onProgress,
        });
      } else if (trackKey === 'piano') {
        inst = SplendidGrandPiano(ctx, {
          storage,
          destination,
          decayTime: 1.45,
          volume: 105,
          notesToLoad: {
            notes: PIANO_NOTE_SPREAD,
            velocityRange: [30, 110],
          },
          onLoadProgress: onProgress,
        });
      } else if (trackKey === 'guitar') {
        inst = Soundfont(ctx, {
          instrument: 'acoustic_guitar_steel',
          kit: 'FluidR3_GM',
          storage,
          destination,
          volume: 85,
          onLoadProgress: onProgress,
        });
      } else if (trackKey === 'strings') {
        inst = Soundfont(ctx, {
          instrument: 'string_ensemble_1',
          kit: 'FluidR3_GM',
          loadLoopData: true,
          extraGain: 5.5,
          storage,
          destination,
          volume: 82,
          onLoadProgress: onProgress,
        });
      } else if (trackKey === 'bass') {
        inst = Soundfont(ctx, {
          instrument: 'electric_bass_finger',
          kit: 'FluidR3_GM',
          storage,
          destination,
          volume: 92,
          onLoadProgress: onProgress,
        });
      } else if (trackKey === 'pad') {
        inst = Soundfont(ctx, {
          instrument: 'pad_2_warm',
          kit: 'FluidR3_GM',
          loadLoopData: true,
          extraGain: 8,
          storage,
          destination,
          volume: 98,
          onLoadProgress: onProgress,
        });
      } else if (trackKey === 'drums') {
        inst = DrumMachine(ctx, {
          instrument: 'Roland CR-8000',
          storage,
          destination,
          volume: 65,
          onLoadProgress: onProgress,
        });
      }

      if (!inst) return null;
      await inst.ready;
      if (this.reverb && trackKey !== 'drums' && trackKey !== 'bass') {
        try {
          inst.output.addEffect('reverb', this.reverb, this.getReverbMixForTrack(trackKey));
        } catch {
          // ignore
        }
      }
      this.instruments[trackKey] = inst;
      this.loadedTracks.add(trackKey);
      this.applyTrackOutputVolumes();
      return inst;
    })().finally(() => {
      delete this.loadingPromises[trackKey];
    });

    this.loadingPromises[trackKey] = promise;
    return promise;
  }

  async ensureRequiredTracksLoaded(onProgress) {
    const needed = TRACK_KEYS.filter((k) => this.trackSettings[k]?.enabled);
    if (needed.length === 0) needed.push('piano');
    // 피아노와 멜로디는 동일 CacheStorage 샘플을 쓰므로, 피아노를 먼저 로드해 중복 네트워크 요청을 막음
    if (needed.includes('piano') && needed.includes('melody') && !this.loadedTracks.has('piano')) {
      await this.ensureInstrument('piano', onProgress);
    }
    await Promise.all(needed.map((k) => this.ensureInstrument(k, onProgress)));
  }

  async preloadOfflineBundle(includeWorshipKit = false, onProgress) {
    await this.ensureInstrument('piano', onProgress);
    await this.ensureInstrument('melody', onProgress).catch(() => null);
    if (includeWorshipKit) {
      await Promise.all(
        ['guitar', 'strings', 'bass', 'pad', 'drums'].map((k) =>
          this.ensureInstrument(k, onProgress).catch(() => null)
        )
      );
    }
    this.emit('cache_updated');
  }

  setPerformance(performance, { resetBeat = true } = {}) {
    this.performance = performance;
    if (resetBeat) {
      this.stopAllVoices();
      this.currentBeat = 0;
      this.nextEventIndex = 0;
    } else {
      this.syncEventCursorToBeat(this.currentBeat);
    }
    this.emit('performance');
  }

  syncEventCursorToBeat(beat) {
    const events = this.performance?.events || [];
    let idx = 0;
    while (idx < events.length && events[idx].startBeat < beat - 0.001) {
      idx += 1;
    }
    this.nextEventIndex = idx;
  }

  stopAllVoices() {
    TRACK_KEYS.forEach((key) => {
      const inst = this.instruments[key];
      if (inst && typeof inst.stop === 'function') {
        try {
          inst.stop();
        } catch {
          // ignore
        }
      }
    });
  }

  async play(onProgress) {
    if (!this.performance) return;
    const prevState = this.state;
    this.state = 'loading';
    this.emit('loading');

    try {
      await this.ensureContext();
      await this.ensureRequiredTracksLoaded(onProgress);
    } catch (err) {
      this.state = prevState === 'playing' ? 'paused' : 'stopped';
      this.emit('error', { error: err });
      throw err;
    }

    if (this.currentBeat >= (this.performance.totalBeats || 0)) {
      this.currentBeat = 0;
    }
    this.lastTickEmitMs = 0;
    this.lastTickStateKey = '';
    this.syncEventCursorToBeat(this.currentBeat);
    this.reanchorClock(this.currentBeat, 0.06);
    this.state = 'playing';
    this.startSchedulerLoop();
    this.emit('play');
  }

  pause() {
    if (this.state !== 'playing') return;
    if (this.ctx && this.ctx.currentTime >= this.anchorAudioTime) {
      const beatsPerSec = Math.max(30, this.bpm) / 60;
      const elapsedBeats = (this.ctx.currentTime - this.anchorAudioTime) * beatsPerSec;
      const total = this.performance?.totalBeats || Infinity;
      this.currentBeat = Math.min(total, this.anchorBeat + elapsedBeats);
    }
    this.stopSchedulerLoop();
    this.stopAllVoices();
    this.state = 'paused';
    this.emit('pause');
  }

  stop() {
    this.stopSchedulerLoop();
    this.stopAllVoices();
    this.currentBeat = 0;
    this.anchorBeat = 0;
    this.anchorAudioTime = 0;
    this.nextEventIndex = 0;
    this.state = 'stopped';
    this.emit('stop');
  }

  seekToBeat(targetBeat) {
    const total = this.performance?.totalBeats || 0;
    const clamped = Math.max(0, Math.min(total, targetBeat));
    this.stopAllVoices();
    this.currentBeat = clamped;
    this.syncEventCursorToBeat(clamped);
    this.reanchorClock(clamped, this.state === 'playing' ? 0.04 : 0);
    this.emit('seek');
  }

  jumpToSection(sectionId) {
    const sec = (this.performance?.sections || []).find((s) => s.id === sectionId);
    if (!sec) return;
    this.lockedSectionId = sec.id;
    this.seekToBeat(sec.startBeat);
  }

  setBpm(nextBpm) {
    const clamped = Math.max(40, Math.min(150, Number(nextBpm) || 72));
    if (clamped === this.bpm) return;
    if (this.state === 'playing' && this.ctx) {
      const oldBeatsPerSec = Math.max(30, this.bpm) / 60;
      if (this.ctx.currentTime >= this.anchorAudioTime) {
        this.currentBeat = this.anchorBeat + (this.ctx.currentTime - this.anchorAudioTime) * oldBeatsPerSec;
      }
      this.bpm = clamped;
      this.stopAllVoices();
      this.syncEventCursorToBeat(this.currentBeat);
      this.reanchorClock(this.currentBeat, 0.025);
    } else {
      this.bpm = clamped;
    }
    this.emit('settings');
  }

  setTranspose(semitones) {
    const clamped = Math.max(-6, Math.min(6, Math.round(Number(semitones) || 0)));
    if (clamped === this.transpose) return;
    this.transpose = clamped;
    if (this.state === 'playing') {
      // 즉시 키 반영: 울리던 화음을 정리하고 현재 박자부터 새 키로 이어 연주
      const beatsPerSec = Math.max(30, this.bpm) / 60;
      if (this.ctx && this.ctx.currentTime >= this.anchorAudioTime) {
        this.currentBeat = this.anchorBeat + (this.ctx.currentTime - this.anchorAudioTime) * beatsPerSec;
      }
      this.stopAllVoices();
      this.syncEventCursorToBeat(this.currentBeat);
      this.reanchorClock(this.currentBeat, 0.02);
    }
    this.emit('settings');
  }

  setMasterVolume(vol) {
    this.masterVolume = Math.max(0, Math.min(100, Number(vol) || 0));
    if (this.ctx) this.applyTrackOutputVolumes();
    this.emit('settings');
  }

  setTrackEnabled(trackKey, enabled) {
    if (!this.trackSettings[trackKey]) return;
    this.trackSettings = {
      ...this.trackSettings,
      [trackKey]: { ...this.trackSettings[trackKey], enabled: Boolean(enabled) },
    };
    if (!enabled && this.instruments[trackKey]) {
      try {
        this.instruments[trackKey].stop();
      } catch {
        // ignore
      }
    } else if (enabled && this.state === 'playing') {
      this.ensureInstrument(trackKey).catch(() => {});
    }
    if (this.ctx) this.applyTrackOutputVolumes();
    this.emit('settings');
  }

  setTrackVolume(trackKey, volume) {
    if (!this.trackSettings[trackKey]) return;
    this.trackSettings = {
      ...this.trackSettings,
      [trackKey]: { ...this.trackSettings[trackKey], volume: Math.max(0, Math.min(100, Number(volume) || 0)) },
    };
    if (this.ctx) this.applyTrackOutputVolumes();
    this.emit('settings');
  }

  applyStylePreset(style) {
    this.style = style;
    if (style === 'piano') {
      this.trackSettings = {
        ...this.trackSettings,
        piano: { ...this.trackSettings.piano, enabled: true },
        guitar: { ...this.trackSettings.guitar, enabled: false },
        strings: { ...this.trackSettings.strings, enabled: false },
        bass: { ...this.trackSettings.bass, enabled: false },
        pad: { ...this.trackSettings.pad, enabled: false },
        drums: { ...this.trackSettings.drums, enabled: false },
      };
    } else if (style === 'worship') {
      this.trackSettings = {
        ...this.trackSettings,
        piano: { ...this.trackSettings.piano, enabled: true },
        guitar: { ...this.trackSettings.guitar, enabled: true },
        strings: { ...this.trackSettings.strings, enabled: true },
        bass: { ...this.trackSettings.bass, enabled: true },
        pad: { ...this.trackSettings.pad, enabled: true },
        drums: { ...this.trackSettings.drums, enabled: true },
      };
    } else if (style === 'meditation') {
      this.trackSettings = {
        ...this.trackSettings,
        piano: { ...this.trackSettings.piano, enabled: true },
        guitar: { ...this.trackSettings.guitar, enabled: false },
        strings: { ...this.trackSettings.strings, enabled: true },
        bass: { ...this.trackSettings.bass, enabled: false },
        pad: { ...this.trackSettings.pad, enabled: true },
        drums: { ...this.trackSettings.drums, enabled: false },
      };
    }
    if (this.state === 'playing') {
      this.stopAllVoices();
      this.ensureRequiredTracksLoaded().catch(() => {});
    }
    if (this.ctx) this.applyTrackOutputVolumes();
    this.emit('settings');
  }

  setRepeatMode(mode) {
    this.repeatMode = mode;
    if (mode === 'verse') {
      const sec = this.getActiveSection(this.currentBeat);
      this.lockedSectionId = sec?.id || null;
    } else {
      this.lockedSectionId = null;
    }
    this.emit('settings');
  }

  startSchedulerLoop() {
    this.stopSchedulerLoop();
    this.timerId = setInterval(() => this.flushSchedule(), 35);
    this.flushSchedule();
  }

  stopSchedulerLoop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  flushSchedule() {
    if (this.state !== 'playing' || !this.performance || !this.ctx) return;

    const ctxNow = this.ctx.currentTime;
    const beatsPerSec = Math.max(30, this.bpm) / 60;
    if (ctxNow >= this.anchorAudioTime) {
      this.currentBeat = this.anchorBeat + (ctxNow - this.anchorAudioTime) * beatsPerSec;
    } else {
      this.currentBeat = this.anchorBeat;
    }

    // 절별 반복 처리
    const lockedVerseSec =
      this.repeatMode === 'verse'
        ? (this.performance.sections || []).find((s) => s.id === this.lockedSectionId) ||
          this.getActiveSection(this.currentBeat)
        : null;
    if (lockedVerseSec && this.currentBeat >= lockedVerseSec.endBeat) {
      this.stopAllVoices();
      this.currentBeat = lockedVerseSec.startBeat;
      this.syncEventCursorToBeat(lockedVerseSec.startBeat);
      this.reanchorClock(lockedVerseSec.startBeat, 0.03);
      this.emit('tick');
      return;
    }

    const totalBeats = this.performance.totalBeats || 0;
    const lookaheadSec = 0.26;
    const scheduleHorizonSec = Math.max(ctxNow, this.anchorAudioTime) + lookaheadSec;
    const windowEndBeat =
      this.anchorBeat + Math.max(0, scheduleHorizonSec - this.anchorAudioTime) * beatsPerSec;

    const events = this.performance.events || [];

    while (this.nextEventIndex < events.length && events[this.nextEventIndex].startBeat <= windowEndBeat) {
      const ev = events[this.nextEventIndex];
      if (lockedVerseSec && ev.startBeat >= lockedVerseSec.endBeat) break;
      this.nextEventIndex += 1;

      const rawAudioTime = this.anchorAudioTime + (ev.startBeat - this.anchorBeat) / beatsPerSec;
      if (rawAudioTime < ctxNow - 0.12) continue;

      const trackCfg = this.trackSettings[ev.track];
      if (!trackCfg || !trackCfg.enabled) continue;

      const inst = this.instruments[ev.track];
      if (!inst) continue;

      const noteTime = Math.max(ctxNow + 0.002, rawAudioTime);
      const durSec = Math.max(0.08, (ev.durationBeats || 0.5) / beatsPerSec);
      const velocity = Math.round(Math.max(15, Math.min(122, (ev.velocity || 0.72) * 127)));

      try {
        if (ev.track === 'drums') {
          const drumName = mapMidiDrumToGroupName(ev);
          inst.start({
            note: drumName,
            time: noteTime,
            velocity,
          });
        } else {
          const midiNote = Math.max(21, Math.min(108, (ev.midi || 60) + this.transpose));
          inst.start({
            note: midiNote,
            time: noteTime,
            duration: durSec,
            velocity,
          });
        }
      } catch {
        // ignore isolated note failure
      }
    }

    if (this.currentBeat >= totalBeats) {
      if (this.repeatMode === 'all') {
        this.stopAllVoices();
        this.currentBeat = 0;
        this.nextEventIndex = 0;
        this.reanchorClock(0, 0.04);
        this.emit('loop');
        return;
      }
      this.stopSchedulerLoop();
      this.currentBeat = totalBeats;
      this.state = 'stopped';
      this.emit('ended');
      return;
    }

    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const curSec = Math.floor(this.currentBeat / beatsPerSec);
    const beatsPerBar = this.performance?.beatsPerBar || 4;
    const curBar = Math.floor(this.currentBeat / beatsPerBar);
    const tickKey = `${curSec}|${curBar}`;
    if (tickKey !== this.lastTickStateKey || nowMs - this.lastTickEmitMs >= 160) {
      this.lastTickStateKey = tickKey;
      this.lastTickEmitMs = nowMs;
      this.emit('tick');
    }
  }
}

export const worshipEngine = new WorshipAccompanimentEngine();
