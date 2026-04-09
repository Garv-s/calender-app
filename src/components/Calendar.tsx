'use client';

import React, { useState, useEffect } from 'react';
import { 
  format, addMonths, subMonths, startOfMonth, endOfMonth, 
  startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, 
  isWithinInterval, isBefore, isAfter 
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Calendar.module.css';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2022, 0, 1));
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [notes, setNotes] = useState<string>('');
  const [animationKey, setAnimationKey] = useState<number>(0);

  // Local storage effect for notes based on selected month
  const monthKey = format(currentDate, 'yyyy-MM');
  
  useEffect(() => {
    const savedNotes = localStorage.getItem(`calendar-notes-${monthKey}`);
    if (savedNotes) {
      setNotes(savedNotes);
    } else {
      setNotes('');
    }
  }, [monthKey]);

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setNotes(val);
    localStorage.setItem(`calendar-notes-${monthKey}`, val);
  };

  const changeDate = (newDate: Date) => {
    setCurrentDate(newDate);
    setAnimationKey(prev => prev + 1); // Trigger animation on date change
  };

  const nextMonth = () => changeDate(addMonths(currentDate, 1));
  const prevMonth = () => changeDate(subMonths(currentDate, 1));
  const nextYear = () => changeDate(addMonths(currentDate, 12));
  const prevYear = () => changeDate(subMonths(currentDate, 12));

  const onDateClick = (day: Date) => {
    setSelectedDates(prev => {
      if (prev.some(d => isSameDay(d, day))) {
        return prev.filter(d => !isSameDay(d, day));
      }
      if (prev.length < 2) {
        return [...prev, day];
      }
      return [prev[1], day];
    });
  };

  // Build grid days
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDateGrid = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
  const endDateGrid = endOfWeek(monthEnd, { weekStartsOn: 1 });
  
  const days: Date[] = [];
  let day = startDateGrid;
  while (day <= endDateGrid) {
    days.push(day);
    day = addDays(day, 1);
  }

  const renderDaysHeader = () => {
    const names = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    return (
      <div className={styles.daysHeader}>
        {names.map((n, i) => (
          <div key={n} className={`${styles.dayName} ${i >= 5 ? styles.dayNameWeekend : ''}`}>
            {n}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    return (
      <div className={styles.daysGrid}>
        {days.map((day, i) => {
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isSelected = selectedDates.some(d => isSameDay(d, day));
          
          const isWeekend = i % 7 === 5 || i % 7 === 6;

          let cellClass = `${styles.dayCell} `;
          if (!isCurrentMonth) cellClass += `${styles.otherMonth} `;
          else if (isCurrentMonth) cellClass += `${styles.currentMonth} `;
          if (isWeekend) cellClass += `${styles.weekend} `;
          if (isSelected) cellClass += `${styles.selected} `;

          return (
            <div 
              key={day.toString()} 
              className={styles.dayCellWrapper}
              onClick={() => onDateClick(day)}
            >
              <div className={cellClass}>
                {format(day, 'd')}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // Generate spiral loops
  const renderSpirals = () => {
    const loops = [];
    for (let i = 0; i < 28; i++) {
       loops.push(<div key={i} className={styles.spiralLoop} />);
    }
    return <div className={styles.spiralBinding}>{loops}</div>;
  };

  return (
    <div className={styles.calendarContainer}>
      {renderSpirals()}
      
      <div className={styles.heroSection}>
        <div className={styles.monthControls}>
          <button className={styles.controlButton} onClick={prevYear} aria-label="Previous year" title="Previous Year">
             <span style={{fontWeight: 'bold'}}>«</span>
          </button>
          <button className={styles.controlButton} onClick={prevMonth} aria-label="Previous month" title="Previous Month">
             <ChevronLeft size={24} />
          </button>
          <button className={styles.controlButton} onClick={nextMonth} aria-label="Next month" title="Next Month">
             <ChevronRight size={24} />
          </button>
          <button className={styles.controlButton} onClick={nextYear} aria-label="Next year" title="Next Year">
             <span style={{fontWeight: 'bold'}}>»</span>
          </button>
        </div>
        
        <img src="/hero.png" alt="Mountain Climber" className={styles.heroImage} />
        
        <div className={styles.heroWave}>
          {/* Custom SVG Path to match the design's geometric cuts */}
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className={styles.heroWaveSvg}>
            <path d="M0,200 L0,100 L250,150 L500,50 L750,150 L1000,50 L1000,200 Z" />
          </svg>
          <div className={styles.heroText}>
             <span className={styles.year}>{format(currentDate, 'yyyy')}</span>
             <span className={styles.month}>{format(currentDate, 'MMMM')}</span>
          </div>
        </div>
      </div>
      
      <div key={animationKey} className={`${styles.bottomSection} ${styles.pageFlipAnimation}`}>
        <div className={styles.notesSection}>
           <h3 className={styles.notesTitle}>Notes</h3>
           <textarea 
             className={styles.notesInput}
             value={notes}
             onChange={handleNoteChange}
           />
        </div>
        
        <div className={styles.gridSection}>
           {renderDaysHeader()}
           {renderCells()}
        </div>
      </div>
    </div>
  );
}
