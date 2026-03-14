import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CalendarDays, Clock, User, Phone, CheckCircle2 } from "lucide-react";

const serviceOptions = [
  "Hair Cutting", "Hair Patch", "Hair Patch Fitting", "Hair Transformation",
  "Hair Treatment", "Facials", "Grooming Services", "Beauty Treatments",
];

const timeSlots = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM",
];

const BookingSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (name && phone) {
      setConfirmed(true);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  if (confirmed) {
    return (
      <section id="booking" className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-md mx-auto bg-card rounded-2xl p-10 shadow-gold">
            <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-6" />
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Booking Confirmed!</h3>
            <p className="font-body text-muted-foreground mb-2">{service} on {date} at {time}</p>
            <p className="font-body text-muted-foreground mb-6">We'll contact you at {phone} to confirm, {name}.</p>
            <a
              href={`https://wa.me/918240986648?text=Hi, I booked ${service} on ${date} at ${time}. Name: ${name}`}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-full font-body text-sm font-semibold hover:shadow-gold transition-all duration-300"
            >
              Confirm on WhatsApp
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 bg-background">
      <div ref={ref} className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className={`font-body text-sm tracking-[0.2em] uppercase text-primary mb-4 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            Appointments
          </p>
          <h2 className={`font-display text-3xl md:text-5xl font-bold text-foreground transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Book Your <span className="text-primary italic">Slot</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-body text-sm font-semibold transition-all duration-300 ${
                  step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-16 h-0.5 transition-all duration-300 ${step > s ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>

          <div className="bg-card rounded-2xl p-8 shadow-lg">
            {step === 1 && (
              <div className="animate-fade-in">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
                  <CalendarDays className="w-5 h-5 text-primary" /> Select Service
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {serviceOptions.map((s) => (
                    <button
                      key={s}
                      onClick={() => { setService(s); setStep(2); }}
                      className={`p-4 rounded-xl border-2 text-left font-body text-sm transition-all duration-300 hover:border-primary hover:shadow-gold ${
                        service === s ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-in">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" /> Pick Date & Time
                </h3>
                <div className="mb-6">
                  <label className="font-body text-sm text-muted-foreground mb-2 block">Date</label>
                  <input
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-3 border-2 border-border rounded-xl font-body text-sm focus:border-primary focus:outline-none transition-colors bg-background text-foreground"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-muted-foreground mb-2 block">Time Slot</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTime(t)}
                        className={`p-2.5 rounded-lg border text-center font-body text-xs transition-all duration-200 ${
                          time === t ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 mt-8">
                  <button onClick={() => setStep(1)} className="px-6 py-3 rounded-full border-2 border-border font-body text-sm hover:border-primary transition-colors">
                    Back
                  </button>
                  <button
                    onClick={() => date && time && setStep(3)}
                    disabled={!date || !time}
                    className="flex-1 px-6 py-3 rounded-full bg-primary text-primary-foreground font-body text-sm font-semibold disabled:opacity-40 hover:shadow-gold transition-all duration-300"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-in">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
                  <User className="w-5 h-5 text-primary" /> Your Details
                </h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="font-body text-sm text-muted-foreground mb-2 block">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full p-3 border-2 border-border rounded-xl font-body text-sm focus:border-primary focus:outline-none transition-colors bg-background text-foreground"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm text-muted-foreground mb-2 block">Phone Number</label>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full p-3 border-2 border-border rounded-xl font-body text-sm focus:border-primary focus:outline-none transition-colors bg-background text-foreground"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-champagne rounded-xl p-4 mb-6">
                  <p className="font-body text-xs text-muted-foreground">Booking Summary</p>
                  <p className="font-body text-sm font-medium text-foreground">{service}</p>
                  <p className="font-body text-sm text-foreground">{date} at {time}</p>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="px-6 py-3 rounded-full border-2 border-border font-body text-sm hover:border-primary transition-colors">
                    Back
                  </button>
                  <button
                    onClick={handleConfirm}
                    disabled={!name || !phone}
                    className="flex-1 px-6 py-3 rounded-full bg-primary text-primary-foreground font-body text-sm font-semibold disabled:opacity-40 hover:shadow-gold transition-all duration-300"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
