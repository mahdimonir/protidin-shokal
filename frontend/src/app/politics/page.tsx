import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper
export default async function PoliticsPage() {
  return <CategoryPage params={Promise.resolve({ slug: "rajniti" })} />;
}
