import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import { Link } from "wouter";

interface ListingCardProps {
  listing: {
    id: number;
    title: string;
    price: number;
    images: string[];
    isPremium: boolean;
    views: number;
  };
}

const ListingCard = ({ listing }: ListingCardProps) => {
  return (
    <Link href={`/listings/${listing.id}`}>
      <Card className="cursor-pointer group">
        <CardContent className="p-0">
          <div className="aspect-square relative">
            <img
              src={listing.images[0] || "https://images.unsplash.com/photo-1495522097160-b7d527cc67f8"}
              alt={listing.title}
              className="object-cover w-full h-full"
            />
            {listing.isPremium && (
              <Badge className="absolute top-2 right-2" variant="secondary">
                Premium
              </Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2 p-4">
          <h3 className="font-semibold group-hover:text-primary transition-colors">
            {listing.title}
          </h3>
          <div className="flex justify-between items-center w-full">
            <p className="text-lg font-bold">
              {listing.price.toLocaleString()} Birr
            </p>
            <div className="flex items-center text-muted-foreground text-sm">
              <Eye className="w-4 h-4 mr-1" />
              {listing.views}
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ListingCard;
