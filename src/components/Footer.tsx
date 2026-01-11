import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const services = ["Asthma Care", "COPD Care", "Sleep Apnea", "Interventional Pulmonology", "Pneumonia Treatment", "TB Care"];
const conditions = ["Chronic Cough", "Breathlessness", "Wheezing", "Chest Pain", "Allergies", "Snoring"];
const quickLinks = ["Home", "About", "Services", "Testimonials", "Contact"];

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-display font-semibold mb-6">Dr. M. D. Majeed Pasha</h3>
            <p className="text-background/70 text-sm mb-4">Senior Consultant Pulmonologist<br/>MD - Pulmonary Medicine</p>
            <div className="space-y-3 text-sm">
              <a href="tel:+919591170784" className="flex items-center gap-2 text-background/80 hover:text-accent transition-colors">
                <Phone className="w-4 h-4" /> +91 95911 70784
              </a>
              <a href="mailto:dr.majeedpasha@fortis.com" className="flex items-center gap-2 text-background/80 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" /> dr.majeedpasha@fortis.com
              </a>
              <div className="flex items-start gap-2 text-background/80">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Fortis Hospital, Nagarbhavi, Bangalore - 560072</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-background/70 hover:text-accent transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service} className="text-background/70">{service}</li>
              ))}
            </ul>
          </div>

          {/* Conditions */}
          <div>
            <h4 className="font-semibold mb-4">Conditions Treated</h4>
            <ul className="space-y-2 text-sm">
              {conditions.map((condition) => (
                <li key={condition} className="text-background/70">{condition}</li>
              ))}
            </ul>
            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-foreground transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
          <p>© {new Date().getFullYear()} Dr. M. D. Majeed Pasha. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-accent transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;