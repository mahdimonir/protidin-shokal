import CategoryPage from "../category/[slug]/page";

// Server Component Wrapper
export default async function EntertainmentPage() {
  return <CategoryPage params={Promise.resolve({ slug: "binodon" })} />;
}
