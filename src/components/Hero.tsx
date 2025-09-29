import { ArrowRight, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/hero-travel.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Discover Your Next
            <span className="block bg-gradient-hero bg-clip-text text-transparent">
              Adventure
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Explore breathtaking destinations, create unforgettable memories, and embark on journeys that will transform your perspective on the world.
          </p>

          {/* Search Bar */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-travel max-w-4xl mx-auto mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center space-x-3 p-3 bg-secondary rounded-lg">
                <MapPin className="h-5 w-5 text-primary" />
                <Input
                  placeholder="Where to?"
                  className="border-0 bg-transparent p-0 text-foreground placeholder:text-muted-foreground focus-visible:ring-0"
                />
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-secondary rounded-lg">
                <Calendar className="h-5 w-5 text-primary" />
                <Input
                  type="date"
                  className="border-0 bg-transparent p-0 text-foreground focus-visible:ring-0"
                />
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-secondary rounded-lg">
                <Calendar className="h-5 w-5 text-primary" />
                <Input
                  type="date"
                  className="border-0 bg-transparent p-0 text-foreground focus-visible:ring-0"
                />
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-secondary rounded-lg">
                <Users className="h-5 w-5 text-primary" />
                <Input
                  placeholder="2 guests"
                  className="border-0 bg-transparent p-0 text-foreground placeholder:text-muted-foreground focus-visible:ring-0"
                />
              </div>
            </div>
            
            <Button variant="hero" size="lg" className="w-full md:w-auto px-12">
              Search Adventures
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="px-8">
              Explore Destinations
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="px-8 bg-white/10 text-white border-white/30 hover:bg-white/20">
              Watch Stories
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;