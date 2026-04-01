import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper
export default async function ChakriPage() {
  return <CategoryPage params={Promise.resolve({ slug: "chakri" })} />;
}
