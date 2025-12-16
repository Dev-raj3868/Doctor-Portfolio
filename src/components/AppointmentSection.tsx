import { MapPin, Phone, Clock } from "lucide-react";

const clinics = [
  {
    name: "City Care Hospital",
    location: "Koramangala",
    timing: "Mon - Sat: 10:00 AM - 2:00 PM",
    phone: "+91 98765 43210",
    color: "primary",
  },
  {
    name: "Wellness Specialty Clinics",
    location: "Indiranagar",
    timing: "Mon - Fri: 5:00 PM - 8:00 PM",
    phone: "+91 98765 43211",
    color: "accent",
  },
];

const AppointmentSection = () => {
  return (
    <section id="appointments" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Book Appointments</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Schedule your consultation at our conveniently located clinics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {clinics.map((clinic, index) => (
            <div key={index} className="clinic-card group">
              {/* Clinic Header */}
              <div className={`p-6 ${index === 0 ? 'bg-primary' : 'bg-accent'}`}>
                <h3 className={`text-2xl font-display font-bold ${index === 0 ? 'text-primary-foreground' : 'text-accent-foreground'}`}>
                  {clinic.name}
                </h3>
                <p className={`${index === 0 ? 'text-primary-foreground/80' : 'text-accent-foreground/80'} font-medium`}>
                  {clinic.location}
                </p>
              </div>

              {/* Clinic Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{clinic.timing}</span>
                </div>
                
                <div className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>{clinic.phone}</span>
                </div>
                
                <div className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Bangalore, Karnataka</span>
                </div>

                <button className={`w-full mt-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  index === 0 
                    ? 'bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30' 
                    : 'bg-accent text-accent-foreground hover:shadow-lg hover:shadow-accent/30'
                } transform hover:-translate-y-0.5`}>
                  Book an Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
