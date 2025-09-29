import { Star, MapPin, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DestinationCardProps {
  image: string;
  title: string;
  location: string;
  rating: number;
  price: string;
  description: string;
}

const DestinationCard = ({ image, title, location, rating, price, description }: DestinationCardProps) => {
  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-smooth cursor-pointer">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
        />
        <div className="absolute inset-0 bg-gradient-card" />
        
        {/* Heart Icon */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
        >
          <Heart className="h-4 w-4" />
        </Button>

        {/* Price Badge */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-sm font-semibold text-foreground">{price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-card-foreground mb-1 group-hover:text-primary transition-smooth">
              {title}
            </h3>
            <div className="flex items-center text-muted-foreground">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-sm">{location}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-sunset text-sunset" />
            <span className="text-sm font-medium text-card-foreground">{rating}</span>
          </div>
        </div>

        <p className="text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        <Button variant="default" className="w-full group-hover:bg-primary group-hover:scale-105 transition-bounce">
          Book Experience
        </Button>
      </div>
    </div>
  );
};

export default DestinationCard;