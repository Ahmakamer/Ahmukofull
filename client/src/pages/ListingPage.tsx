import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Calendar, Eye, Phone } from "lucide-react";
import PremiumUpgrade from "../components/premium/PremiumUpgrade";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const ListingPage = () => {
  const { id } = useParams();

  const { data: listing, isLoading } = useQuery({
    queryKey: ["listing", id],
    queryFn: async () => {
      const res = await fetch(`/api/listings/${id}`);
      return res.json();
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!listing) {
    return <div>Listing not found</div>;
  }

  // Default to first stock photo if no images
  const defaultImage = "https://images.unsplash.com/photo-1495522097160-b7d527cc67f8";
  const images = listing.images?.length > 0 ? listing.images : [defaultImage];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{listing.title}</h1>
          <div className="flex items-center gap-2 text-muted-foreground mt-2">
            <Calendar className="w-4 h-4" />
            {new Date(listing.createdAt).toLocaleDateString()}
            <Eye className="w-4 h-4 ml-4" />
            {listing.views} views
          </div>
        </div>
        <div className="text-2xl font-bold">{listing.price.toLocaleString()} Birr</div>
      </div>

      <Card className="overflow-hidden">
        <Carousel className="w-full">
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="aspect-video relative">
                  <img
                    src={image}
                    alt={`Listing image ${index + 1}`}
                    className="object-cover w-full h-full"
                  />
                  {listing.isPremium && (
                    <Badge className="absolute top-4 right-4" variant="secondary">
                      Premium
                    </Badge>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Card>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Description</h2>
            <p className="text-muted-foreground whitespace-pre-line">
              {listing.description}
            </p>
          </Card>

          {!listing.isPremium && (
            <Card className="p-6 bg-primary/5">
              <h2 className="text-xl font-semibold mb-4">Upgrade to Premium</h2>
              <p className="text-muted-foreground mb-4">
                Get more visibility for your listing with a premium upgrade
              </p>
              <PremiumUpgrade listingId={listing.id} />
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <User className="w-8 h-8" />
              <div>
                <div className="font-semibold">{listing.user?.username}</div>
                <div className="text-sm text-muted-foreground">Seller</div>
              </div>
            </div>
            <Button className="w-full" asChild>
              <Link href={`tel:${listing.user?.mobile}`}>
                <Phone className="mr-2 h-4 w-4" />
                Contact Seller
              </Link>
            </Button>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-2">Category</h3>
            <Link href={`/category/${listing.category?.slug}`}>
              <Badge variant="outline" className="cursor-pointer">
                {listing.category?.name}
              </Badge>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ListingPage;
