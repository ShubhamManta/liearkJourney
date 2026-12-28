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
const START_OFFSET = 1;

export default function CalendarPage() {
  const dispatch = useAppDispatch();
  const { upcomingEvents } = useAppSelector(selectDashboard);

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
      <div className="rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] sm:p-7 xl:col-span-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#ebe6dd] pb-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#171614]">
              December 2026
            </h2>
            <p className="text-xs text-[#787269]">
              Click any date to inspect or schedule upcoming check-ins &amp;
              events
            </p>
          </div>
          <span className="rounded-full border border-[#c8dbd0] bg-[#edf3ef] px-3.5 py-1 text-xs font-semibold text-[#1b4332] shadow-xs">
            {upcomingEvents.length} scheduled items
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-semibold text-[#787269] uppercase">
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
                className={`flex min-h-[68px] cursor-pointer flex-col items-start justify-between rounded-xl border p-2.5 text-left transition-all ${
                  isSelected
                    ? "border-[#1b4332] bg-[#1b4332] text-white shadow-sm"
                    : isToday
                      ? "border-[#c8dbd0] bg-[#edf3ef] text-[#1b4332] shadow-xs"
                      : "border-[#e6e1d8] bg-[#faf9f6] text-[#171614] hover:border-[#c8dbd0] hover:bg-white hover:shadow-xs"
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
                            ? "bg-white"
                            : ev.type === "Invoice Due"
                              ? "bg-[#9a5b25]"
                              : "bg-[#1b4332]"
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
        <div className="rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)]">
          <h3 className="border-b border-[#ebe6dd] pb-3 text-lg font-bold text-[#171614]">
            Schedule · Dec {selectedDay}, 2026
          </h3>
          <div className="mt-4 space-y-2.5">
            {selectedEvents.length > 0 ? (
              selectedEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-[#e6e1d8] bg-[#faf9f6] p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#c8dbd0] bg-[#edf3ef] px-2.5 py-0.5 text-[10px] font-semibold text-[#1b4332]">
                      {ev.type}
                    </span>
                    <span className="text-[11px] text-[#787269]">{ev.time}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#171614]">
                    {ev.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6e6961]">{ev.hotelName}</p>
                </div>
              ))
            ) : (
              <p className="py-4 text-xs text-[#787269]">
                No arrivals or reminders scheduled for this day.
              </p>
            )}
          </div>
        </div>

        {/* Add Upcoming Item Form */}
        <form
          onSubmit={handleAddEvent}
          className="space-y-3 rounded-[20px] border border-[#c8dbd0] bg-[#edf3ef] p-6 text-[#171614] shadow-[0_6px_24px_-12px_rgba(27,67,50,0.2)]"
        >
          <h3 className="text-base font-bold text-[#1b4332]">
            Add item for Dec {selectedDay}
          </h3>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event or arrival title"
            required
            className="h-10 w-full rounded-xl border border-[#c8dbd0] bg-white px-3.5 text-xs text-[#171614] shadow-xs placeholder:text-[#8a847b] focus:border-[#1b4332] focus:outline-none"
          />
          <select
            value={hotelName}
            onChange={(e) => setHotelName(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#c8dbd0] bg-white px-3 text-xs text-[#171614] shadow-xs focus:border-[#1b4332] focus:outline-none"
          >
            <option value="Span Resort & Spa">Span Resort &amp; Spa</option>
            <option value="Taj Theog Resort & Spa">
              Taj Theog Resort &amp; Spa
            </option>
            <option value="Blue Poppy Resort">Blue Poppy Resort</option>
            <option value="Sterling Mussoorie">Sterling Mussoorie</option>
            <option value="Welcomhotel Hamsa">Welcomhotel Hamsa</option>
          </select>
          <div className="grid grid-cols-2 gap-2.5">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as UpcomingItem["type"])}
              className="h-10 rounded-xl border border-[#c8dbd0] bg-white px-3 text-xs text-[#171614] shadow-xs focus:border-[#1b4332] focus:outline-none"
            >
              <option value="Check-in">Check-in</option>
              <option value="Check-out">Check-out</option>
              <option value="VIP Arrival">VIP Arrival</option>
              <option value="Event">Event</option>
              <option value="Invoice Due">Invoice Due</option>
            </select>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="h-10 rounded-xl border border-[#c8dbd0] bg-white px-3 text-xs text-[#171614] shadow-xs focus:border-[#1b4332] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-10 w-full cursor-pointer rounded-full bg-[#1b4332] text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#143326] active:scale-[0.98]"
          >
            + Add to Schedule
          </button>
        </form>
      </div>
    </div>
  );
}
