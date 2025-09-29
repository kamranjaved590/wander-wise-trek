import { Shield, Clock, Award, Headphones } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your safety is our priority. All our tours and accommodations are vetted and meet the highest safety standards."
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support to assist you before, during, and after your journey. We're always here to help."
    },
    {
      icon: Award,
      title: "Best Price Guarantee",
      description: "Find a lower price elsewhere? We'll match it and give you an additional 5% off. Travel with confidence."
    },
    {
      icon: Headphones,
      title: "Expert Guides",
      description: "Our local guides are passionate experts who'll show you hidden gems and share authentic cultural experiences."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Why Choose
            <span className="bg-gradient-sunset bg-clip-text text-transparent ml-3">
              Wanderly
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're committed to making your travel dreams come true with unparalleled service, 
            competitive prices, and unforgettable experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-bounce"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-2xl mb-6 group-hover:shadow-hover transition-smooth">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-smooth">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;