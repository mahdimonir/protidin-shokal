export default function Loading() {
  return (
    <div className="news-container py-6 lg:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Article Area */}
        <div className="lg:col-span-8 animate-pulse">
          {/* Breadcrumb */}
          <div className="h-4 bg-gray-200 rounded w-32 mb-4" />
          
          {/* Title */}
          <div className="space-y-3 mb-6">
            <div className="h-10 bg-gray-200 rounded w-full" />
            <div className="h-10 bg-gray-200 rounded w-5/6" />
          </div>

          {/* Meta Bar */}
          <div className="flex items-center gap-4 mb-8 border-y border-gray-100 py-3">
            <div className="w-12 h-12 bg-gray-200 rounded-full" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-32" />
              <div className="h-3 bg-gray-200 rounded w-24" />
            </div>
          </div>

          {/* Hero Image */}
          <div className="w-full aspect-[16/9] bg-gray-200 rounded-xl mb-8" />

          {/* Content Lines */}
          <div className="space-y-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className={`h-4 bg-gray-100 rounded ${i % 4 === 0 ? 'w-4/5' : 'w-full'} ${i % 5 === 0 ? 'w-2/3 mb-8' : ''}`} />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block lg:col-span-4 space-y-8 animate-pulse">
           {/* Ad Block */}
           <div className="h-[250px] w-full bg-gray-100 rounded-xl flex items-center justify-center">
             <div className="text-gray-300 font-bold tracking-widest text-sm">বিজ্ঞাপন</div>
           </div>
           
           {/* Related articles */}
           <div className="space-y-4 mt-8">
             <div className="h-6 bg-gray-200 rounded w-40 mb-6" />
             {[...Array(5)].map((_, i) => (
               <div key={i} className="flex gap-4 pb-4 border-b border-gray-50">
                 <div className="w-24 h-[68px] bg-gray-200 rounded flex-shrink-0" />
                 <div className="flex-1 space-y-2 py-1">
                    <div className="h-3.5 bg-gray-200 rounded w-full" />
                    <div className="h-3.5 bg-gray-200 rounded w-2/3" />
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
