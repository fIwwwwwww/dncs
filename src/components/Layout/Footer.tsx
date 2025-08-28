import { Link } from "react-router-dom";
import { Car, Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 bg-primary-foreground/10 rounded-lg">
                <Car className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Duncan's School Of Driving</h3>
                <p className="text-sm opacity-80">Licensed Driving School</p>
              </div>
            </div>
            <p className="text-sm opacity-90">
              Pennsylvania's trusted driving school since the 90's. 
              Safe, professional, and certified instruction.
            </p>
            <div className="flex space-x-3">
              <Facebook className="h-5 w-5 opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
              <Instagram className="h-5 w-5 opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
              <Twitter className="h-5 w-5 opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="opacity-80 hover:opacity-100 transition-opacity">Driving Lessons</Link></li>
              <li><Link to="/pricing" className="opacity-80 hover:opacity-100 transition-opacity">Pricing Plans</Link></li>
              <li><Link to="/about" className="opacity-80 hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link to="/contact" className="opacity-80 hover:opacity-100 transition-opacity">Contact</Link></li>
              <li><Link to="/portal" className="opacity-80 hover:opacity-100 transition-opacity">Student Portal</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="opacity-80">Test Preperation</li>
              <li className="opacity-80">Driving Lessons</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 opacity-80" />
                <span className="opacity-80">(215) 639-1990</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 opacity-80" />
                <span className="opacity-80">gaardevv@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 opacity-80" />
                <span className="opacity-80">Bucks County, Northeast Phildelphia & Surrounding Areas</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 opacity-80" />
                <div className="opacity-80">
                  <div>Mon-Fri: 8AM - 8PM</div>
                  <div>Sat-Sun: 9AM - 5PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
            <p>&copy; 2025 Duncan's School Of Driving. All rights reserved. Licensed by PennDOT.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
              <Link to="/terms" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;