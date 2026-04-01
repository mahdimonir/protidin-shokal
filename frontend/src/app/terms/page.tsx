import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | Protidin Shokal",
  description: "Terms of Use and Conditions for Protidin Shokal News Portal",
};

export default function TermsOfUsePage() {
  return (
    <div className="bg-white py-12 lg:py-20 min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 lg:px-0">
        
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl lg:text-5xl font-serif font-black text-gray-900 mb-4">ব্যবহারের শর্তাবলী</h1>
          <p className="text-gray-500 font-medium">Terms of Use</p>
          <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
          <p className="text-sm text-gray-400 mt-4">সর্বশেষ আপডেট: ১১ মার্চ, ২০২৬</p>
        </div>

        {/* Content */}
        <div className="prose prose-lg prose-headings:font-serif prose-headings:font-bold prose-a:text-primary mx-auto text-gray-700 space-y-8">
          
          <section>
            <h2 className="text-2xl text-gray-900 mb-4">১. সাধারণ শর্তাবলী</h2>
            <p>
              প্রতিদিন সকাল (Protidin Shokal) ওয়েবসাইটে প্রবেশ এবং এর সেবা ব্যবহারের মাধ্যমে আপনি এই শর্তাবলীর সাথে একমত পোষণ করছেন বলে গণ্য হবে। যদি এই শর্তাবলীর কোনো অংশের সাথে আপনি দ্বিমত পোষণ করেন, তবে আমাদের সেবা ব্যবহার থেকে বিরত থাকার অনুরোধ করা হচ্ছে।
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gray-900 mb-4">২. মেধা সম্পদ (Intellectual Property)</h2>
            <p>
              ওয়েবসাইটে প্রকাশিত সকল কনটেন্ট (সংবাদ, ছবি, ভিডিও, লোগো, অডিও) "প্রতিদিন সকাল" এর নিজস্ব সম্পত্তি বা অনুমোদিত থার্ড-পার্টি কর্তৃক সরবরাহকৃত। পূর্বানুমতি ব্যতীত এই কনটেন্ট বাণিজ্যিক উদ্দেশ্যে নকল, সংরক্ষণ, বা অন্য কোনো মাধ্যমে প্রকাশ আইনত দণ্ডনীয় অপরাধ।
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gray-900 mb-4">৩. ব্যবহারকারীর আচরণ</h2>
            <p>
              আমাদের প্ল্যাটফর্মে মন্তব্য (Comment) করার সময় বা অন্য কোনো ভাবে যুক্ত হওয়ার ক্ষেত্রে শালীনতা বজায় রাখা বাধ্যতামূলক। কোনো ধরনের উস্কানিমূলক, মানহানিকর, অশ্লীল বা বিভ্রান্তিকর তথ্য ছড়ানো থেকে বিরত থাকার অনুরোধ করা হচ্ছে।
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gray-900 mb-4">৪. খবরের সত্যতা ও দায়বদ্ধতা</h2>
            <p>
              আমরা সর্বোচ্চ সতর্কতার সাথে সঠিক সংবাদ পরিবেশনের চেষ্টা করি। তবে, কোনো সংবাদের তথ্যগত ত্রুটি থাকলে তা সংশোধনের অধিকার আমরা সংরক্ষণ করি। প্রকাশিত সংবাদের ওপর ভিত্তি করে নেওয়া কোনো ব্যক্তিগত বা ব্যবসায়িক সিদ্ধান্তের জন্য প্রতিদিন সকাল দায়ী থাকবে না।
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-gray-900 mb-4">৫. অভিযোগ নিষ্পত্তি</h2>
            <p>
              আমাদের পরিবেশিত কোনো সংবাদের ব্যাপারে আপনার আপত্তি বা অভিযোগ থাকলে যথাযথ প্রমাণের ভিত্তিতে আমাদের সাথে সরাসরি যোগাযোগ করতে পারবেন। যৌক্তিক অভিযোগের ক্ষেত্রে আমরা দ্রুত সংশোধনী বা ব্যাখ্যা প্রদানে সচেষ্ট হব।
            </p>
          </section>

          <section className="bg-gray-50 p-6 rounded-xl border border-gray-100 mt-10">
            <h2 className="text-xl text-gray-900 mb-2 mt-0">যোগাযোগ</h2>
            <p className="mb-0 text-sm">
              এই শর্তাবলী সম্পর্কে আপনার কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করতে পারেন:<br/><br/>
              <strong>ই-মেইল:</strong> legal@protidinshokal.com<br/>
              <strong>টেলিফোন:</strong> +880 1234 567 890
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
