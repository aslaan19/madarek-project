import ReadingForm from "@/components/ReadingForm";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function SubmitPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#FAF8F4] to-[#E8C9A0] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[#D4A574] rounded-full opacity-10 blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-[#6B4423] rounded-full opacity-5 blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        ></div>
      </div>

      <div className="relative z-10 py-12 px-4">
        {/* Header */}
        <div className="max-w-2xl mx-auto mb-8 animate-slide-in-up">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#6B4423] hover:text-[#4A2F1A] transition-colors mb-6 group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span className="font-semibold">العودة للرئيسية</span>
          </Link>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="w-6 h-6 text-[#D4A574] animate-pulse" />
              <h1 className="text-4xl md:text-5xl font-bold text-[#6B4423]">
                تسجيل جلسة قراءة
              </h1>
              <Sparkles className="w-6 h-6 text-[#D4A574] animate-pulse" />
            </div>
            <p className="text-[#6B4423]/70 text-lg">
              سجّل إنجازك اليوم وكن جزءاً من رحلة المعرفة
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="animate-slide-in-up delay-100">
          <ReadingForm />
        </div>
      </div>
    </div>
  );
}
