"use client";

import { FormEvent, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  addUpcomingEvent,
  selectDashboard,
  UpcomingItem,
} from "@/redux/features/dashboardSlice";

const DAYS_IN_DEC = Array.from({ length: 31 }, (_, i) => i + 1);
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// Dec 1, 2026 is a Tuesday (index 1 in Mon-Sun grid)
const START_OFFSET = 1;

export default function CalendarPage() {
  const dispatch = useAppDispatch();
  const { upcomingEvents, darkMode } = useAppSelector(selectDashboard);

  const [selectedDay, setSelectedDay] = useState<number>(22);
  const [title, setTitle] = useState("");
  const [hotelName, setHotelName] = useState("Span Resort & Spa");
  const [time, setTime] = useState("02:00 PM");
  const [type, setType] = useState<UpcomingItem["type"]>("Check-in");

  const eventsForDay = (day: number) => {
    const key = `2026-12-${String(day).padStart(2, "0")}`;
    return upcomingEvents.filter((e) => e.date === key);
  };

  const selectedEvents = eventsForDay(selectedDay);

  const handleAddEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const key = `2026-12-${String(selectedDay).padStart(2, "0")}`;
    dispatch(
      addUpcomingEvent({
        title: title.trim(),
        hotelName,
        date: key,
        dayLabel: selectedDay === 22 ? "Today" : `Dec ${selectedDay}`,
        time,
        type,
      })
    );
    setTitle("");
  };

  return (
    <div className="animate-fade-up grid gap-5 xl:grid-cols-12">
      {/* Month Grid */}
      <div
        className={`rounded-[26px] p-6 sm:p-7 xl:col-span-8 ${
          darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
        }`}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold tracking-tight">December 2026</h2>
            <p
              className={`text-xs ${
                darkMode ? "text-zinc-400" : "text-[#747888]"
              }`}
            >
              Click any date to inspect or schedule upcoming check-ins &amp;
              events
            </p>
          </div>
          <span className="rounded-full bg-[#dcf763] px-3.5 py-1 text-xs font-bold text-[#181726]">
            {upcomingEvents.length} scheduled items
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-semibold uppercase opacity-65">
          {WEEKDAYS.map((d) => (
            <div key={d} className="pb-2">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: START_OFFSET }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {DAYS_IN_DEC.map((day) => {
            const dayEvents = eventsForDay(day);
            const isSelected = selectedDay === day;
            const isToday = day === 22;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`flex min-h-[68px] cursor-pointer flex-col items-start justify-between rounded-2xl p-2.5 text-left transition-all ${
                  isSelected
                    ? "bg-[#181726] text-white shadow-md"
                    : isToday
                      ? "bg-[#dcf763] text-[#181726]"
                      : darkMode
                        ? "bg-white/5 hover:bg-white/10"
                        : "bg-white hover:shadow-xs"
                }`}
              >
                <span className="text-xs font-bold tabular-nums">{day}</span>
                {dayEvents.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {dayEvents.slice(0, 2).map((ev) => (
                      <span
                        key={ev.id}
                        className={`h-2 w-2 rounded-full ${
                          isSelected
                            ? "bg-[#dcf763]"
                            : ev.type === "Invoice Due"
                              ? "bg-amber-500"
                              : "bg-[#181726]"
                        }`}
                      />
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="text-[9px] font-bold">
                        +{dayEvents.length - 2}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Agenda + Add Event */}
      <div className="space-y-5 xl:col-span-4">
        <div
          className={`rounded-[26px] p-6 ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
        >
          <h3 className="text-lg font-bold">
            Schedule · Dec {selectedDay}, 2026
          </h3>
          <div className="mt-4 space-y-2.5">
            {selectedEvents.length > 0 ? (
              selectedEvents.map((ev) => (
                <div
                  key={ev.id}
                  className={`rounded-2xl p-4 ${
                    darkMode ? "bg-white/6" : "bg-white shadow-xs"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#dcf763] px-2.5 py-0.5 text-[10px] font-bold text-[#181726]">
                      {ev.type}
                    </span>
                    <span className="text-[11px] opacity-65">{ev.time}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold">{ev.title}</p>
                  <p className="mt-0.5 text-xs opacity-70">{ev.hotelName}</p>
                </div>
              ))
            ) : (
              <p className="py-4 text-xs opacity-65">
                No arrivals or reminders scheduled for this day.
              </p>
            )}
          </div>
        </div>

        {/* Add Upcoming Item Form */}
        <form
          onSubmit={handleAddEvent}
          className="space-y-3 rounded-[26px] bg-[#181726] p-6 text-white"
        >
          <h3 className="text-base font-bold">
            Add item for Dec {selectedDay}
          </h3>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event or arrival title"
            required
            className="h-10 w-full rounded-xl bg-white/10 px-3.5 text-xs text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-[#dcf763] focus:outline-none"
          />
          <select
            value={hotelName}
            onChange={(e) => setHotelName(e.target.value)}
            className="h-10 w-full rounded-xl bg-white/10 px-3 text-xs text-white focus:outline-none"
          >
            <option className="text-black" value="Span Resort & Spa">
              Span Resort &amp; Spa
            </option>
            <option className="text-black" value="Taj Theog Resort & Spa">
              Taj Theog Resort &amp; Spa
            </option>
            <option className="text-black" value="Blue Poppy Resort">
              Blue Poppy Resort
            </option>
            <option className="text-black" value="Sterling Mussoorie">
              Sterling Mussoorie
            </option>
            <option className="text-black" value="Welcomhotel Hamsa">
              Welcomhotel Hamsa
            </option>
          </select>
          <div className="grid grid-cols-2 gap-2.5">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as UpcomingItem["type"])}
              className="h-10 rounded-xl bg-white/10 px-3 text-xs text-white focus:outline-none"
            >
              <option className="text-black" value="Check-in">
                Check-in
              </option>
              <option className="text-black" value="Check-out">
                Check-out
              </option>
              <option className="text-black" value="VIP Arrival">
                VIP Arrival
              </option>
              <option className="text-black" value="Event">
                Event
              </option>
              <option className="text-black" value="Invoice Due">
                Invoice Due
              </option>
            </select>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="h-10 rounded-xl bg-white/10 px-3 text-xs text-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-10 w-full cursor-pointer rounded-full bg-[#dcf763] text-xs font-bold text-[#181726] transition-transform hover:brightness-95 active:scale-[0.98]"
          >
            + Add to Schedule
          </button>
        </form>
      </div>
    </div>
  );
}
