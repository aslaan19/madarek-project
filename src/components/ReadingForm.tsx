"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
import {
  Search,
  Book,
  Check,
  ChevronDown,
  Clock,
  Sparkles,
} from "lucide-react";

interface Member {
  id: string;
  name: string;
}

export default function ReadingForm() {
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [bookCompleted, setBookCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await fetch("/api/members");
      const data = await res.json();
      setMembers(data);
    } catch (error) {
      console.error("Failed to fetch members:", error);
    }
  };

  const filteredMembers = members.filter((member) =>
    member.name.includes(searchTerm)
  );

  const handleMemberSelect = (member: Member) => {
    setSelectedMember(member);
    setSearchTerm(member.name);
    setShowDropdown(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember) return;

    setLoading(true);

    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memberName: selectedMember.name,
          date,
          hours,
          minutes,
          seconds,
          bookCompleted,
        }),
      });

      if (res.ok) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);

        setSelectedMember(null);
        setSearchTerm("");
        setDate(new Date().toISOString().split("T")[0]);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
        setBookCompleted(false);
      }
    } catch (error) {
      console.error("Failed to submit:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative bg-gradient-to-br from-[#FAF8F4] to-[#F5F1E8] rounded-3xl shadow-2xl p-8 md:p-10 border-2 border-[#E8C9A0] overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D4A574] to-transparent opacity-20 rounded-bl-full"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#6B4423] to-transparent opacity-10 rounded-tr-full"></div>

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-[#D4A574] to-[#6B4423] p-3 rounded-xl">
              <Book className="w-7 h-7 text-[#FAF8F4]" strokeWidth={2.5} />
            </div>
            <h2 className="text-3xl font-bold text-[#6B4423]">
              جلسة قراءة جديدة
            </h2>
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="mb-6 p-5 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl text-green-800 text-center flex items-center justify-center gap-3 animate-scale-in shadow-lg">
              <div className="bg-green-500 p-2 rounded-full">
                <Check className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <span className="font-bold text-lg">
                تم تسجيل جلسة القراءة بنجاح! ✨
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Member Selection */}
            <div ref={dropdownRef}>
              <label className="block text-sm font-bold text-[#6B4423] mb-3 text-right flex items-center justify-end gap-2">
                <span>الاسم الكريم *</span>
                <Sparkles className="w-4 h-4 text-[#D4A574]" />
              </label>
              <div className="relative">
                <Search className="absolute right-4 top-4 w-5 h-5 text-[#6B4423]/40 pointer-events-none z-10" />
                <ChevronDown className="absolute left-4 top-4 w-5 h-5 text-[#6B4423]/40 pointer-events-none z-10" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowDropdown(true);
                    if (
                      selectedMember &&
                      e.target.value !== selectedMember.name
                    ) {
                      setSelectedMember(null);
                    }
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="ابحث عن اسمك أو اختر من القائمة..."
                  className="w-full pr-12 pl-12 py-4 border-2 border-[#E8C9A0] bg-[#FAF8F4] rounded-2xl text-right focus:border-[#D4A574] focus:outline-none focus:ring-4 focus:ring-[#D4A574]/20 transition-all font-semibold text-[#6B4423] placeholder:text-[#6B4423]/40"
                  required
                />

                {showDropdown && (
                  <div className="absolute z-20 w-full mt-2 bg-[#FAF8F4] border-2 border-[#E8C9A0] rounded-2xl shadow-2xl max-h-64 overflow-y-auto">
                    {filteredMembers.length > 0 ? (
                      <div className="py-2">
                        {filteredMembers.map((member) => (
                          <button
                            key={member.id}
                            type="button"
                            onClick={() => handleMemberSelect(member)}
                            className={`w-full px-5 py-3 text-right hover:bg-[#E8C9A0]/30 transition-colors flex items-center justify-between font-semibold ${
                              selectedMember?.id === member.id
                                ? "bg-[#E8C9A0]/50 text-[#6B4423]"
                                : "text-[#6B4423]"
                            }`}
                          >
                            <span>{member.name}</span>
                            {selectedMember?.id === member.id && (
                              <Check
                                className="w-5 h-5 text-[#D4A574]"
                                strokeWidth={3}
                              />
                            )}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="px-4 py-8 text-center text-[#6B4423]/50 font-semibold">
                        لا توجد نتائج
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedMember && !showDropdown && (
                <div className="mt-3 p-4 bg-gradient-to-r from-[#E8C9A0]/30 to-[#D4A574]/20 border-2 border-[#D4A574] rounded-2xl text-right flex items-center justify-between">
                  <span className="text-sm font-bold text-[#6B4423]">
                    المختار:{" "}
                    <span className="text-[#4A2F1A]">
                      {selectedMember.name}
                    </span>
                  </span>
                  <Check className="w-5 h-5 text-[#D4A574]" strokeWidth={3} />
                </div>
              )}
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-bold text-[#6B4423] mb-3 text-right flex items-center justify-end gap-2">
                <span>تاريخ القراءة *</span>
                <Clock className="w-4 h-4 text-[#D4A574]" />
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-5 py-4 border-2 border-[#E8C9A0] bg-[#FAF8F4] rounded-2xl text-right focus:border-[#D4A574] focus:outline-none focus:ring-4 focus:ring-[#D4A574]/20 transition-all font-semibold text-[#6B4423]"
                required
              />
            </div>

            {/* Time Duration */}
            <div>
              <label className="block text-sm font-bold text-[#6B4423] mb-3 text-right flex items-center justify-end gap-2">
                <span>مدة القراءة *</span>
                <Clock className="w-4 h-4 text-[#D4A574]" />
              </label>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <label className="block text-xs text-[#6B4423] mb-2 font-bold">
                    ساعة
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={hours}
                    onChange={(e) =>
                      setHours(Number.parseInt(e.target.value) || 0)
                    }
                    className="w-full px-3 py-4 border-2 border-[#E8C9A0] bg-[#FAF8F4] rounded-2xl text-center focus:border-[#D4A574] focus:outline-none focus:ring-4 focus:ring-[#D4A574]/20 transition-all text-xl font-bold text-[#6B4423]"
                  />
                </div>
                <div className="text-center">
                  <label className="block text-xs text-[#6B4423] mb-2 font-bold">
                    دقيقة
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={minutes}
                    onChange={(e) =>
                      setMinutes(Number.parseInt(e.target.value) || 0)
                    }
                    className="w-full px-3 py-4 border-2 border-[#E8C9A0] bg-[#FAF8F4] rounded-2xl text-center focus:border-[#D4A574] focus:outline-none focus:ring-4 focus:ring-[#D4A574]/20 transition-all text-xl font-bold text-[#6B4423]"
                  />
                </div>
                <div className="text-center">
                  <label className="block text-xs text-[#6B4423] mb-2 font-bold">
                    ثانية
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={seconds}
                    onChange={(e) =>
                      setSeconds(Number.parseInt(e.target.value) || 0)
                    }
                    className="w-full px-3 py-4 border-2 border-[#E8C9A0] bg-[#FAF8F4] rounded-2xl text-center focus:border-[#D4A574] focus:outline-none focus:ring-4 focus:ring-[#D4A574]/20 transition-all text-xl font-bold text-[#6B4423]"
                  />
                </div>
              </div>
            </div>

            {/* Book Completed */}
            <div>
              <label className="block text-sm font-bold text-[#6B4423] mb-4 text-right flex items-center justify-end gap-2">
                <span>هل أتممت كتاباً اليوم؟ *</span>
                <Book className="w-4 h-4 text-[#D4A574]" />
              </label>
              <div className="flex gap-4 justify-end">
                <label className="flex items-center gap-3 cursor-pointer px-8 py-4 rounded-2xl border-2 transition-all hover:scale-105 has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#D4A574]/30 has-[:checked]:to-[#6B4423]/20 has-[:checked]:border-[#D4A574] has-[:checked]:shadow-lg border-[#E8C9A0] bg-[#FAF8F4]">
                  <span className="font-bold text-[#6B4423]">نعم</span>
                  <input
                    type="radio"
                    name="bookCompleted"
                    checked={bookCompleted === true}
                    onChange={() => setBookCompleted(true)}
                    className="w-5 h-5 accent-[#D4A574]"
                  />
                </label>
                <label className="flex items-center gap-3 cursor-pointer px-8 py-4 rounded-2xl border-2 transition-all hover:scale-105 has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#6B4423]/10 has-[:checked]:to-[#6B4423]/5 has-[:checked]:border-[#6B4423] has-[:checked]:shadow-lg border-[#E8C9A0] bg-[#FAF8F4]">
                  <span className="font-bold text-[#6B4423]">لا</span>
                  <input
                    type="radio"
                    name="bookCompleted"
                    checked={bookCompleted === false}
                    onChange={() => setBookCompleted(false)}
                    className="w-5 h-5 accent-[#6B4423]"
                  />
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!selectedMember || loading}
              className="w-full bg-gradient-to-r from-[#6B4423] to-[#4A2F1A] text-[#FAF8F4] py-5 rounded-2xl font-bold text-xl hover:from-[#4A2F1A] hover:to-[#6B4423] transition-all disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#FAF8F4]"></div>
                  جاري التسجيل...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  تسجيل القراءة
                  <Sparkles className="w-5 h-5" />
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
