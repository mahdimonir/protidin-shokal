import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper
export default async function BinodonPage() {
  return <CategoryPage params={Promise.resolve({ slug: "binodon" })} />;
}
