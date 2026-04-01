import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper for Bangladesh Category
export default async function BangladeshPage() {
  // Use category/[slug] layout logic directly but pass hardcoded slug params
  return <CategoryPage params={Promise.resolve({ slug: "bangladesh" })} />;
}
