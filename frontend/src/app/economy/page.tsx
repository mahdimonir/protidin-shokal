import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper
export default async function EconomyPage() {
  return <CategoryPage params={Promise.resolve({ slug: "banijya" })} />;
}
