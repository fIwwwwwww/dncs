import Layout from "@/components/Layout/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      // Using Formspree for form handling
      const response = await fetch("https://formspree.io/f/xovnaopy", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });
      
      if (response.ok) {
        toast.success("Message sent successfully! We'll contact you within 24 hours.");
        form.reset();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      toast.error("Failed to send message. Please call us directly at (215)639-1990");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-primary/5 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Contact Duncan's School Of Driving
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Ready to start your driving journey? Get in touch with us to schedule 
            your first lesson or ask any questions.
          </p>
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
            <MessageSquare className="h-4 w-4 mr-2" />
            We respond within 24 hours!
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Get In Touch</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Phone</div>
                      <div className="text-muted-foreground">(215)639-1990</div>
                      <div className="text-muted-foreground">(215)639-1990</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Email</div>
                      <div className="text-muted-foreground">gaardevv@gmail.com</div>
                      <div className="text-muted-foreground">gaardevv@gmail.com</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Service Areas</div>
                      <div className="text-muted-foreground">Bucks County</div>
                      <div className="text-muted-foreground">Some Of Northeast Phila - Contact For More Information</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Business Hours</div>
                      <div className="text-muted-foreground">Mon-Fri: 10AM - 7PM</div>
                      <div className="text-muted-foreground">Sat-Sun: CLOSED</div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
                <h3 className="text-lg font-semibold text-foreground mb-2">Response Guarantee</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  We respond to all inquiries within 24 hours Messages/Calls Sent On Weekends Will Be Responded To On Monday                </p>
                <div className="flex items-center space-x-2 text-sm text-accent font-medium">
                  <MessageSquare className="h-4 w-4" />
                  <span>Fast • Professional • Reliable</span>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Book Your Lesson or Ask Questions
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input 
                        id="firstName" 
                        name="firstName" 
                        required 
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input 
                        id="lastName" 
                        name="lastName" 
                        required 
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input 
                        id="email" 
                        name="email" 
                        type="email" 
                        required 
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input 
                        id="phone" 
                        name="phone" 
                        type="tel" 
                        required 
                        placeholder="(717) 555-1234"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="age">Age</Label>
                      <Select name="age">
                        <SelectTrigger>
                          <SelectValue placeholder="Select your age range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="16-18">16-18 years old</SelectItem>
                          <SelectItem value="19-25">19-25 years old</SelectItem>
                          <SelectItem value="26-35">26-35 years old</SelectItem>
                          <SelectItem value="36-50">36-50 years old</SelectItem>
                          <SelectItem value="50+">50+ years old</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service">Service Interested In *</Label>
                      <Select name="service" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="driving-program">Driving Lessons</SelectItem>
                          <SelectItem value="test-prep">Test Prep</SelectItem>
                          <SelectItem value="other">Other / General Inquiry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Preferred Location</Label>
                    <Select name="location">
                      <SelectTrigger>
                        <SelectValue placeholder="Select your area" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Lower Southampton">Lower Southampton Area</SelectItem>
                        <SelectItem value="Upper Southampton">Upper Southampton Area</SelectItem>
                        <SelectItem value="bensalem">Bensalem Area</SelectItem>
                        <SelectItem value="Newtown">Newtown Area</SelectItem>
                        <SelectItem value="Northhampton">Northampton Area</SelectItem>
                        <SelectItem value="Northeast Philadelphia">Northeast Phila</SelectItem>
                        <SelectItem value="Langhorne/Penndel/Hulmeville">Langhorne/Penndel/Hulmeville Area</SelectItem>
                        <SelectItem value="Middletown/Levittown">Middletown/Levittown Area</SelectItem>
                        <SelectItem value="warminster/Ivyland">Warminster/Ivyland Area</SelectItem>
                        <SelectItem value="other">Other Location</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      rows={4}
                      placeholder="Tell us about your driving experience, preferred schedule, or any questions you have..."
                    />
                  </div>

                  <div className="space-y-4">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full bg-gradient-to-r from-primary to-primary-glow" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending Message..." : "Send Message"}
                    </Button>
                    
                    <p className="text-sm text-muted-foreground text-center">
                      
                     IMPORTANT ! PLEASE READ ! - Pleas Visit And Sign Up For The Student Portal To See DMV Handbooks And Things You Will Need For Your Test/Lesson Thank you.

                      !!---!!
                      How It Works: After Leaving A Message The Office Manager Will Call The Number You Put In They Will Inform Everything You Need To Know
                      They Will Also Handle, Scheduling, Payment, Pick Up Locations, And Any Other Questions.
                      !!---!!                  
                      By submitting this form, you agree to be contacted by Duncan School Of Driving 
                      regarding your driving lesson inquiry.
                    </p>
                  </div>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder Section */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Service Areas</h2>
            <p className="text-lg text-muted-foreground">
              We provide driving instruction throughout Southeastern Pennsylvania
            </p>
          </div>
          
          <Card className="p-8 text-center">
            <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Map Coming Soon</h3>
            <p className="text-muted-foreground mb-4">
              We'll show you exactly where we provide services across Southeastern Pennsylvania.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="text-center p-3 bg-background rounded-lg">
                <div className="font-medium text-foreground">Upper Bucks</div>
                <div className="text-sm text-muted-foreground">Bucks Co</div>
              </div>
              <div className="text-center p-3 bg-background rounded-lg">
                <div className="font-medium text-foreground">Lower Bucks</div>
                <div className="text-sm text-muted-foreground">Bucks Co.</div>
              </div>
              <div className="text-center p-3 bg-background rounded-lg">
                <div className="font-medium text-foreground">Northeast Philadelphia</div>
                <div className="text-sm text-muted-foreground">Philadelphia Co.</div>
              </div>
              <div className="text-center p-3 bg-background rounded-lg">
                <div className="font-medium text-foreground">New Hope</div>
                <div className="text-sm text-muted-foreground">New Hope Co.</div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </Layout>
  );
};



export default Contact;