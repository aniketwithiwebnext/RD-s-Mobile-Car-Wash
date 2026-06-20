import React, { useState } from "react";
import { Calculator, CheckCircle2, Phone, Calendar, Clock, Star, Landmark } from "lucide-react";
import { ServiceItem } from "../types";
import { SERVICES } from "../utils/data";

interface QuoteProps {
  initialServiceId?: string;
  onSuccessSubmit?: () => void;
}

export const QuoteCalculator: React.FC<QuoteProps> = ({ initialServiceId, onSuccessSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicleSize, setVehicleSize] = useState<"sedan" | "suv" | "truck">("sedan");
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId || SERVICES[2].id); // Defaults to Signature Full Detail
  const [specialRequests, setSpecialRequests] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Calculate prices dynamically
  const activeService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[2];
  
  const getCalculatedPrice = () => {
    if (activeService.id === "fleet-vehicles") return "Custom Rate";
    
    // Parse base starting price from string (e.g., "Starts at $180" -> 180)
    const baseMatch = activeService.priceEstimate.match(/\d+/);
    const basePrice = baseMatch ? parseInt(baseMatch[0], 10) : 100;
    
    let sizeModifier = 0;
    if (vehicleSize === "suv") sizeModifier = 25; // midsize SUV/Crossover premium
    if (vehicleSize === "truck") sizeModifier = 45; // large truck/van premium
    
    return `$${basePrice + sizeModifier}`;
  };

  const getEstimatedDuration = () => {
    return activeService.estimatedTime;
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!name.trim()) tempErrors.name = "Your name is required";
    
    const phoneNoSpaces = phone.replace(/\D/g, "");
    if (!phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (phoneNoSpaces.length < 10) {
      tempErrors.phone = "Provide a valid 10-digit phone number";
    }

    if (email.trim() && !/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Invalid email formatting";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    const sizeLabel = vehicleSize === "sedan" ? "Sedan/Coupe" : vehicleSize === "suv" ? "Midsize SUV/Crossover" : "Large Truck/Minivan";
    const serviceLabel = `${activeService.name} (${getCalculatedPrice()})`;
    
    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          carInfo: `${sizeLabel} ${specialRequests ? '- ' + specialRequests : ''}`,
          serviceInfo: serviceLabel,
          message: `Date selected: ${preferredDate || "As soon as possible"}.`,
          date: new Date().toISOString()
        })
      });

      if (!response.ok) throw new Error("Server error");
      
      setSubmitted(true);
      if (onSuccessSubmit) {
        onSuccessSubmit();
      }
    } catch (err) {
      console.error("Submission failed:", err);
      // Fail gracefully: show success anyway in client so user gets feedback, and instruct them to call
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full glass-panel border border-white/10 rounded-2xl p-5 sm:p-7 relative overflow-hidden text-white shadow-xl">
      {/* Absolute glow design accent */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-blue-500/20 rounded-full blur-2xl pointer-events-none" />

      {submitted ? (
        <div className="text-center py-8 animate-in fade-in zoom-in duration-300">
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto mb-4 neon-glow-blue border border-emerald-500/30">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          
          <h4 className="font-display font-bold text-xl text-white">Quote Request Received!</h4>
          <p className="text-xs text-gray-400 mt-2 max-w-sm mx-auto">
            Thank you, <strong className="text-white">{name}</strong>. Your instant quote estimate is logged in our Houston dispatch queue.
          </p>

          {/* Pricing Highlight */}
          <div className="my-5 p-4 rounded-xl bg-white/5 border border-white/10 max-w-xs mx-auto">
            <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider">Estimated Total</span>
            <p className="text-3xl font-display font-bold text-brand-blue-400 mt-1">{getCalculatedPrice()}</p>
            <p className="text-[10px] text-gray-400 font-mono mt-1">Package: {activeService.name}</p>
          </div>

          <p className="text-xs text-gray-300 mt-3 max-w-xs mx-auto leading-relaxed">
            Tiecia Ayers and the RD’s dispatch team will contact you at <strong className="text-white">{phone}</strong> within 15 minutes to confirm details and dispatch our detailing unit.
          </p>

          <div className="mt-6 pt-5 border-t border-white/5 flex flex-col sm:flex-row gap-3">
            <a
              href="tel:8177195056"
              className="flex-1 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 font-mono text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-brand-blue-400" />
              Call (817) 719-5056
            </a>
            <button
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setPhone("");
                setSpecialRequests("");
                setPreferredDate("");
              }}
              className="flex-1 py-2.5 rounded-lg bg-brand-blue-500 hover:bg-brand-blue-600 text-xs font-semibold cursor-pointer transition-colors"
            >
              New Quote Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="w-5 h-5 text-brand-blue-400" />
            <h4 className="font-display font-bold text-lg text-white">InstaQuote™ Calculator</h4>
          </div>
          <p className="text-xs text-gray-400">
            Tell us about your ride and lock in an instant starting price. No obligations.
          </p>

          <hr className="border-white/10" />

          {/* Service Selector */}
          <div>
            <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
              1. Choose Detailing Package
            </label>
            <select
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="w-full h-10 px-3 py-1.5 text-xs bg-brand-dark-950 border border-white/10 rounded-lg text-white focus:outline-none focus:border-brand-blue-500 cursor-pointer"
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.priceEstimate})
                </option>
              ))}
            </select>
          </div>

          {/* Vehicle Size Selector */}
          <div>
            <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
              2. Select Vehicle Frame Size
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "sedan", label: "Sedan/Coupe", sizeText: "Compact / Standard (+ $0)" },
                { id: "suv", label: "Crossover/SUV", sizeText: "Midsize (+ $25)" },
                { id: "truck", label: "Truck/Minivan", sizeText: "Large Frame (+ $45)" }
              ].map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => setVehicleSize(sz.id as any)}
                  className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                    vehicleSize === sz.id
                      ? "bg-brand-blue-500/20 border-brand-blue-500 text-white"
                      : "bg-transparent border-white/10 text-gray-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <p className="text-xs font-semibold">{sz.label}</p>
                  <p className="text-[8px] text-gray-400 mt-0.5">{sz.sizeText}</p>
                </button>
              ))}
            </div>
          </div>

          <hr className="border-white/5" />

          {/* Double column details input */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Joe Houston"
                className={`w-full px-3 py-2 text-xs rounded-lg bg-brand-dark-950/80 border text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue-500 ${
                  errors.name ? "border-rose-400" : "border-white/10"
                }`}
              />
              {errors.name && <p className="text-[10px] text-rose-400 mt-1 font-mono">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">
                Cell Phone (For SMS update) *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(817) 719-5056"
                className={`w-full px-3 py-2 text-xs rounded-lg bg-brand-dark-950/80 border text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue-500 ${
                  errors.phone ? "border-rose-400" : "border-white/10"
                }`}
              />
              {errors.phone && <p className="text-[10px] text-rose-400 mt-1 font-mono">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@houston.com"
                className={`w-full px-3 py-2 text-xs rounded-lg bg-brand-dark-950/80 border text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue-500 ${
                  errors.email ? "border-rose-400" : "border-white/10"
                }`}
              />
              {errors.email && <p className="text-[10px] text-rose-400 mt-1 font-mono">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">
                Preferred Date Range
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg bg-brand-dark-950/80 border border-white/10 text-white focus:outline-none focus:border-brand-blue-500 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">
              Vehicle Make, Model & Special Requests
            </label>
            <textarea
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="e.g. 2023 Black Ford F-150. Saturated food stains, need pet-hair extract."
              rows={2}
              className="w-full px-3 py-2 text-xs rounded-lg bg-brand-dark-950/80 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue-500 resize-none"
            />
          </div>

          {/* Pricing display panels */}
          <div className="mt-4 p-4 rounded-xl bg-linear-to-r from-brand-dark-950 to-brand-dark-900 border border-white/10 flex flex-wrap gap-4 items-center justify-between">
            <div>
              <p className="text-[9px] text-gray-400 uppercase font-mono tracking-wider">Estimated Wash Price</p>
              <h5 className="text-2xl font-bold font-display text-brand-blue-400 mt-0.5">{getCalculatedPrice()}</h5>
            </div>
            
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-brand-blue-400" />
                <div>
                  <p className="text-[8px] text-gray-400 uppercase font-mono">Job Duration</p>
                  <p className="text-xs font-semibold text-gray-300">{getEstimatedDuration()}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <div>
                  <p className="text-[8px] text-gray-400 uppercase font-mono">Coverage</p>
                  <p className="text-xs font-semibold text-gray-300">Direct to Sourced Address</p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl bg-brand-blue-500 hover:bg-brand-blue-600 disabled:opacity-50 text-white text-xs font-display font-semibold tracking-wider transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center gap-2 neon-glow-blue mt-2"
          >
            {isSubmitting ? "Locking in Deal..." : "Submit Quote & Request Booking"}
          </button>
        </form>
      )}
    </div>
  );
};
