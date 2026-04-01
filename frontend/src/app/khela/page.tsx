import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper
export default async function KhelaPage() {
  return <CategoryPage params={Promise.resolve({ slug: "khela" })} />;
}
