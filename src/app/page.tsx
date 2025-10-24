import Link from "next/link";
import { Book, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <Book className="w-20 h-20 text-amber-700 mx-auto mb-4" />
          <h1 className="text-5xl font-bold text-gray-800 mb-4">مدارك</h1>
          <p className="text-xl text-gray-600">نظام تتبع القراءة</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/submit" className="group">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow cursor-pointer">
              <Book className="w-16 h-16 text-amber-700 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                تسجيل قراءة
              </h2>
              <p className="text-gray-600">سجّل ساعات قراءتك اليومية</p>
            </div>
          </Link>

          <Link href="/stats" className="group">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow cursor-pointer">
              <TrendingUp className="w-16 h-16 text-green-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                الإحصائيات
              </h2>
              <p className="text-gray-600">تابع تقدمك وإنجازاتك</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
