"use client";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-white min-h-[80vh] py-8 transition-colors duration-300">
      <div className="news-container max-w-5xl">
        <Breadcrumbs items={[{ label: "যোগাযোগ" }]} />
        
        <h1 className="text-4xl lg:text-5xl font-serif font-black text-black mb-12 mt-4 text-center">যোগাযোগ করুন</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Contact Details Column */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">আমাদের ঠিকানা ও তথ্য</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                'প্রতিদিন সকাল' সম্পর্কে কোনো জিজ্ঞাসা, পরামর্শ, বা সংবাদ পাঠাতে চাইলে নিচের তথ্যগুলোতে যোগাযোগ করতে পারেন। আমাদের প্রতিনিধিরা দ্রুত আপনার সাথে যোগাযোগ করবেন।
              </p>
            </div>

            <div className="flex items-start gap-4">
               <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
               </div>
               <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">প্রধান কার্যালয়</h3>
                  <p className="text-gray-600 leading-relaxed">
                     কাওরান বাজার, ঢাকা-১২১৫<br />
                     বাংলাদেশ
                  </p>
               </div>
            </div>

            <div className="flex items-start gap-4">
               <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
               </div>
               <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">ফোন নম্বর</h3>
                  <p className="text-gray-600 leading-relaxed">
                     +৮৮০ ১৭১২-৩৪৫৬৭৮ (রিপোর্টিং)<br />
                     +৮৮০ ১৮১৯-০৯৮৭৬৫ (বিজ্ঞাপন)
                  </p>
               </div>
            </div>

            <div className="flex items-start gap-4">
               <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
               </div>
               <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">ইমেইল</h3>
                  <p className="text-gray-600 leading-relaxed">
                     info@protidinshokal.com (সাধারণ জিজ্ঞাসা)<br />
                     news@protidinshokal.com (সংবাদ প্রেরণ)<br />
                     ads@protidinshokal.com (বিজ্ঞাপন)
                  </p>
               </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
             
             <h2 className="text-2xl font-bold text-gray-800 mb-6 relative z-10">আমাদের বার্তা পাঠান</h2>
             
             <form className="space-y-5 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-1.5">আপনার নাম *</label>
                  <input type="text" id="name" placeholder="আপনার পূর্ণ নাম লিখুন" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white shadow-sm" required />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-1.5">ইমেইল ঠিকানা *</label>
                  <input type="email" id="email" placeholder="example@email.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white shadow-sm" required />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-bold text-gray-700 mb-1.5">বিষয়</label>
                  <input type="text" id="subject" placeholder="কী বিষয়ে যোগাযোগ করছেন?" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white shadow-sm" />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-1.5">আপনার বার্তা *</label>
                  <textarea id="message" rows={5} placeholder="বিস্তারিত লিখুন..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white shadow-sm resize-y" required></textarea>
                </div>
                
                <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all text-lg">
                   বার্তা পাঠান
                </button>
             </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}
