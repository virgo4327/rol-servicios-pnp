import { format, getDaysInMonth, startOfMonth, getDay, isToday } from 'date-fns';
import { es } from 'date-fns/locale';
import type { Turno } from '../data/turnos';

interface CalendarProps {
  year: number;
  month: number;
  turnos: Turno[];
}

export default function Calendar({ year, month, turnos }: CalendarProps) {
  const daysInMonth = getDaysInMonth(new Date(year, month));
  const firstDayOfMonth = startOfMonth(new Date(year, month));
  const startDay = getDay(firstDayOfMonth);
  const adjustedStartDay = startDay === 0 ? 6 : startDay - 1;
  
  const monthName = format(new Date(year, month), 'MMMM yyyy', { locale: es }).toUpperCase();
  
  const turnosDelMes = turnos.filter(t => 
    t.fecha.getMonth() === month && t.fecha.getFullYear() === year
  );
  
  const getTurnoForDay = (day: number) => {
    return turnosDelMes.find(t => t.fecha.getDate() === day);
  };
  
  const days = [];
  
  for (let i = 0; i < adjustedStartDay; i++) {
    days.push(<div key={'empty-' + i} className="aspect-square"></div>);
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    const turno = getTurnoForDay(day);
    const hasTurno = !!turno;
    const currentDate = new Date(year, month, day);
    const isCurrentDay = isToday(currentDate);
    const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
    
    let dayClasses = 'aspect-square flex flex-col items-center justify-center rounded-lg border shadow-sm transition-all hover:shadow-md ';
    
    if (isCurrentDay) {
      dayClasses += 'bg-pnp-light border-accent ring-2 ring-accent shadow-md ';
    } else if (hasTurno) {
      dayClasses += 'bg-pnp-light border-pnp-border/40 ';
    } else {
      dayClasses += (isWeekend ? 'bg-pnp-border/10 ' : 'bg-pnp-dark ') + 'border-pnp-border/30 text-pnp-border ';
    }
    
    days.push(
      <div
        key={day}
        className={dayClasses}
      >
        <span className={'text-sm sm:text-base md:text-lg ' + (isCurrentDay ? 'font-bold text-ink' : '')}>{day}</span>
        {hasTurno && (
          <div
            className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full mt-0.5 sm:mt-1 shadow-md bg-accent"
          ></div>
        )}
      </div>
    );
  }
  
  return (
    <div className="bg-pnp-light p-3 sm:p-6 rounded-xl border border-pnp-border/30 ring-1 ring-black/5 shadow-md">
      <h3 className="text-lg sm:text-xl font-bold text-ink mb-4 text-center">{monthName}</h3>
      
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, i) => (
          <div key={i} className="text-center text-xs sm:text-sm font-semibold text-pnp-border">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {days}
      </div>
    </div>
  );
}
