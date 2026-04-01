const fs = require('fs');
const path = require('path');

const categories = [
  { id: '1', name: 'রাজনীতি', slug: 'politics' },
  { id: '2', name: 'অর্থনীতি', slug: 'economy' },
  { id: '3', name: 'আন্তর্জাতিক', slug: 'international' },
  { id: '4', name: 'খেলা', slug: 'sports' },
  { id: '5', name: 'বিনোদন', slug: 'entertainment' },
  { id: '6', name: 'প্রযুক্তি', slug: 'technology' }
];

const authors = [
  { id: '1', name: 'নিজস্ব প্রতিবেদক' },
  { id: '2', name: 'অনলাইন ডেস্ক' },
  { id: '3', name: 'বিশেষ সংবাদদাতা' }
];

const images = [
  "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1504711331083-9c895941bf81?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1504462385559-c4e560fb3d27?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1444653300305-b040a3401569?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1426024123394-c3008979e9da?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800"
];

const headlineStarters = {
  '1': ['সরকারের নতুন', 'বিএনপির মহাসমাবেশ', 'তফসিল ঘোষণা', 'নির্বাচনের প্রস্তুতি', 'আওয়ামী লীগের বৈঠক', 'জাতীয় সংসদে', 'মন্ত্রণালয়ের সিদ্ধান্ত', 'সহিংসতার প্রতিবাদে'],
  '2': ['বাজরে দাম বেড়েছে', 'রিজার্ভে টান', 'নতুন বাজেট', 'শেয়ার বাজারে ধস', 'পোশাক রপ্তানি', 'ব্যাংকের সুদের হার', 'মূল্যস্ফীতি নিয়ন্ত্রণে', 'প্রবাসী আয় বেড়েছে'],
  '3': ['গাজায় হামলা অব্যাহত', 'রাশিয়া-ইউক্রেন যুদ্ধ', 'মার্কিন নির্বাচনের হাওয়া', 'জলবায়ু সম্মেলন', 'ভারতে নতুন আইন', 'জাতিসংঘের উদ্বেগ', 'মধ্যপ্রাচ্যে উত্তেজনা', 'চীনের নতুন প্রযুক্তি'],
  '4': ['বাংলাদেশ দলের হার', 'সাকিবের রেকর্ড', 'আইপিএল নিলাম', 'ফুটবল বিশ্বকাপ প্রস্তুতি', 'চ্যাম্পিয়ন্স ট্রফি', 'তাসকিনের পাঁচ উইকেট', 'বিপিএলের দামামা', 'লিওনেল মেসির নতুন রেকর্ড'],
  '5': ['সিংগেল রিলিজ', 'নতুন সিনেমার ঘোষণা', 'কানের উৎসবে বাংলাদেশ', 'শাকিবের নতুন লুক', 'ঈদের নাটক', 'ওটিটি প্ল্যাটফর্মে ধামাকা', 'পুরস্কার জিতলেন জয়া', 'মিউজিক ভিডিও ভাইরাল'],
  '6': ['কৃত্রিম বুদ্ধিমত্তা', 'নতুন আইফোন', 'স্পেসএক্স-এর রকেট', 'গুগলের বড় সিদ্ধান্ত', 'ইলেকট্রিক গাড়ি', 'ফেসবুকের নতুন ফিচার', 'বাংলাদেশে ফাইভ-জি', 'সাইবার নিরাপত্তা']
};

const headlineEndings = [
  'নিয়ে আলোচনা তুঙ্গে', 'নিয়ে নতুন বিতর্ক', 'নিয়ে সাধারণ মানুষের মতামত', 'সফলভাবে সম্পন্ন', 'নিয়ে বড় খবর', 'সবার নজরে', 'নিয়ে সংশয়', 'নিয়ে কঠোর অবস্থান'
];

const generateArticles = () => {
  const articles = [];
  let articleId = 1;

  categories.forEach(cat => {
    const starters = headlineStarters[cat.id] || ['বিশেষ প্রতিবেদন'];
    for (let i = 1; i <= 100; i++) {
        const starter = starters[i % starters.length];
        const ending = headlineEndings[i % headlineEndings.length];
        const title = `${starter} ${ending} (${i})`;
        
      const isBreaking = i === 1 && cat.id === '1';
      const isFeatured = i === 1;
      const date = new Date();
      date.setMinutes(date.getMinutes() - (i * 30 + (Math.random() * 1000)));

      articles.push({
        id: articleId.toString(),
        title: title,
        slug: `${cat.slug}-news-${i}-${articleId}`,
        summary: `প্রতীকী সংবাদ সারাংশ: ${title} নিয়ে বিস্তারিত প্রতিবেদন। ${cat.name} বিভাগের এই খবরটি বর্তমানে টক অফ দ্য টাউন। আমরা এই বিষয়ের মূল দিকগুলো এখানে তুলে ধরেছি।`,
        content: `<p>${title} বিষয়ের ওপর ভিত্তি করে এই প্রতিবেদনটি তৈরি করা হয়েছে। <b>বাংলাদেশ প্রতিদিনের</b> নিজস্ব অনুসন্ধানে বেরিয়ে এসেছে চমকপ্রদ তথ্য।</p><p>সূত্রের খবর অনুযায়ী, এই ঘটনার পেছনে রয়েছে অনেকগুলো কারণ। স্থানীয় প্রতিনিধিরা জানিয়েছেন যে সাধারণ মানুষের মধ্যে এটি ইতিবাচক সাড়া ফেলেছে।</p><p>${cat.name} বিভাগের আরও খবর পড়তে আমাদের সাথেই থাকুন।</p>`,
        coverImage: images[articleId % images.length],
        categoryId: cat.id,
        authorId: authors[articleId % authors.length].id,
        publishDate: date.toISOString(),
        isBreaking: isBreaking,
        isFeatured: isFeatured,
        views: Math.floor(Math.random() * 80000) + 500,
        tags: [cat.name, 'বাংলাদেশ', 'তাজা খবর']
      });
      articleId++;
    }
  });

  return articles;
};

const articlesData = generateArticles();
const fileContent = `import { Article } from "@/types";\n\nexport const articles: Article[] = ${JSON.stringify(articlesData, null, 2)};`;

fs.writeFileSync(path.join(__dirname, 'src', 'data', 'articles.ts'), fileContent);
console.log('Successfully generated 600+ unique articles!');
