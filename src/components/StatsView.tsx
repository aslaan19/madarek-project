"use client";

import { useState, useEffect } from "react";
import { Calendar, TrendingUp, Clock, Award, Book } from "lucide-react";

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
  const [stats, setStats] = useState<Stats>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    booksCompleted: 0,
    topReaders: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, [activePeriod]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/stats?period=${activePeriod}`);
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error(error);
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

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6 flex gap-4 flex-wrap justify-center">
        {periods.map((period) => (
          <button
            key={period.id}
            onClick={() => setActivePeriod(period.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-colors ${
              activePeriod === period.id
                ? "bg-amber-700 text-white"
                : "bg-white text-gray-700 hover:bg-amber-50"
            }`}
          >
            <period.icon className="w-5 h-5" />
            {period.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700 mx-auto"></div>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Clock className="w-12 h-12 text-amber-700 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-700 mb-2">
                إجمالي وقت القراءة
              </h3>
              <div className="text-4xl font-bold text-amber-700">
                {stats.hours}:{stats.minutes.toString().padStart(2, "0")}:
                {stats.seconds.toString().padStart(2, "0")}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Book className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-700 mb-2">
                الكتب المكتملة
              </h3>
              <div className="text-4xl font-bold text-green-600">
                {stats.booksCompleted}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-right">
              🏆 أكثر القراء نشاطاً
            </h3>
            {stats.topReaders.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                لا توجد بيانات حالياً
              </p>
            ) : (
              <div className="space-y-3">
                {stats.topReaders.map((reader, idx) => (
                  <div
                    key={reader.name}
                    className="flex items-center gap-4 p-4 bg-amber-50 rounded-lg"
                  >
                    <span className="text-2xl font-bold text-amber-700 w-8">
                      {idx + 1}
                    </span>
                    <div className="flex-1 text-right">
                      <div className="font-bold text-gray-800">
                        {reader.name}
                      </div>
                    </div>
                    <div className="text-lg font-bold text-amber-700">
                      {reader.hours}:
                      {reader.minutes.toString().padStart(2, "0")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
