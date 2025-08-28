import Layout from "@/components/Layout/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { CheckCircle, Star, Clock, Car, Users, GraduationCap } from "lucide-react";

const Pricing = () => {
  const packages = [
    {
      name: "Driver Package",
      description: "Complete driver's education program for all ages",
      price: 180,
      originalPrice: 200,
      popular: true,
      icon: <GraduationCap className="h-8 w-8" />,
      features: [
        "6 hours behind-the-wheel training",
        "PA State-approved curriculum", 
        "Certificate of completion",
        "Flexible scheduling",
        "Road test preparation",
        "Free practice materials"
      ],
      highlight: "Most Popular",
      savings: "Save $20"
    },
    {
      name: "Test Preperation",
      description: "Get Yourself Or Your Child Fully Ready For The Test And Road!",
      price: 200,
      originalPrice: null,
      popular: false,
      icon: <Users className="h-8 w-8" />,
      features: [
        "8 hours behind-the-wheel training",
        "One-on-one instruction",
        "Dual-control vehicles",
        "Flexible scheduling",
        "Road test preparation",
        "Adult-focused curriculum",
        "Progress tracking"
      ],
      highlight: null,
      savings: null
    }
  ];

  const additionalServices = [
    { service: "Individual Lesson (2 hours)", price: 120 },
    { service: "Refresher Course (4 hours)", price: 220 },
    { service: "Highway Driving Course", price: 180 },
    { service: "Parallel Parking Intensive", price: 95 },
    { service: "Night Driving Course", price: 160 }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-primary/5 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Transparent Pricing
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Professional driving instruction at affordable rates. No hidden fees, 
            just quality education you can trust.
          </p>
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
            <Star className="h-4 w-4 mr-2" />
            PennDOT Licensed • Fully Insured • 95% Pass Rate
          </div>
        </div>
      </section>

      {/* Main Packages */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card key={index} className={`relative p-8 hover:shadow-xl transition-all duration-300 ${
                pkg.popular ? 'border-2 border-primary shadow-lg' : 'border border-border'
              }`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground px-4 py-1">
                      {pkg.highlight}
                    </Badge>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">{pkg.icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{pkg.name}</h3>
                  <p className="text-muted-foreground mb-4">{pkg.description}</p>
                  
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    {pkg.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        ${pkg.originalPrice}
                      </span>
                    )}
                    <span className="text-4xl font-bold text-primary">${pkg.price}</span>
                  </div>
                  
                  {pkg.savings && (
                    <div className="text-sm font-medium text-accent">{pkg.savings}</div>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${
                    pkg.popular 
                      ? 'bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg' 
                      : ''
                  }`} 
                  asChild
                >
                  <Link to="/contact">Book This Package</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Additional Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Specialized training courses and individual lessons
            </p>
          </div>

          <Card className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {additionalServices.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-4 bg-background rounded-lg border">
                  <span className="font-medium text-foreground">{item.service}</span>
                  <span className="text-xl font-bold text-primary">${item.price}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Payment & Guarantee Info */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Money-Back Guarantee</h3>
              <p className="text-muted-foreground">Not satisfied with your first lesson? Get a full refund, no questions asked.</p>
            </Card>
            
            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Flexible Payment</h3>
              <p className="text-muted-foreground">Pay in installments or upfront. We accept cash, check, and all major credit cards.</p>
            </Card>
            
            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Star className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Free Retakes</h3>
              <p className="text-muted-foreground">If you don't pass your road test, we provide additional training at no extra cost.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Contact us today for a free consultation and to schedule your first lesson. 
            We'll help you choose the right package for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Schedule Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;