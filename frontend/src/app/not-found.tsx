import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
      <div className="text-8xl font-black text-primary mb-4">৪০৪</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">পাতাটি পাওয়া যায়নি</h2>
      <p className="text-gray-500 mb-6 max-w-md">আপনি যে পাতাটি খুঁজছেন তা সরানো হয়েছে, নামকরণ করা হয়েছে, বা কখনই বিদ্যমান ছিল না।</p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors"
      >
        হোমপেজে ফিরুন
      </Link>
    </div>
  );
}
