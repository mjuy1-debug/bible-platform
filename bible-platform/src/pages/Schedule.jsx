import React, { useState, useContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, ChevronLeft, ChevronRight, ChevronDown, Plus, X, Clock, MapPin,
  Filter, Eye, EyeOff, Trash2, Edit3, CalendarDays, List, LayoutGrid, Download, AlignLeft, Cloud
} from 'lucide-react';
import { UserContext } from '../context/UserContext';
import {
  CATEGORY_LABELS, CATEGORY_COLORS,
  getEventsForDate, getEventsForMonth,
} from '../data/scheduleData';
import CalendarGrid from '../components/CalendarGrid';

const MONTH_NAMES = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];

const parseCategory = (cat) => {
  if (Array.isArray(cat)) return cat;
  if (typeof cat === 'string') {
    if (cat.includes(',')) return cat.split(',').map(c => c.trim());
    return [cat];
  }
  return ['normal'];
};

const getLocalTodayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const Schedule = () => {
  const { events, addEvent, updateEvent, deleteEvent, isAdmin, showToast } = useContext(UserContext);
  const now = new Date();
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState(null);
  const [activeTab, setActiveTab] = useState('monthly'); // 'annual' | 'monthly' | 'weekly' | 'add'
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState(() => {
    const initial = {};
    Object.keys(CATEGORY_LABELS).forEach(k => initial[k] = true);
    return initial;
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [viewFile, setViewFile] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // 새 일정 폼
  const [newEvent, setNewEvent] = useState({
    title: '', date: '', time: '', endDate: '', category: ['normal'], description: '',
  });

  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      const cats = parseCategory(e.category);
      return cats.some(c => categoryFilter[c]);
    });
  }, [events, categoryFilter]);

  const monthEvents = useMemo(() => {
    return getEventsForMonth(filteredEvents, currentYear, currentMonth);
  }, [filteredEvents, currentYear, currentMonth]);

  const selectedDateEvents = useMemo(() => {
    return selectedDate ? getEventsForDate(filteredEvents, selectedDate) : [];
  }, [filteredEvents, selectedDate]);

  // 주간 뷰용
  const weekDates = useMemo(() => {
    const today = new Date();
    const dow = today.getDay();
    const sunday = new Date(today);
    sunday.setDate(today.getDate() - dow);
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sunday);
      d.setDate(sunday.getDate() + i);
      dates.push(d);
    }
    return dates;
  }, []);

  const navMonth = (dir) => {
    let m = currentMonth + dir;
    let y = currentYear;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    setCurrentMonth(m);
    setCurrentYear(y);
    setSelectedDate(null);
  };

  const toggleCategory = (cat) => {
    setCategoryFilter(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const openAddForm = (presetDate = '') => {
    setEditId(null);
    setNewEvent({
      title: '',
      date: presetDate || selectedDate || getLocalTodayStr(),
      time: '',
      endDate: '',
      category: ['normal'],
      description: '',
    });
    setShowAddForm(true);
  };

  const handleAddEvent = async () => {
    if (!newEvent.title.trim() || !newEvent.date || isSubmitting) return;
    if (newEvent.endDate && newEvent.endDate < newEvent.date) {
      if (showToast) showToast('종료일은 시작일 이후 날짜로 선택해 주세요.', 'error');
      return;
    }

    const payload = {
      title: newEvent.title.trim(),
      date: newEvent.date,
      time: newEvent.time || undefined,
      endDate: newEvent.endDate || undefined,
      category: newEvent.category,
      description: newEvent.description ? newEvent.description.trim() : undefined,
    };

    setIsSubmitting(true);
    try {
      if (editId) {
        await updateEvent(editId, payload);
      } else {
        await addEvent(payload);
      }
      setNewEvent({ title: '', date: '', time: '', endDate: '', category: ['normal'], description: '' });
      setEditId(null);
      setShowAddForm(false);
    } catch {
      // toast handled in UserContext
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditForm = (ev) => {
    setEditId(ev.id);
    setNewEvent({
      title: ev.title || '',
      date: ev.date || '',
      time: ev.time || '',
      endDate: ev.endDate || '',
      category: parseCategory(ev.category),
      description: ev.description || '',
    });
    setShowAddForm(true);
  };

  const TABS = [
    { id: 'annual', label: '연간', icon: LayoutGrid },
    { id: 'monthly', label: '월별', icon: CalendarDays },
    { id: 'weekly', label: '주간', icon: List },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '900px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <h2 className="serif-font" style={{ fontSize: 'clamp(1.7rem, 5vw, 2.4rem)', color: 'var(--accent-gold)' }}>
          BethelChurch<br />일정 & 계획
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.3rem' }}>
          남전도회 · 교회 전체 일정을 한눈에 확인하세요
        </p>
      </div>

      {/* Tab Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.9rem', overflowX: 'auto', paddingBottom: '0.2rem' }} className="hide-scrollbar">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.35rem',
              padding: '0.5rem 0.95rem', borderRadius: '30px',
              border: `1px solid ${activeTab === id ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
              background: activeTab === id ? 'var(--accent-gold)' : 'var(--glass-bg)',
              color: activeTab === id ? '#fff' : 'var(--text-secondary)',
              fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
              transition: 'all 0.2s', whiteSpace: 'nowrap', flexShrink: 0,
            }}>
            <Icon size={14} /> {label}
          </button>
        ))}
        {isAdmin && (
          <button onClick={() => openAddForm()}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.35rem',
              padding: '0.5rem 0.95rem', borderRadius: '30px',
              border: '1px solid rgba(91,191,110,0.4)',
              background: 'rgba(91,191,110,0.14)',
              color: '#5bbf6e', fontWeight: 700, fontSize: '0.84rem',
              cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0, marginLeft: 'auto',
            }}>
            <Plus size={15} /> 일정 등록
          </button>
        )}
      </div>

      {/* Category Filter - Collapsible Clean Panel */}
      {(() => {
        const FILTER_GROUPS = [
          {
            label: '전도회',
            keys: ['joshua', 'caleb', 'joanna', 'lydia', 'naomi'],
          },
          {
            label: '청년·학생·성가대',
            keys: ['joseph', 'students', 'sunday_school', 'zion'],
          },
          {
            label: '교회 전체 / 기타',
            keys: ['church', 'holiday', 'liturgy', 'normal'],
          },
        ];

        const allKeys = Object.keys(CATEGORY_LABELS);
        const activeKeys = allKeys.filter(k => categoryFilter[k]);
        const allActive = activeKeys.length === allKeys.length;
        const noneActive = activeKeys.length === 0;

        const setAllCategories = (value) => {
          setCategoryFilter(prev => {
            const copy = { ...prev };
            Object.keys(copy).forEach(k => { copy[k] = value; });
            return copy;
          });
        };

        const toggleGroup = (keys) => {
          const allGroupActive = keys.every(k => categoryFilter[k]);
          setCategoryFilter(prev => {
            const copy = { ...prev };
            keys.forEach(k => { copy[k] = !allGroupActive; });
            return copy;
          });
        };

        return (
          <div style={{
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            borderRadius: '14px',
            marginBottom: '1.25rem',
            overflow: 'hidden',
          }}>
            {/* Compact Header Bar (Always Visible) */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFilterOpen(prev => !prev)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsFilterOpen(prev => !prev); } }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 14px', cursor: 'pointer', gap: '8px',
                userSelect: 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: 1 }}>
                <Filter size={14} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                <span style={{ color: 'var(--text-primary)', fontSize: '0.84rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                  기관별 필터
                </span>

                {allActive ? (
                  <span style={{
                    fontSize: '0.73rem', fontWeight: 600, padding: '2px 8px', borderRadius: '12px',
                    background: 'rgba(212,175,55,0.12)', color: 'var(--accent-gold)',
                    whiteSpace: 'nowrap',
                  }}>
                    전체 보기
                  </span>
                ) : noneActive ? (
                  <span style={{
                    fontSize: '0.73rem', fontWeight: 600, padding: '2px 8px', borderRadius: '12px',
                    background: 'rgba(229,62,62,0.12)', color: '#e53e3e',
                    whiteSpace: 'nowrap',
                  }}>
                    선택 없음
                  </span>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', flexShrink: 0 }}>
                      {activeKeys.slice(0, 4).map(k => (
                        <span key={k} style={{
                          width: '7px', height: '7px', borderRadius: '50%',
                          background: CATEGORY_COLORS[k]?.dot || 'var(--accent-gold)',
                        }} />
                      ))}
                    </div>
                    <span style={{
                      fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {CATEGORY_LABELS[activeKeys[0]]}
                      {activeKeys.length > 1 ? ` 외 ${activeKeys.length - 1}개` : ''}
                    </span>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                {!allActive && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setAllCategories(true); }}
                    style={{
                      fontSize: '0.72rem', fontWeight: 700, padding: '3px 9px',
                      borderRadius: '12px', cursor: 'pointer',
                      border: '1px solid rgba(212,175,55,0.35)',
                      background: 'rgba(212,175,55,0.12)', color: 'var(--accent-gold)',
                    }}
                  >
                    전체 초기화
                  </button>
                )}
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {isFilterOpen ? '접기' : '선택'}
                  <ChevronDown
                    size={15}
                    style={{
                      transition: 'transform 0.2s ease',
                      transform: isFilterOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  />
                </span>
              </div>
            </div>

            {/* Collapsible Filter Drawer */}
            <AnimatePresence initial={false}>
              {isFilterOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{
                    padding: '10px 14px 14px',
                    borderTop: '1px solid var(--glass-border)',
                  }}>
                    {/* Quick Action Bar */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                        보고 싶은 기관을 선택하세요 ({activeKeys.length}/{allKeys.length})
                      </span>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setAllCategories(true)}
                          style={{
                            fontSize: '0.73rem', fontWeight: 700, padding: '4px 10px',
                            borderRadius: '16px', cursor: 'pointer',
                            border: `1px solid ${allActive ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
                            background: allActive ? 'rgba(212,175,55,0.15)' : 'transparent',
                            color: allActive ? 'var(--accent-gold)' : 'var(--text-secondary)',
                          }}
                        >
                          전체 선택
                        </button>
                        <button
                          type="button"
                          onClick={() => setAllCategories(false)}
                          style={{
                            fontSize: '0.73rem', fontWeight: 700, padding: '4px 10px',
                            borderRadius: '16px', cursor: 'pointer',
                            border: `1px solid ${noneActive ? '#e53e3e' : 'var(--glass-border)'}`,
                            background: noneActive ? 'rgba(229,62,62,0.12)' : 'transparent',
                            color: noneActive ? '#e53e3e' : 'var(--text-secondary)',
                          }}
                        >
                          전체 해제
                        </button>
                      </div>
                    </div>

                    {/* Groups */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {FILTER_GROUPS.map(group => {
                        const groupAllOn = group.keys.every(k => categoryFilter[k]);
                        return (
                          <div key={group.label}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.04em', opacity: 0.78 }}>
                                {group.label}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleGroup(group.keys)}
                                style={{
                                  fontSize: '0.7rem', fontWeight: 600, color: groupAllOn ? 'var(--text-secondary)' : 'var(--accent-gold)',
                                  background: 'transparent', border: 'none', cursor: 'pointer', padding: '1px 4px',
                                }}
                              >
                                {groupAllOn ? '그룹 해제' : '그룹 전체'}
                              </button>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                              {group.keys.map(key => {
                                const label = CATEGORY_LABELS[key];
                                const colors = CATEGORY_COLORS[key];
                                const active = categoryFilter[key];
                                if (!label) return null;
                                return (
                                  <button
                                    key={key}
                                    type="button"
                                    onClick={() => toggleCategory(key)}
                                    style={{
                                      display: 'flex', alignItems: 'center', gap: '5px',
                                      padding: '4px 10px', borderRadius: '18px',
                                      border: `1px solid ${active ? colors.border : 'var(--glass-border)'}`,
                                      background: active ? colors.bg : 'transparent',
                                      color: active ? colors.text : 'var(--text-secondary)',
                                      fontSize: '0.76rem', fontWeight: 600, cursor: 'pointer',
                                      transition: 'all 0.15s', opacity: active ? 1 : 0.48,
                                    }}
                                  >
                                    <span style={{
                                      width: '6px', height: '6px', borderRadius: '50%',
                                      background: active ? colors.dot : 'var(--text-secondary)',
                                      flexShrink: 0,
                                    }} />
                                    {label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })()}

      {/* ═══ Annual View ═══ */}
      {activeTab === 'annual' && (
        <div>
          {/* Annual Plan Files Buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <button onClick={() => setViewFile({ type: 'joshua', title: 'BethelChurch 연간계획표' })}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.6rem 1.2rem', borderRadius: '8px',
                background: 'rgba(212,175,55,0.15)', border: '1px solid var(--accent-gold)',
                color: 'var(--accent-gold)', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s'
              }}>
              <CalendarDays size={16} /> BethelChurch 계획표 열기
            </button>
            <button onClick={() => setViewFile({ type: 'church', title: '교회 전체 연간계획표' })}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.6rem 1.2rem', borderRadius: '8px',
                background: 'rgba(79,134,198,0.15)', border: '1px solid #4f86c6',
                color: '#4f86c6', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s'
              }}>
              <LayoutGrid size={16} /> 교회 계획표 열기
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <button onClick={() => setCurrentYear(y => y - 1)} style={{ display: 'flex', padding: '0.5rem', borderRadius: '50%', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', cursor: 'pointer' }}>
              <ChevronLeft size={18} />
            </button>
            <h3 className="serif-font" style={{ fontSize: '1.5rem', color: 'var(--accent-gold)' }}>{currentYear}년</h3>
            <button onClick={() => setCurrentYear(y => y + 1)} style={{ display: 'flex', padding: '0.5rem', borderRadius: '50%', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', cursor: 'pointer' }}>
              <ChevronRight size={18} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))', gap: '1rem' }}>
            {MONTH_NAMES.map((name, m) => {
              const mEvents = getEventsForMonth(filteredEvents, currentYear, m);
              const isCurrentMonth = currentYear === now.getFullYear() && m === now.getMonth();

              return (
                <motion.div key={m}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: m * 0.03 }}
                  className="glass-card"
                  onClick={() => { setCurrentMonth(m); setActiveTab('monthly'); }}
                  style={{
                    padding: '1.2rem', cursor: 'pointer',
                    border: isCurrentMonth ? '1.5px solid var(--accent-gold)' : undefined,
                    transition: 'transform 0.2s, border-color 0.2s',
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                    <h4 style={{
                      fontWeight: 700, fontSize: '1.1rem',
                      color: isCurrentMonth ? 'var(--accent-gold)' : 'var(--text-primary)',
                    }}>
                      {name}
                    </h4>
                    {isCurrentMonth && (
                      <span style={{
                        padding: '0.15rem 0.6rem', borderRadius: '12px',
                        background: 'rgba(196,164,132,0.15)', color: 'var(--accent-gold)',
                        fontSize: '0.7rem', fontWeight: 600,
                      }}>
                        이번 달
                      </span>
                    )}
                  </div>

                  {mEvents.length === 0 ? (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>일정 없음</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        {Object.keys(CATEGORY_LABELS).map(key => {
                          const count = mEvents.filter(e => parseCategory(e.category).includes(key)).length;
                          if (count === 0) return null;
                          return (
                            <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.72rem' }}>
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: CATEGORY_COLORS[key].dot }} />
                              <span style={{ color: CATEGORY_COLORS[key].text }}>{CATEGORY_LABELS[key]} {count}</span>
                            </div>
                          );
                        })}
                      </div>
                      {/* 주요 일정 미리보기 */}
                      <div style={{ marginTop: '0.3rem', borderTop: '1px solid var(--glass-border)', paddingTop: '0.4rem' }}>
                        {mEvents.slice(0, 2).map(e => (
                          <p key={e.id} style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {e.date.slice(5)} · {e.title}
                          </p>
                        ))}
                        {mEvents.length > 2 && (
                          <p style={{ fontSize: '0.7rem', color: 'var(--accent-gold)' }}>+{mEvents.length - 2}건 더보기</p>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══ Monthly View ═══ */}
      {activeTab === 'monthly' && (
        <div>
          {/* Month Nav */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
            <button onClick={() => navMonth(-1)} style={{ display: 'flex', padding: '0.5rem', borderRadius: '50%', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', cursor: 'pointer' }}>
              <ChevronLeft size={18} />
            </button>
            <h3 className="serif-font" style={{ fontSize: '1.3rem', color: 'var(--accent-gold)', minWidth: '120px', textAlign: 'center' }}>
              {currentYear}년 {MONTH_NAMES[currentMonth]}
            </h3>
            <button onClick={() => navMonth(1)} style={{ display: 'flex', padding: '0.5rem', borderRadius: '50%', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', cursor: 'pointer' }}>
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
            <CalendarGrid
              year={currentYear}
              month={currentMonth}
              events={filteredEvents}
              selectedDate={selectedDate}
              onDateClick={(dateStr) => setSelectedDate(dateStr === selectedDate ? null : dateStr)}
            />
          </div>

          {/* Selected Date Events */}
          {selectedDate && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card"
              style={{ marginBottom: '1.5rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.8rem', flexWrap: 'wrap' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                  <Calendar size={16} color="var(--accent-gold)" />
                  {selectedDate.replace(/-/g, '.')} ({DAY_NAMES[new Date(`${selectedDate}T00:00:00`).getDay()]})
                </h4>
                {isAdmin && (
                  <button
                    onClick={() => openAddForm(selectedDate)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '4px',
                      padding: '4px 10px', borderRadius: '20px', fontSize: '0.76rem', fontWeight: 700,
                      background: 'rgba(212,175,55,0.14)', border: '1px solid rgba(212,175,55,0.4)',
                      color: 'var(--accent-gold)', cursor: 'pointer',
                    }}
                  >
                    <Plus size={13} /> 이 날 일정 등록
                  </button>
                )}
              </div>

              {selectedDateEvents.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>이 날에는 일정이 없습니다.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {selectedDateEvents.map(e => (
                    <EventCard key={e.id} event={e} isAdmin={isAdmin} onDelete={deleteEvent} onEdit={openEditForm} onSelect={setSelectedEvent} />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Month Event List */}
          <div className="glass-card">
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>
              {MONTH_NAMES[currentMonth]} 전체 일정 ({monthEvents.length}건)
            </h4>
            {monthEvents.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>이번 달에는 일정이 없습니다.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {monthEvents.sort((a, b) => a.date.localeCompare(b.date)).map(e => (
                  <EventCard key={e.id} event={e} isAdmin={isAdmin} onDelete={deleteEvent} onEdit={openEditForm} onSelect={setSelectedEvent} compact />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ═══ Weekly View ═══ */}
      {activeTab === 'weekly' && (
        <div>
          <h3 className="serif-font" style={{ fontSize: '1.2rem', color: 'var(--accent-gold)', textAlign: 'center', marginBottom: '1.2rem' }}>
            이번 주 일정
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {weekDates.map((date, i) => {
              const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
              const dayEvents = getEventsForDate(filteredEvents, dateStr);
              const isToday = date.toDateString() === now.toDateString();

              return (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass-card"
                  style={{
                    padding: '1rem 1.2rem',
                    border: isToday ? '1.5px solid var(--accent-gold)' : undefined,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: dayEvents.length > 0 ? '0.6rem' : 0 }}>
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '12px',
                      background: isToday ? 'var(--accent-gold)' : 'var(--bg-secondary)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <span style={{ fontSize: '0.65rem', fontWeight: 600, color: isToday ? '#fff' : 'var(--text-secondary)' }}>
                        {DAY_NAMES[i]}
                      </span>
                      <span style={{ fontSize: '1.05rem', fontWeight: 700, color: isToday ? '#fff' : 'var(--text-primary)', lineHeight: 1 }}>
                        {date.getDate()}
                      </span>
                    </div>

                    <div style={{ flex: 1 }}>
                      <p style={{
                        fontWeight: isToday ? 700 : 500, fontSize: '0.9rem',
                        color: isToday ? 'var(--accent-gold)' : 'var(--text-primary)',
                      }}>
                        {date.getMonth() + 1}월 {date.getDate()}일 ({DAY_NAMES[i]})
                        {isToday && <span style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: 'var(--accent-gold)' }}>오늘</span>}
                      </p>
                      {dayEvents.length === 0 && (
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>일정 없음</p>
                      )}
                    </div>
                  </div>

                  {dayEvents.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', paddingLeft: '3.4rem' }}>
                      {dayEvents.map(e => (
                        <EventCard key={e.id} event={e} isAdmin={isAdmin} onDelete={deleteEvent} onEdit={openEditForm} onSelect={setSelectedEvent} compact />
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══ Add / Edit Event Modal (모바일/PC 공용 관리자 실시간 등록) ═══ */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 2000,
              background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '0.75rem',
            }}
            onClick={() => !isSubmitting && setShowAddForm(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="glass-card"
              style={{ width: '100%', maxWidth: '560px', maxHeight: '90dvh', overflowY: 'auto', padding: 'clamp(1rem, 4vw, 1.5rem)' }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.9rem', gap: '0.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem', margin: 0 }}>
                    {editId ? <Edit3 size={18} color="var(--accent-gold)" /> : <Plus size={18} color="var(--accent-gold)" />}
                    {editId ? '일정 수정' : '새 일정 등록'}
                  </h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Cloud size={12} color="#5bbf6e" /> 저장 즉시 모든 성도의 모바일·PC 앱에 실시간 반영됩니다.
                  </p>
                </div>
                <button onClick={() => !isSubmitting && setShowAddForm(false)} style={{ display: 'flex', padding: '0.4rem', color: 'var(--text-secondary)', cursor: 'pointer', flexShrink: 0 }}>
                  <X size={18} />
                </button>
              </div>

              {/* Category */}
              <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>기관 / 카테고리 (복수 선택 가능)</label>
              <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                {Object.entries(CATEGORY_LABELS)
                  .filter(([key]) => !['holiday', 'liturgy'].includes(key))
                  .map(([key, label]) => {
                  const colors = CATEGORY_COLORS[key];
                  const isSelected = parseCategory(newEvent.category).includes(key);
                  return (
                    <button key={key} type="button" onClick={() => setNewEvent(p => {
                      let cats = [...parseCategory(p.category)];
                      if (cats.includes(key)) {
                        cats = cats.filter(c => c !== key);
                        if (cats.length === 0) cats = ['normal']; // Ensure at least one category
                      } else {
                        cats.push(key);
                      }
                      return { ...p, category: cats };
                    })}
                      style={{
                        padding: '0.38rem 0.85rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                        border: `1px solid ${isSelected ? colors.border : 'var(--glass-border)'}`,
                        background: isSelected ? colors.bg : 'transparent',
                        color: isSelected ? colors.text : 'var(--text-secondary)',
                        transition: 'all 0.2s',
                      }}>
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Title */}
              <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>제목 *</label>
              <input value={newEvent.title} onChange={e => setNewEvent(p => ({ ...p, title: e.target.value }))}
                placeholder="예: 여호수아 남전도회 월례회"
                style={{ width: '100%', boxSizing: 'border-box', padding: '0.7rem 0.95rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '16px', outline: 'none', marginBottom: '1rem' }} />

              {/* Date & Time */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.8rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>시작 날짜 *</label>
                  <input type="date" value={newEvent.date} onChange={e => setNewEvent(p => ({ ...p, date: e.target.value }))}
                    style={{ width: '100%', boxSizing: 'border-box', padding: '0.68rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '16px', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>시간 (선택)</label>
                  <input type="time" value={newEvent.time} onChange={e => setNewEvent(p => ({ ...p, time: e.target.value }))}
                    style={{ width: '100%', boxSizing: 'border-box', padding: '0.68rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '16px', outline: 'none' }} />
                </div>
              </div>

              {/* End Date */}
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                  <label style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>종료일 (기간 일정인 경우)</label>
                  {newEvent.endDate && (
                    <button type="button" onClick={() => setNewEvent(p => ({ ...p, endDate: '' }))}
                      style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', background: 'transparent', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                      지우기
                    </button>
                  )}
                </div>
                <input type="date" value={newEvent.endDate || ''} min={newEvent.date || undefined} onChange={e => setNewEvent(p => ({ ...p, endDate: e.target.value }))}
                  style={{ width: '100%', boxSizing: 'border-box', padding: '0.68rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '16px', outline: 'none' }} />
              </div>

              {/* Description */}
              <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>상세 내용 / 장소 안내</label>
              <textarea value={newEvent.description || ''} onChange={e => setNewEvent(p => ({ ...p, description: e.target.value }))}
                placeholder="장소, 준비물, 상세 일정 등을 입력하세요"
                rows={3}
                style={{ width: '100%', boxSizing: 'border-box', padding: '0.7rem 0.95rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '16px', outline: 'none', resize: 'vertical', marginBottom: '1.2rem', fontFamily: 'inherit' }} />

              {/* Submit */}
              <button onClick={handleAddEvent}
                disabled={!newEvent.title.trim() || !newEvent.date || isSubmitting}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', opacity: (!newEvent.title.trim() || !newEvent.date || isSubmitting) ? 0.65 : 1 }}>
                {editId ? <Edit3 size={16} /> : <Plus size={16} />}
                {isSubmitting ? '클라우드 저장 중...' : (editId ? '일정 수정 저장하기' : '일정 등록 및 실시간 저장')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Admin Save & Deploy (Local Dev Sync Only) ═══ */}
      {import.meta.env.DEV && (
        <div style={{ marginTop: '3rem', padding: '1.5rem', borderRadius: '12px', background: 'var(--glass-bg)', border: '1px solid var(--accent-gold)', textAlign: 'center' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>💻 로컬 개발자 전용: 정적 파일 백업 및 GitHub 배포</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.2rem', lineHeight: 1.6 }}>
            모바일·웹에서 등록한 일정은 클라우드에 자동 저장되지만, 로컬 <code>scheduleData.js</code> 소스에도 반영하려면 아래 버튼을 사용하세요.<br/>
            <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>※ 이 기능을 사용하려면 별도 터미널에서 <code>npm run admin</code>을 먼저 실행해 두어야 합니다.</span>
          </p>
          <AdminSaveButton events={events} />
        </div>
      )}

      {/* ═══ File Viewer Modal ═══ */}
      <AnimatePresence>
        {viewFile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 3000,
              background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '1rem',
            }}
            onClick={() => setViewFile(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card"
              style={{ width: '100%', maxWidth: '1000px', height: '85vh', maxHeight: '900px', display: 'flex', flexDirection: 'column' }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexShrink: 0 }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{viewFile.title}</h3>
                <button onClick={() => setViewFile(null)} style={{ padding: '0.4rem', color: 'var(--text-secondary)', cursor: 'pointer', background: 'var(--bg-secondary)', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                  <X size={20} />
                </button>
              </div>

              {/* Viewer Area */}
              <div style={{ flex: 1, background: '#fff', borderRadius: '8px', overflowY: 'auto', position: 'relative' }}>
                <img
                  src={`${import.meta.env.BASE_URL}${viewFile.type}_plan.png?v=${Date.now()}`}
                  alt={`${viewFile.title}`}
                  style={{ width: '100%', display: 'block', objectFit: 'contain' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div style={{ display: 'none', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '2rem', textAlign: 'center', background: 'var(--bg-secondary)' }}>
                  <p style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontWeight: 600 }}>파일을 찾을 수 없습니다.</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                    관리자 가이드: <code>public/</code> 폴더에 <code>{viewFile.type}_plan.png</code> 이름의 이미지 파일을 넣어주세요.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Event Detail Modal ─── */}
      <AnimatePresence>
        {selectedEvent && (() => {
          const cats = parseCategory(selectedEvent.category);
          return (
            <motion.div
              key="sel-event-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed', inset: 0, zIndex: 4000,
                background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '1.5rem',
              }}
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className="glass-card"
                style={{ width: '94%', maxWidth: '900px', padding: 'clamp(1.2rem, 5vw, 1.8rem)', maxHeight: '90vh', overflowY: 'auto' }}
                onClick={e => e.stopPropagation()}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                    {cats.map(cat => {
                      const colors = CATEGORY_COLORS[cat] || CATEGORY_COLORS.normal;
                      return (
                        <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: colors.dot, flexShrink: 0 }} />
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: colors.text,
                            background: colors.bg, padding: '0.2rem 0.8rem', borderRadius: '20px', border: `1px solid ${colors.border}` }}>
                            {CATEGORY_LABELS[cat]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <button onClick={() => setSelectedEvent(null)}
                    style={{ padding: '0.3rem', background: 'var(--bg-secondary)', borderRadius: '50%',
                      border: '1px solid var(--glass-border)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <X size={18} />
                  </button>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem', lineHeight: 1.4, wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
                  {selectedEvent.title}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', color: 'var(--text-secondary)', fontSize: '0.9rem', wordBreak: 'keep-all' }}>
                    <Calendar size={15} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ lineHeight: 1.4 }}>
                      {selectedEvent.date.replace(/-/g, '.')}
                      {selectedEvent.endDate && ` ~ ${selectedEvent.endDate.replace(/-/g, '.')}`}
                      {selectedEvent.time && ` · ${selectedEvent.time}`}
                    </span>
                  </div>
                  {selectedEvent.description && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      <AlignLeft size={15} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                      <div style={{ flex: 1, overflowX: 'auto' }} className="hide-scrollbar">
                        <span style={{ lineHeight: 1.6, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                          {selectedEvent.description}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {isAdmin && !cats.some(c => ['holiday', 'liturgy'].includes(c)) && (
                  <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.3rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                    <button
                      onClick={() => {
                        const target = selectedEvent;
                        setSelectedEvent(null);
                        openEditForm(target);
                      }}
                      style={{
                        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                        padding: '0.65rem', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, fontSize: '0.86rem',
                        background: 'rgba(212,175,55,0.14)', border: '1px solid rgba(212,175,55,0.4)', color: 'var(--accent-gold)',
                      }}
                    >
                      <Edit3 size={15} /> 수정하기
                    </button>
                    <button
                      onClick={async () => {
                        if (!window.confirm('이 일정을 삭제하시겠습니까?')) return;
                        try {
                          await deleteEvent(selectedEvent.id);
                          setSelectedEvent(null);
                        } catch {
                          // toast handled in UserContext
                        }
                      }}
                      style={{
                        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                        padding: '0.65rem', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, fontSize: '0.86rem',
                        background: 'rgba(229,62,62,0.12)', border: '1px solid rgba(229,62,62,0.35)', color: '#e53e3e',
                      }}
                    >
                      <Trash2 size={15} /> 삭제하기
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </motion.div>
  );
};

// 이벤트 카드 컴포넌트
const EventCard = ({ event, isAdmin = false, onDelete, onEdit, onSelect, compact = false }) => {
  const cats = parseCategory(event.category);
  const firstColor = CATEGORY_COLORS[cats[0]] || CATEGORY_COLORS.normal;

  return (
    <div
      onClick={() => onSelect && onSelect(event)}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: '0.6rem',
        padding: compact ? '0.6rem 0.8rem' : '0.8rem 1rem',
        borderRadius: '12px',
        background: firstColor.bg,
        border: `1px solid ${firstColor.border}`,
        transition: 'all 0.15s',
        cursor: onSelect ? 'pointer' : 'default',
      }}>
      {/* Category dots */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flexShrink: 0, marginTop: '0.35rem' }}>
        {cats.map(cat => (
          <span key={cat} style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: (CATEGORY_COLORS[cat] || CATEGORY_COLORS.normal).dot,
          }} />
        ))}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontWeight: 600, fontSize: compact ? '0.85rem' : '0.95rem', color: 'var(--text-primary)', marginBottom: '0.15rem' }}>
          {event.title}
        </p>
        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', fontSize: '0.75rem', color: firstColor.text }}>
          {compact && <span>{event.date.slice(5).replace('-', '/')}</span>}
          {event.time && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              <Clock size={10} /> {event.time}
            </span>
          )}
          {event.endDate && <span>~ {event.endDate.slice(5).replace('-', '/')}</span>}
          
          <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
            {cats.map(cat => {
              const c = CATEGORY_COLORS[cat] || CATEGORY_COLORS.normal;
              return (
                <span key={cat} style={{
                  padding: '0.1rem 0.4rem', borderRadius: '8px',
                  background: c.bg, color: c.text, fontSize: '0.7rem', fontWeight: 600,
                  border: `1px solid ${c.border}`
                }}>
                  {CATEGORY_LABELS[cat]}
                </span>
              );
            })}
          </div>
        </div>
        {!compact && event.description && (
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.3rem', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
            {event.description}
          </p>
        )}
      </div>

      {/* Admin Actions (모바일·PC 공용) */}
      {isAdmin && !cats.some(c => ['holiday', 'liturgy'].includes(c)) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flexShrink: 0, borderLeft: '1px solid var(--glass-border)', paddingLeft: '0.45rem', marginLeft: '0.2rem' }}>
          <button onClick={(e) => { e.stopPropagation(); onEdit(event); }} style={{ display: 'flex', padding: '0.35rem', color: 'var(--text-secondary)', cursor: 'pointer', borderRadius: '6px', transition: 'background 0.2s' }} title="수정">
            <Edit3 size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (window.confirm("이 일정을 삭제하시겠습니까?")) {
                Promise.resolve(onDelete(event.id)).catch(() => {});
              }
            }}
            style={{
              display: 'flex', padding: '0.35rem', cursor: 'pointer',
              color: 'var(--text-secondary)',
              background: 'transparent',
              borderRadius: '6px', transition: 'all 0.2s',
            }}
            title="삭제"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

// 관리자 저장 & 배포 버튼 컴포넌트
const AdminSaveButton = ({ events }) => {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');

  const handleSaveAndDeploy = async () => {
    if (!window.confirm('현재 화면의 모든 일정을 저장하고 GitHub에 배포하시겠습니까?\n\n(npm run admin 서버가 실행 중이어야 합니다.)')) return;

    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/admin/save-and-deploy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events,
          commitMessage: `일정 업데이트 (${new Date().toLocaleDateString('ko-KR')})`,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus('success');
        setMessage(data.message);
      } else {
        setStatus('error');
        setMessage(data.error || '알 수 없는 오류가 발생했습니다.');
      }
    } catch (e) {
      setStatus('error');
      setMessage('관리자 서버에 연결할 수 없습니다. 별도 터미널에서 npm run admin을 실행해 주세요.');
    }
    setTimeout(() => { setStatus('idle'); setMessage(''); }, 6000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
      <button
        onClick={handleSaveAndDeploy}
        disabled={status === 'loading'}
        className="btn-primary"
        style={{
          padding: '0.85rem 2rem', display: 'inline-flex', gap: '0.7rem',
          fontSize: '1rem', fontWeight: 700,
          opacity: status === 'loading' ? 0.7 : 1,
          cursor: status === 'loading' ? 'wait' : 'pointer',
        }}
      >
        {status === 'loading'
          ? <><span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⏳</span> 저장 및 배포 중...</>
          : status === 'success'
          ? '✅ 배포 완료!'
          : status === 'error'
          ? '❌ 오류 발생'
          : <><Download size={18} /> 변경사항 저장하기 (GitHub 자동 배포)</>
        }
      </button>
      {message && (
        <p style={{
          fontSize: '0.85rem', padding: '0.6rem 1rem', borderRadius: '8px', maxWidth: '480px',
          color: status === 'success' ? '#2f855a' : '#e53e3e',
          background: status === 'success' ? 'rgba(47,133,90,0.1)' : 'rgba(229,62,62,0.1)',
          border: `1px solid ${status === 'success' ? '#2f855a' : '#e53e3e'}`,
          textAlign: 'center',
        }}>{message}</p>
      )}
    </div>
  );
};

export default Schedule;
