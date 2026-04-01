"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Cookie, ShieldCheck, Settings2 } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleConsent = (type: "all" | "necessary" | "custom") => {
    localStorage.setItem("cookie_consent", type);
    setIsVisible(false);
    setShowPreferences(false);
  };

  if (!isVisible) return null;

  return (
    <>
      <div className={`fixed bottom-0 left-0 w-full z-[120] bg-[#0a2540] text-white py-3 transition-transform duration-500 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] ${showPreferences ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
        <div className="news-container flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left Side: Icon & Text */}
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left flex-1 text-xs md:text-sm text-gray-300">
            <Cookie size={16} className="text-gray-400 hidden md:block" />
            <p>
              By continuing to use this site, you agree to our use of cookies and our <Link href="/privacy" className="text-white hover:text-primary underline underline-offset-4 transition-colors font-bold">Privacy Policy</Link>.
            </p>
          </div>

          {/* Right Side: Actions */}
          <div className="flex items-center justify-center gap-3 md:gap-4 flex-shrink-0 w-full md:w-auto mt-2 md:mt-0">
            <button 
              onClick={() => setShowPreferences(true)}
              className="px-2 py-1 text-xs text-gray-400 hover:text-white underline underline-offset-4 transition-colors"
            >
              Modify Preferences
            </button>
            <button 
              onClick={() => handleConsent("necessary")}
              className="px-5 py-1.5 text-xs font-bold text-gray-300 hover:text-white border border-gray-600 hover:border-gray-400 rounded transition-colors"
            >
              Reject
            </button>
            <button 
              onClick={() => handleConsent("all")}
              className="px-8 py-1.5 text-xs font-bold bg-primary text-white hover:bg-red-700 rounded shadow-md transition-colors"
            >
              Agree
            </button>
          </div>
        </div>
      </div>

      {/* Preferences Modal */}
      {showPreferences && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200 text-black">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Settings2 className="w-6 h-6 text-[#0a2540]" />
                <h2 className="font-bold text-lg text-gray-900">Cookie Preferences</h2>
              </div>
              <button onClick={() => setShowPreferences(false)} className="text-gray-400 hover:text-gray-900 p-1.5 rounded-full hover:bg-gray-50 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
              {/* Option 1 */}
              <div className="flex items-start justify-between gap-4 p-4 rounded-lg border border-[#0a2540]/20 bg-[#0a2540]/5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#0a2540]" />
                    <h4 className="font-bold text-gray-900 text-sm">Strictly Necessary</h4>
                  </div>
                  <p className="text-xs text-gray-500">These cookies are essential for the website to function properly and cannot be switched off.</p>
                </div>
                <div className="relative inline-flex items-center cursor-not-allowed">
                  <input type="checkbox" className="sr-only peer" checked disabled />
                  <div className="w-10 h-5 bg-[#0a2540] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                </div>
              </div>

              {/* Option 2 */}
              <div className="flex items-start justify-between gap-4 p-4 rounded-lg border border-gray-100 bg-white">
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-900 text-sm">Performance & Analytics</h4>
                  <p className="text-xs text-gray-500">Help us understand how visitors interact with the website by collecting and reporting information anonymously.</p>
                </div>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0a2540]"></div>
                </div>
              </div>

              {/* Option 3 */}
              <div className="flex items-start justify-between gap-4 p-4 rounded-lg border border-gray-100 bg-white">
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-900 text-sm">Targeting & Advertisement</h4>
                  <p className="text-xs text-gray-500">Used to track visitors across websites to display relevant and engaging advertisements.</p>
                </div>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0a2540]"></div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-gray-100 flex items-center justify-end gap-3 bg-gray-50">
              <button 
                onClick={() => setShowPreferences(false)}
                className="px-5 py-2 text-sm font-bold text-gray-600 bg-white hover:bg-gray-100 border border-gray-200 rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleConsent("custom")}
                className="px-5 py-2 text-sm font-bold text-white bg-[#0a2540] hover:bg-black rounded transition-colors"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
