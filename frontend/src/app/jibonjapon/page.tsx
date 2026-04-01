import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper
export default async function JibonjaponPage() {
  return <CategoryPage params={Promise.resolve({ slug: "jibonjapon" })} />;
}
