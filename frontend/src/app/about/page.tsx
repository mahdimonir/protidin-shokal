import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen py-8">
      <div className="news-container max-w-4xl">
        <Breadcrumbs items={[{ label: "আমাদের সম্পর্কে" }]} />
        
        <h1 className="text-4xl lg:text-5xl font-serif font-black text-black mb-12 mt-4">আমাদের সম্পর্কে</h1>
        
        <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
          <p className="text-xl font-bold text-gray-800 leading-relaxed mb-8">
            'প্রতিদিন সকাল' বাংলাদেশের অন্যতম দ্রুতবর্ধনশীল ডিজিটাল নিউজ পোর্টাল। আমরা বস্তুনিষ্ঠ, স্বাধীন এবং দায়িত্বশীল সাংবাদিকতায় বিশ্বাসী।
          </p>

          <h2 className="text-2xl font-bold text-black mt-10 mb-4">আমাদের লক্ষ্য ও উদ্দেশ্য</h2>
          <p>
            আমাদের প্রধান লক্ষ্য হলো দেশ ও বিদেশের সর্বশেষ, তাৎপর্যপূর্ণ এবং নির্ভরযোগ্য খবর সব চেয়ে দ্রুত পাঠকের কাছে পৌঁছে দেওয়া। পাঠককে সব সময় হালনাগাদ রাখার পাশাপাশি সমাজে ইতিবাচক পরিবর্তন আনতে আমরা বদ্ধপরিকর।
          </p>
          
          <h2 className="text-2xl font-bold text-black mt-10 mb-4">আমাদের নীতি</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>বস্তুনিষ্ঠতা:</strong> তথ্য যাচাই ও সত্যতা নিশ্চিত করেই আমরা সংবাদ প্রকাশ করি।</li>
            <li><strong>নিরপেক্ষতা:</strong> কোনো ধরনের রাজনৈতিক বা কর্পোরেট প্রভাব মুক্ত থেকে আমরা স্বাধীন সাংবাদিকতা করি।</li>
            <li><strong>দায়িত্বশীলতা:</strong> সমাজ ও রাষ্ট্রের প্রতি দায়বদ্ধ থেকে আমরা সংবাদ পরিবেশন করি।</li>
          </ul>

          <h2 className="text-2xl font-bold text-black mt-10 mb-4">যোগাযোগ</h2>
          <p>
             আমাদের সাথে যেকোনো বিষয়ে যোগাযোগ করতে পারেন:
             <br/>
             <strong>Email:</strong> info@protidinshokal.com<br/>
             <strong>Phone:</strong> +৮৮০ ১৭১২-৩৪৫৬৭৮<br/>
             <strong>Address:</strong> কাওরান বাজার, ঢাকা-১২১৫, বাংলাদেশ
          </p>
        </div>
      </div>
    </div>
  );
}
