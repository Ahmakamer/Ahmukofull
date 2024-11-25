import { useQuery } from "@tanstack/react-query";
import CategoryGrid from "../components/categories/CategoryGrid";
import ListingCard from "../components/listings/ListingCard";

const HomePage = () => {
  const { data: listings } = useQuery({
    queryKey: ["listings"],
    queryFn: async () => {
      const res = await fetch("/api/listings");
      return res.json();
    },
  });

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">
          Find Great Deals in Ethiopia
        </h1>
        <p className="text-muted-foreground">
          Browse thousands of items or post your own listings
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Categories</h2>
        <CategoryGrid />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured Listings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings?.map((listing: any) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
