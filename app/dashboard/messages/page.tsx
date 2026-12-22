"use client";

import { FormEvent, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  InquiryStatus,
  markInquiryRead,
  replyToInquiry,
  selectDashboard,
} from "@/redux/features/dashboardSlice";
import StatusPill from "@/components/dashboard/StatusPill";

export default function MessagesPage() {
  const dispatch = useAppDispatch();
  const { inquiries, darkMode, searchQuery } = useAppSelector(selectDashboard);

  const [filter, setFilter] = useState<"All" | InquiryStatus>("All");
  const [selectedId, setSelectedId] = useState<string>(inquiries[0]?.id ?? "");
  const [replyText, setReplyText] = useState("");

  const q = searchQuery.trim().toLowerCase();
  const filtered = inquiries.filter((item) => {
    const matchesStatus = filter === "All" || item.status === filter;
    const matchesQuery =
      !q ||
      `${item.guestName} ${item.hotelName} ${item.subject} ${item.preview}`
        .toLowerCase()
        .includes(q);
    return matchesStatus && matchesQuery;
  });

  const activeInquiry =
    inquiries.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    dispatch(markInquiryRead(id));
  };

  const handleSendReply = (e: FormEvent) => {
    e.preventDefault();
    if (!activeInquiry || !replyText.trim()) return;
    dispatch(replyToInquiry({ id: activeInquiry.id, text: replyText }));
    setReplyText("");
  };

  return (
    <div className="animate-fade-up space-y-5">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["All", "Unread", "Pending", "Resolved"] as const).map((tab) => {
            const count =
              tab === "All"
                ? inquiries.length
                : inquiries.filter((i) => i.status === tab).length;
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#dcf763] text-[#181726]"
                    : darkMode
                      ? "bg-white/8 text-zinc-300 hover:bg-white/14"
                      : "bg-[#f4f5f7] text-[#555966] hover:bg-[#e8eaef]"
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Inbox Split View */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Thread List */}
        <div
          className={`space-y-2.5 rounded-[26px] p-4 lg:col-span-5 ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
        >
          {filtered.map((inq) => {
            const selected = activeInquiry?.id === inq.id;
            return (
              <button
                key={inq.id}
                type="button"
                onClick={() => handleSelect(inq.id)}
                className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl p-4 text-left transition-all ${
                  selected
                    ? "bg-[#181726] text-white shadow-md"
                    : darkMode
                      ? "bg-white/5 hover:bg-white/10"
                      : "bg-white hover:shadow-xs"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${inq.avatarColor}`}
                >
                  {inq.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold">
                      {inq.guestName}
                    </p>
                    <span
                      className={`shrink-0 text-[10px] ${
                        selected ? "text-[#dcf763]" : "opacity-60"
                      }`}
                    >
                      {inq.time}
                    </span>
                  </div>
                  <p
                    className={`mt-0.5 truncate text-[11px] font-medium ${
                      selected
                        ? "text-zinc-300"
                        : darkMode
                          ? "text-zinc-400"
                          : "text-[#6c7080]"
                    }`}
                  >
                    {inq.hotelName} · {inq.subject}
                  </p>
                  <p
                    className={`mt-1 truncate text-xs ${
                      selected ? "text-zinc-400" : "opacity-70"
                    }`}
                  >
                    {inq.preview}
                  </p>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm opacity-60">
              No inquiries match this filter.
            </p>
          )}
        </div>

        {/* Active Conversation */}
        <div
          className={`flex min-h-[480px] flex-col justify-between rounded-[26px] p-6 lg:col-span-7 ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
        >
          {activeInquiry ? (
            <>
              <div>
                <div
                  className={`flex flex-wrap items-start justify-between gap-3 border-b pb-4 ${
                    darkMode ? "border-white/10" : "border-[#e3e5ea]"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-lg font-bold">
                        {activeInquiry.guestName}
                      </h2>
                      <StatusPill
                        status={activeInquiry.status}
                        darkMode={darkMode}
                      />
                    </div>
                    <p
                      className={`mt-1 text-xs ${
                        darkMode ? "text-zinc-400" : "text-[#6c7080]"
                      }`}
                    >
                      {activeInquiry.hotelName} · {activeInquiry.checkInWindow}{" "}
                      · {activeInquiry.partySize}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      darkMode ? "bg-white/10" : "bg-white"
                    }`}
                  >
                    {activeInquiry.email}
                  </span>
                </div>

                {/* Messages */}
                <div className="mt-5 space-y-3">
                  {activeInquiry.messages.map((msg) => {
                    const isHotel = msg.sender === "hotel";
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${
                          isHotel ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            isHotel
                              ? "bg-[#181726] text-white"
                              : darkMode
                                ? "bg-white/10 text-zinc-100"
                                : "bg-white text-[#181726] shadow-xs"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <p
                            className={`mt-1 text-[10px] ${
                              isHotel ? "text-[#dcf763]" : "opacity-55"
                            }`}
                          >
                            {isHotel ? "You" : activeInquiry.guestName} ·{" "}
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reply Box */}
              <form
                onSubmit={handleSendReply}
                className="mt-6 flex items-center gap-2.5"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a reply to resolve this inquiry…"
                  className={`h-11 flex-1 rounded-full px-5 text-sm focus:outline-none ${
                    darkMode
                      ? "border border-white/10 bg-[#14141f] text-white placeholder:text-zinc-500 focus:border-[#dcf763]"
                      : "bg-white text-[#181726] placeholder:text-[#888c9c] shadow-xs focus:ring-2 focus:ring-[#181726]/15"
                  }`}
                />
                <button
                  type="submit"
                  className="h-11 shrink-0 cursor-pointer rounded-full bg-[#dcf763] px-6 text-xs font-bold text-[#181726] transition-transform hover:brightness-95 active:scale-[0.98]"
                >
                  Send Reply
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm opacity-60">
              Select an inquiry to view the conversation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
