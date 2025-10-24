"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  TrendingUp,
  Clock,
  Award,
  Book,
  Trophy,
  Sparkles,
} from "lucide-react";

interface Stats {
  hours: number;
  minutes: number;
  seconds: number;
  booksCompleted: number;
  topReaders: Array<{
    name: string;
    hours: number;
    minutes: number;
  }>;
}

export default function StatsView() {
  const [activePeriod, setActivePeriod] = useState("today");
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
  }, [activePeriod]);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/stats?period=${activePeriod}`);
      if (!res.ok) {
        throw new Error("Failed to fetch stats");
      }
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Error fetching stats:", err);
      setError("فشل تحميل الإحصائيات");
      setStats({
        hours: 0,
        minutes: 0,
        seconds: 0,
        booksCompleted: 0,
        topReaders: [],
      });
    } finally {
      setLoading(false);
    }
  };

  const periods = [
    { id: "today", label: "اليوم", icon: Calendar },
    { id: "week", label: "الأسبوع", icon: TrendingUp },
    { id: "month", label: "الشهر", icon: Clock },
    { id: "year", label: "السنة", icon: Award },
  ];

  const getMedalEmoji = (index: number) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return "🏅";
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Period Selection */}
      <div className="mb-8 flex gap-3 flex-wrap justify-center">
        {periods.map((period, index) => (
          <button
            key={period.id}
            onClick={() => setActivePeriod(period.id)}
            className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg animate-slide-in-up ${
              activePeriod === period.id
                ? "bg-gradient-to-r from-[#6B4423] to-[#4A2F1A] text-[#FAF8F4] shadow-xl"
                : "bg-gradient-to-br from-[#FAF8F4] to-[#F5F1E8] text-[#6B4423] border-2 border-[#E8C9A0] hover:border-[#D4A574]"
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <period.icon className="w-5 h-5" strokeWidth={2.5} />
            {period.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-20 animate-scale-in">
          <div className="relative inline-block mb-6">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#E8C9A0] border-t-[#D4A574] mx-auto"></div>
            <Book className="w-6 h-6 text-[#6B4423] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="text-lg text-[#6B4423] font-semibold">
            جاري تحميل الإحصائيات...
          </p>
        </div>
      ) : error ? (
        <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300 rounded-3xl p-8 text-center text-red-800 shadow-xl animate-scale-in">
          <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <p className="text-xl font-bold mb-4">{error}</p>
          <button
            onClick={fetchStats}
            className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl hover:from-red-700 hover:to-red-800 font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            إعادة المحاولة
          </button>
        </div>
      ) : stats ? (
        <>
          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Reading Time Card */}
            <div className="relative bg-gradient-to-br from-[#FAF8F4] to-[#F5F1E8] rounded-3xl shadow-xl p-8 text-center border-2 border-[#E8C9A0] overflow-hidden animate-slide-in-up hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D4A574] to-transparent opacity-20 rounded-bl-full"></div>

              <div className="relative z-10">
                <div className="bg-gradient-to-br from-[#D4A574] to-[#6B4423] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Clock className="w-8 h-8 text-[#FAF8F4]" strokeWidth={2.5} />
                </div>
                <h3 className="text-lg font-bold text-[#6B4423] mb-3 flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4A574]" />
                  إجمالي وقت القراءة
                  <Sparkles className="w-4 h-4 text-[#D4A574]" />
                </h3>
                <div className="text-5xl font-extrabold bg-gradient-to-r from-[#6B4423] to-[#D4A574] bg-clip-text text-transparent">
                  {stats.hours}:{stats.minutes.toString().padStart(2, "0")}:
                  {stats.seconds.toString().padStart(2, "0")}
                </div>
              </div>
            </div>

            {/* Books Completed Card */}
            <div className="relative bg-gradient-to-br from-[#FAF8F4] to-[#F5F1E8] rounded-3xl shadow-xl p-8 text-center border-2 border-[#E8C9A0] overflow-hidden animate-slide-in-up delay-100 hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#6B4423] to-transparent opacity-10 rounded-tr-full"></div>

              <div className="relative z-10">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Book className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-lg font-bold text-[#6B4423] mb-3 flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-green-500" />
                  الكتب المكتملة
                  <Sparkles className="w-4 h-4 text-green-500" />
                </h3>
                <div className="text-5xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                  {stats.booksCompleted}
                </div>
              </div>
            </div>
          </div>

          {/* Top Readers Leaderboard */}
          <div className="relative bg-gradient-to-br from-[#FAF8F4] to-[#F5F1E8] rounded-3xl shadow-xl p-8 border-2 border-[#E8C9A0] overflow-hidden animate-slide-in-up delay-200">
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-[#D4A574] to-transparent opacity-10 rounded-br-full"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-amber-400 to-yellow-500 p-3 rounded-xl shadow-lg">
                  <Trophy className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-bold text-[#6B4423]">
                  أكثر القراء نشاطاً
                </h3>
              </div>

              {stats.topReaders.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-[#E8C9A0]/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Book className="w-10 h-10 text-[#6B4423]/40" />
                  </div>
                  <p className="text-[#6B4423]/60 text-lg font-semibold">
                    لا توجد بيانات حالياً
                  </p>
                  <p className="text-[#6B4423]/40 text-sm mt-2">
                    ابدأ بتسجيل قراءاتك لتظهر هنا!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {stats.topReaders.map((reader, idx) => (
                    <div
                      key={reader.name}
                      className={`flex items-center gap-4 p-5 rounded-2xl transition-all hover:scale-[1.02] shadow-md hover:shadow-lg ${
                        idx === 0
                          ? "bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-amber-300"
                          : idx === 1
                          ? "bg-gradient-to-r from-gray-100 to-slate-100 border-2 border-gray-300"
                          : idx === 2
                          ? "bg-gradient-to-r from-orange-100 to-amber-100 border-2 border-orange-300"
                          : "bg-gradient-to-r from-[#E8C9A0]/20 to-[#D4A574]/10 border-2 border-[#E8C9A0]"
                      }`}
                    >
                      <span className="text-4xl min-w-[3rem] text-center">
                        {getMedalEmoji(idx)}
                      </span>
                      <div className="flex-1 text-right">
                        <div className="font-bold text-lg text-[#6B4423]">
                          {reader.name}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-[#6B4423]/60" />
                        <div className="text-xl font-extrabold bg-gradient-to-r from-[#6B4423] to-[#D4A574] bg-clip-text text-transparent">
                          {reader.hours}:
                          {reader.minutes.toString().padStart(2, "0")}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
