const bengaliNumerals: Record<string, string> = {
  '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
  '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯'
};

/**
 * Converts English numerals to Bengali numerals.
 */
export function toBengaliNumerals(number: number | string): string {
  return String(number).replace(/[0-9]/g, (digit) => bengaliNumerals[digit] || digit);
}

/**
 * Formats a number with Bengali numerals and Indian number system commas (e.g., ১২,০০,০০০).
 */
export function toBengaliComma(number: number | string): string {
  const numStr = String(number);
  const parts = numStr.split('.');
  const integerPart = parts[0];
  const decimalPart = parts[1] ? `.${parts[1]}` : '';
  
  let lastThree = integerPart.substring(integerPart.length - 3);
  const otherNumbers = integerPart.substring(0, integerPart.length - 3);
  
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  
  const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
  
  return toBengaliNumerals(formatted + decimalPart);
}

/**
 * Converts a Date object to a Bengali date string (e.g., ১০ মার্চ, ২০২৬).
 */
export function toBengaliDate(date: Date | string): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  
  const months = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];
  
  const day = toBengaliNumerals(d.getDate());
  const month = months[d.getMonth()];
  const year = toBengaliNumerals(d.getFullYear());
  
  return `${day} ${month}, ${year}`;
}

/**
 * Returns a human-readable relative time in Bengali (e.g., ৩ ঘণ্টা আগে).
 */
export function toRelativeTimeBn(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  if (isNaN(past.getTime())) return '';
  
  const diffMs = now.getTime() - past.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'এইমাত্র';
  if (diffMin < 60) return `${toBengaliNumerals(diffMin)} মিনিট আগে`;
  if (diffHour < 24) return `${toBengaliNumerals(diffHour)} ঘণ্টা আগে`;
  if (diffDay === 1) return 'গতকাল';
  if (diffDay < 7) return `${toBengaliNumerals(diffDay)} দিন আগে`;
  
  return toBengaliDate(past);
}

/**
 * Calculates and formats reading time in Bengali.
 */
export function toReadingTimeBn(wordCount: number | string | undefined): string {
  if (!wordCount) return '২ মিনিট পড়া'; // Default fallback
  const count = typeof wordCount === 'string' ? parseInt(wordCount, 10) : wordCount;
  const wpm = 200; // Average reading speed
  const minutes = Math.max(1, Math.ceil(count / wpm));
  return `${toBengaliNumerals(minutes)} মিনিট পড়া`;
}
