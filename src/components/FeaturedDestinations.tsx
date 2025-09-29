import DestinationCard from "./DestinationCard";
import santoriniImg from "@/assets/santorini.jpg";
import baliImg from "@/assets/bali.jpg";
import alpsImg from "@/assets/alps.jpg";

const FeaturedDestinations = () => {
  const destinations = [
    {
      image: santoriniImg,
      title: "Santorini Sunset",
      location: "Santorini, Greece",
      rating: 4.9,
      price: "From $299",
      description: "Experience breathtaking sunsets and iconic blue-domed churches in this Mediterranean paradise. Explore charming villages and world-class wineries."
    },
    {
      image: baliImg,
      title: "Tropical Paradise",
      location: "Bali, Indonesia",
      rating: 4.8,
      price: "From $189",
      description: "Discover pristine beaches, ancient temples, and vibrant culture in this tropical haven. Perfect for adventure seekers and relaxation enthusiasts."
    },
    {
      image: alpsImg,
      title: "Alpine Adventure",
      location: "Swiss Alps, Switzerland",
      rating: 4.9,
      price: "From $459",
      description: "Immerse yourself in majestic mountain landscapes, crystal-clear lakes, and charming alpine villages. Ideal for hiking and winter sports."
    }
  ];

  return (
    <section id="destinations" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Featured 
            <span className="bg-gradient-hero bg-clip-text text-transparent ml-3">
              Destinations
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Handpicked destinations that offer unforgettable experiences and breathtaking beauty. 
            From tropical paradises to mountain adventures, find your perfect escape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={index}
              image={destination.image}
              title={destination.title}
              location={destination.location}
              rating={destination.rating}
              price={destination.price}
              description={destination.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;