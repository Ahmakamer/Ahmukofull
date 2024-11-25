import { Card } from "@/components/ui/card";
import { Link } from "wouter";

const categories = [
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1483181957632-8bda974cbc91",
    slug: "fashion",
  },
  {
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0",
    slug: "electronics",
  },
  {
    name: "Vehicles",
    image: "https://images.unsplash.com/photo-1516274626895-055a99214f08",
    slug: "vehicles",
  },
  {
    name: "Home & Garden",
    image: "https://images.unsplash.com/photo-1521566652839-697aa473761a",
    slug: "home-garden",
  },
  {
    name: "Real Estate",
    image: "https://images.unsplash.com/photo-1481437156560-3205f6a55735",
    slug: "real-estate",
  },
  {
    name: "Services",
    image: "https://images.unsplash.com/photo-1487744480471-9ca1bca6fb7d",
    slug: "services",
  },
];

const CategoryGrid = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((category) => (
        <Link key={category.slug} href={`/category/${category.slug}`}>
          <Card className="group cursor-pointer overflow-hidden">
            <div className="aspect-square relative">
              <img
                src={category.image}
                alt={category.name}
                className="object-cover w-full h-full transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                <h3 className="text-white font-medium">{category.name}</h3>
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default CategoryGrid;
