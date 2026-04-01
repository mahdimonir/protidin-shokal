import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export default function AdvertisePage() {
  return (
    <div className="bg-white min-h-screen py-8">
      <div className="news-container max-w-4xl">
        <Breadcrumbs items={[{ label: "বিজ্ঞাপন দিন" }]} />
        
        <h1 className="text-4xl lg:text-5xl font-serif font-black text-black mb-12 mt-4">বিজ্ঞাপন দিন</h1>
        
        <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
          <p className="text-xl font-bold text-gray-800 leading-relaxed mb-8">
            আপনার পণ্য বা সেবার প্রসার ঘটাতে 'প্রতিদিন সকাল' ডিজিটাল নিউজ পোর্টালে বিজ্ঞাপন দিন। প্রতিদিন লাখো পাঠকের কাছে পৌঁছে যাক আপনার বার্তা।
          </p>

          <h2 className="text-2xl font-bold text-black mt-10 mb-4">বিজ্ঞাপনের ধরন</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="font-bold text-primary mb-2">ব্যানার বিজ্ঞাপন</h3>
              <p className="text-sm">হোমপেজ এবং নিউজ পেজে বিভিন্ন সাইজের ব্যানার প্লেসমেন্ট।</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="font-bold text-primary mb-2">স্পন্সরড কন্টেন্ট</h3>
              <p className="text-sm">আপনার ব্র্যান্ডের জন্য আর্টিকেল, ভিডিও ও প্রোমোশনাল সংবাদ।</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-black mt-10 mb-4">বিজ্ঞাপনের জন্য যোগাযোগ</h2>
          <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10 mt-6">
             <p className="mb-4">
                আমাদের মার্কেটিং টিমের সাথে যোগাযোগ করে আপনার প্রয়োজন অনুযায়ী বিজ্ঞাপন প্যাকেজ বেছে নিন।
             </p>
             <p>
                <strong>Email:</strong> ads@protidinshokal.com<br/>
                <strong>Phone:</strong> +৮৮০ ১৮১৯-০৯৮৭৬৫<br/>
                <strong>Office:</strong> সেল্‌স অ্যান্ড মার্কেটিং বিভাগ, কাওরান বাজার, ঢাকা-১২১৫
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
