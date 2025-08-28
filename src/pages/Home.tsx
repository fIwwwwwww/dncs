import Layout from "@/components/Layout/Layout";
import Hero from "@/components/Home/Hero";
import TestimonialsList from "@/components/Home/TestimonialsList";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Car, 
  Shield, 
  Clock, 
  Award, 
  Users, 
  MapPin, 
  Star,
  CheckCircle,
  BookOpen,
  GraduationCap
} from "lucide-react";

const Home = () => {
  const services = [
    {
      icon: <Car className="h-8 w-8" />,
      title: "Behind The Wheel Training",
      description: "Behind The Wheel Training For Students Getting Ready To Take Their Test 95% Of ALL of our Students Pass First TRY!",
      features: ["Main Road Driving", "Highway Driving", "Certified instructors", "Flexible scheduling"]
    },
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "Test Preperation",
      description: "Nervous For Your Test? Book A Test Preperation For Full Confidence. Instructors Will Teach You Everything You Need To Know Before Your Road Test!",
      features: ["Mock tests", "Common route practice", "Confidence building", "Everything You Will Need!"]
    },

  ];

  const testimonials = [
    {
      name: "Mike Ortman",
      location: "Bucks County, PA",
      rating: 5,
      text: "My daughter had an excellent experience with Duncan School of Driving. They always arrived on time/early for her scheduled lesson. Mr. Bruce Duncan helped to build her confidence so she felt ready to take the exam. On the day of the exam, Mr. Duncan took her for several practice runs so when she took the test, she passed with flying colors!",
      course: "Driver Program"
    },
    {
      name: "Joshua Fox",
      location: "Bucks County, PA",
      rating: 5,
      text: "I learned so much at Duncan’s Driving School. From day 1 they caused me to lose all stress of driving, and I was driving efficiently on the main road. The teachers/instructors are so kind and helpful at learning to become a great and better driver. Due to the careful and great guidance from the instructors I was able to pass my drivers test with no flaws, and now I feel confident enough to drive anywhere on my own.",
      course: "Driver Program"
    },
    {
      name: "Kevin Walker",
      location: "Bucks County, PA", 
      rating: 5,
      text: "Duncan Driving School has taught me well on safe driving skills, test prep and made learning to drive very simple! The instructors were always on time for my lessons and gave me good driving experience. They were also very calm under stressful situations, didn't make me feel bad about my mistakes. If you're looking to learn how to be a safe driver in a well and relaxed environment, I think Duncans Driving school is a good choice!",
      course: "Driver Program"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Duncan's Driving Programs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From teens to adults, we offer comprehensive driving education programs 
              designed to build safe, confident drivers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <div className="text-primary mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button size="lg" asChild>
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                Why Choose Duncan's?
              </h2>
              <p className="text-lg text-muted-foreground">
                With over 3 decades of experience, we're some of Pennsylvania's most trusted 
                driving schools, committed to safety, professionalism, and student success.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">PennDOT Licensed & Certified</h3>
                    <p className="text-muted-foreground">Fully licensed by the Pennsylvania Department of Transportation</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Experienced Instructors</h3>
                    <p className="text-muted-foreground">Professional, patient, and certified driving instructors</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Flexible Scheduling</h3>
                    <p className="text-muted-foreground">6 days a week availability to fit your schedule</p>
                  </div>
                </div>
              </div>
              
              <Button size="lg" variant="outline" asChild>
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground">Pass Rate</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">5,000+</div>
                <div className="text-muted-foreground">Students Taught (And Counting!)</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">30+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">4.6★</div>
                <div className="text-muted-foreground">Average Rating</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              What Our Students Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Real Reviews From Real Students!
            </p>
          </div>

          <TestimonialsList />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Start Your Driving Journey?
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Join thousands of successful students who learned to drive safely with PA DriveSafe. 
            Book your first lesson today and take the first step toward independence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Book Your First Lesson</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link to="/pricing">View Pricing Plans</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;