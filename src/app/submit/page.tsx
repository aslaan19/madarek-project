import ReadingForm from "@/components/ReadingForm";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SubmitPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-4"
      dir="rtl"
    >
      <div className="container mx-auto py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 mb-6"
        >
          <ArrowRight className="w-5 h-5" />
          <span>العودة للرئيسية</span>
        </Link>
        <ReadingForm />
      </div>
    </div>
  );
}
