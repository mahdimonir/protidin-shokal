export default function Loading() {
  return (
    <div className="news-container py-6 lg:py-8">
      {/* Category Header */}
      <div className="animate-pulse mb-8 border-b-2 border-black pb-4">
        <div className="h-10 bg-gray-200 rounded w-48 mb-2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-8 animate-pulse space-y-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-gray-100">
               <div className="sm:w-[280px] h-[180px] bg-gray-200 rounded-xl flex-shrink-0" />
               <div className="flex-1 space-y-4 py-2">
                 <div className="h-6 bg-gray-200 rounded w-full" />
                 <div className="h-6 bg-gray-200 rounded w-5/6" />
                 <div className="h-4 bg-gray-200 rounded w-32 mt-4" />
               </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block lg:col-span-4 animate-pulse">
           <div className="h-8 bg-gray-200 rounded w-32 mb-6" />
           <div className="space-y-6">
             {[...Array(6)].map((_, i) => (
               <div key={i} className="flex gap-4 pb-4 border-b border-gray-100">
                 <div className="text-4xl text-gray-200 font-black">0{i + 1}</div>
                 <div className="space-y-2 flex-1 mt-1">
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
