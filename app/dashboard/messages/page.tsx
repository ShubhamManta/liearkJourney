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
  const { inquiries, searchQuery } = useAppSelector(selectDashboard);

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
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold shadow-xs transition-all ${
                  active
                    ? "border-[#1b4332] bg-[#1b4332] text-white"
                    : "border-[#dcd6cc] bg-white text-[#5e5a54] hover:border-[#1b4332]/40 hover:text-[#171614]"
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
        <div className="space-y-2.5 rounded-[20px] border border-[#dcd6cc] bg-white p-4 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] lg:col-span-5">
          {filtered.map((inq) => {
            const selected = activeInquiry?.id === inq.id;
            return (
              <button
                key={inq.id}
                type="button"
                onClick={() => handleSelect(inq.id)}
                className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                  selected
                    ? "border-[#c8dbd0] bg-[#edf3ef] text-[#171614] shadow-xs"
                    : "border-[#e6e1d8] bg-[#faf9f6] text-[#171614] hover:border-[#c8dbd0] hover:bg-white hover:shadow-xs"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/5 text-xs font-bold ${inq.avatarColor}`}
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
                        selected
                          ? "font-semibold text-[#1b4332]"
                          : "text-[#8a847b]"
                      }`}
                    >
                      {inq.time}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] font-medium text-[#5e5a54]">
                    {inq.hotelName} · {inq.subject}
                  </p>
                  <p className="mt-1 truncate text-xs text-[#787269]">
                    {inq.preview}
                  </p>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-[#787269]">
              No inquiries match this filter.
            </p>
          )}
        </div>

        {/* Active Conversation */}
        <div className="flex min-h-[480px] flex-col justify-between rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] lg:col-span-7">
          {activeInquiry ? (
            <>
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e6e1d8] pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-lg font-bold text-[#171614]">
                        {activeInquiry.guestName}
                      </h2>
                      <StatusPill status={activeInquiry.status} />
                    </div>
                    <p className="mt-1 text-xs text-[#6e6961]">
                      {activeInquiry.hotelName} · {activeInquiry.checkInWindow}{" "}
                      · {activeInquiry.partySize}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#dcd6cc] bg-[#faf9f6] px-3 py-1 text-[11px] font-semibold text-[#4a4640] shadow-xs">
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
                          className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${
                            isHotel
                              ? "border border-[#143326] bg-[#1b4332] text-white"
                              : "border border-[#e6e1d8] bg-[#faf9f6] text-[#171614]"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <p
                            className={`mt-1 text-[10px] ${
                              isHotel ? "text-[#cfe0d5]" : "text-[#8a847b]"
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
                className="mt-6 flex items-center gap-2.5 border-t border-[#ebe6dd] pt-4"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a reply to resolve this inquiry…"
                  className="h-11 flex-1 rounded-full border border-[#dcd6cc] bg-[#faf9f6] px-5 text-sm text-[#171614] shadow-xs placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/12 focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-11 shrink-0 cursor-pointer rounded-full bg-[#1b4332] px-6 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#143326] active:scale-[0.98]"
                >
                  Send Reply
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm text-[#787269]">
              Select an inquiry to view the conversation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
