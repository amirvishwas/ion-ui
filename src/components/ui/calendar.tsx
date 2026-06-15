"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CalendarProps = React.HTMLAttributes<HTMLDivElement> & {
  selected?: Date;
  onSelect?: (date: Date) => void;
  defaultMonth?: Date;
};

export function Calendar({
  className,
  selected,
  onSelect,
  defaultMonth,
  ...props
}: CalendarProps) {
  const [month, setMonth] = React.useState<Date>(defaultMonth || selected || new Date());

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInPrevMonth = new Date(month.getFullYear(), month.getMonth(), 0).getDate();

  const days = [];
  
  // Previous month padding
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    days.push({
      date: new Date(month.getFullYear(), month.getMonth() - 1, daysInPrevMonth - i),
      isCurrentMonth: false,
    });
  }

  // Current month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      date: new Date(month.getFullYear(), month.getMonth(), i),
      isCurrentMonth: true,
    });
  }

  // Next month padding (to complete the 42-cell grid)
  const remainingCells = 42 - days.length;
  for (let i = 1; i <= remainingCells; i++) {
    days.push({
      date: new Date(month.getFullYear(), month.getMonth() + 1, i),
      isCurrentMonth: false,
    });
  }

  const handlePreviousMonth = () => {
    setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1));
  };

  const isSameDay = (date1?: Date, date2?: Date) => {
    if (!date1 || !date2) return false;
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const isToday = (date: Date) => {
    return isSameDay(date, new Date());
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className={cn("p-4 bg-background/50 backdrop-blur-xl border border-border/50 rounded-2xl shadow-xl max-w-[320px]", className)} {...props}>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePreviousMonth}
          className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="font-semibold text-sm">
          {monthNames[month.getMonth()]} {month.getFullYear()}
        </div>
        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Next month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <div key={day} className="text-center text-[0.7rem] font-medium text-muted-foreground/60 pb-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, idx) => {
          const isSelected = isSameDay(day.date, selected);
          const isCurrentDay = isToday(day.date);
          
          return (
            <button
              key={idx}
              onClick={() => onSelect?.(day.date)}
              className={cn(
                "h-9 w-9 flex items-center justify-center rounded-lg text-sm transition-all",
                !day.isCurrentMonth && "text-muted-foreground/30",
                day.isCurrentMonth && !isSelected && "hover:bg-muted text-foreground",
                isSelected && "bg-ion-500 text-white shadow-[0_0_12px_rgba(124,107,241,0.5)]",
                isCurrentDay && !isSelected && "text-ion-400 font-bold bg-ion-500/10"
              )}
            >
              {day.date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
