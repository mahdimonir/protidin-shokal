import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper
export default async function WorldPage() {
  return <CategoryPage params={Promise.resolve({ slug: "bishwo" })} />;
}
