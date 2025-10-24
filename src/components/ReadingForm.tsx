'use client';

import { useState, useEffect } from 'react';
import { Search, Book } from 'lucide-react';

export default function ReadingForm() {
  const [members, setMembers] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMember, setSelectedMember] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [bookCompleted, setBookCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const res = await fetch('/api/members');
    const data = await res.json();
    setMembers(data.map((m: any) => m.name));
  };

  const filteredMembers = members.filter(name =>
    name.includes(searchTerm)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          memberName: selectedMember,
          date,
          hours,
          minutes,
          seconds,
          bookCompleted
        })
      });

      if (res.ok) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
        
        setSelectedMember('');
        setSearchTerm('');
        setDate(new Date().toISOString().split('T')[0]);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
        setBookCompleted(false);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <Book className="w-8 h-8 text-amber-700" />
          <h2 className="text-2xl font-bold text-gray-800">تسجيل جلسة قراءة</h2>
        </div>

        {showSuccess && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-center">
            ✅ تم تسجيل جلسة القراءة بنجاح!
          </div>
        )}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
              الاسم الكريم *
            </label>
            <div className="relative">
              <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحث عن اسمك..."
                className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg text-right"
              />
            </div>
            {searchTerm && (
              <div className="mt-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg">
                {filteredMembers.map(name => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setSelectedMember(name);
                      setSearchTerm(name);
                    }}
                    className="w-full px-4 py-2 text-right hover:bg-amber-50 transition-colors"
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
            {selectedMember && (
              <div className="mt-2 p-2 bg-amber-50 rounded text-right text-sm">
                المختار: <strong>{selectedMember}</strong>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
              تاريخ القراءة *
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-right"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
              مدة القراءة *
            </label>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <label className="text-xs text-gray-600">ثانية</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={seconds}
                  onChange={(e) => setSeconds(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-center"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600">دقيقة</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={minutes}
                  onChange={(e) => setMinutes(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-center"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600">ساعة</label>
                <input
                  type="number"
                  min="0"
                  value={hours}
                  onChange={(e) => setHours(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-center"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3 text-right">
              هل أتممت كتاباً اليوم؟ *
            </label>
            <div className="flex gap-6 justify-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <span>نعم</span>
                <input
                  type="radio"
                  checked={bookCompleted === true}
                  onChange={() => setBookCompleted(true)}
                  className="w-4 h-4"
                />
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <span>لا</span>
                <input
                  type="radio"
                  checked={bookCompleted === false}
                  onChange={() => setBookCompleted(false)}
                  className="w-4 h-4"
                />
              </label>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!selectedMember || loading}
            className="w-full bg-amber-700 text-white py-3 rounded-lg font-bold hover:bg-amber-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'جاري التسجيل...' : 'تسجيل القراءة'}
          </button>
        </div>
      </div>
    </div>
  );
}