import { ServiceItem, Testimonial, GalleryItem, FAQItem } from "../types";

export const SERVICES: ServiceItem[] = [
  {
    id: "exterior-wash",
    name: "Exterior Ceramic Wash",
    description: "A precision hand wash incorporating premium ceramic-infused shampoo for deep shine, paint hydration, and high hydrophobic properties.",
    benefits: [
      "Scratch-free hand washing & drying with plush microfiber towels",
      "Removal of bugs, tar, grime, and environmental contaminants",
      "Ceramic-bonding sealant spray layer for long-lasting water beading",
      "Dressing of tires and high-gloss plastic trim elements"
    ],
    estimatedTime: "30 - 45 Minutes",
    priceEstimate: "Starts at $45",
    category: "wash",
    imageUrl: "https://images.unsplash.com/photo-1601362840469-51e4d8d59085?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "interior-cleaning",
    name: "Deluxe Interior Renovation",
    description: "A meticulous dry-and-wet interior purification. We vacuum, sanitize, eliminate grease, and moisturize all primary cabin surfaces.",
    benefits: [
      "Deep fiber vacuuming of carpets, floor mats, and trunk crevices",
      "Full steam-cleaning sanitization of dashboard, console, and door cards",
      "Conditioning treatment for premium leather seats (UV block-protected)",
      "High-visibility crystal glass purification inside and out"
    ],
    estimatedTime: "60 - 90 Minutes",
    priceEstimate: "Starts at $85",
    category: "detail",
    imageUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "full-detail",
    name: "RD's Signature Full Detail",
    description: "Our comprehensive show-ready package. Seamlessly combines deluxe interior purification with deep multi-stage dynamic exterior polishing.",
    benefits: [
      "Total interior shampoo wash, hot steam extraction, and fabric stain removal",
      "Exquisite clay bar treatment to decouple embedded paint contaminants",
      "Under-the-hood engine bay cleaning, degreasing, and protective satin dressing",
      "Odor eradication treatment leaving a clean, fresh-car scent"
    ],
    estimatedTime: "2.5 - 3.5 Hours",
    priceEstimate: "Starts at $180",
    category: "detail",
    imageUrl: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wax-protection",
    name: "Wax & Polymer Paint Protection",
    description: "High-gloss defense for Houston's humid climate. Features deep hand-applied synthetic sealants, premium wax, or graphene shields.",
    benefits: [
      "Single-stage machine-apply polish or fine glaze prep",
      "Hand-applied high-grade Carnuba wax + polymer paint protection",
      "Invisible protective coat shielding paint from extreme UV rays & acid rain",
      "Restores deep reflective wet-look shine to clear coats"
    ],
    estimatedTime: "1.5 - 2 Hours",
    priceEstimate: "Starts at $120",
    category: "protection",
    imageUrl: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "tire-wheels",
    name: "Pro Wheel & Fender Detailing",
    description: "An intensive wheel treatment that cleans deep into outer wheel tunnels, inner barrels, calipers, and plastic inner-fender covers.",
    benefits: [
      "High-pressure wash removing embedded brake-dust and road salts",
      "Chemical decontamination breaking down iron and grime binding",
      "Tire dressing utilizing modern matte/satin dry-to-the-touch protective gels",
      "Clay prep of polished wheel lips and metal wheel polish finish"
    ],
    estimatedTime: "30 - 45 Minutes",
    priceEstimate: "Starts at $40",
    category: "wash",
    imageUrl: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "fleet-vehicles",
    name: "Commercial & Fleet Vehicle Care",
    description: "Premium maintenance packages tailored for corporate fleets, commercial trucks, dealership inventory, and executive business groups.",
    benefits: [
      "Flexible, reliable, recurring weekly, bi-weekly, or monthly operations",
      "Consolidated simplified automated reporting and billing accounts",
      "Direct onsite support minimizing company vehicle downtimes",
      "Ensures business vehicles project an immaculate brand identity"
    ],
    estimatedTime: "Varies by Fleet Count",
    priceEstimate: "Custom Account Rates",
    category: "fleet",
    imageUrl: "https://images.unsplash.com/photo-1516515429572-1f9d38678891?auto=format&fit=crop&q=80&w=800"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Marcus Henderson",
    location: "River Oaks, Houston",
    rating: 5,
    comment: "RD's is magic! They came right to my office tower downtown and detailed my interior and exterior while I was in meetings. Saved me 3 hours of driving. The finish has a glassy wet look. Highly recommend!",
    carModel: "Tesla Model S Plaid",
    date: "1 week ago"
  },
  {
    id: "test-2",
    name: "Sarah Lindqvist",
    location: "The Heights, Houston",
    rating: 5,
    comment: "Excellent attention to detail. My kids left spilled juice boxes and mud all over the backseat of my SUV. RD’s completely steam cleaned the carpets and conditioned the leather. It looks brand new and smells perfect.",
    carModel: "Lexus RX 350",
    date: "2 weeks ago"
  },
  {
    id: "test-3",
    name: "Devon Carter",
    location: "Sugar Land, TX",
    rating: 5,
    comment: "This is the only mobile detailing team I trust with my classic sports car. They treated the paint with massive respect, used safe microfibers, clay barred the hood, and hand-applied an insanely shiny protective wax. 10/10 service.",
    carModel: "Porsche 911 Carrera",
    date: "3 days ago"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Black SUV Exterior Restoration",
    category: "Full Detail & Sealant",
    beforeUrl: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=600",
    afterUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600",
    description: "Swirl-mark correction and high-gloss ceramic paint protection resulting in a mirrored wet reflection under sunny Houston light."
  },
  {
    id: "gal-2",
    title: "Backseat Steam Sanitize & Clean",
    category: "Interior Detailing",
    beforeUrl: "https://images.unsplash.com/photo-1562620600-ebb64e40292c?auto=format&fit=crop&q=80&w=600",
    afterUrl: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600",
    description: "Shampoo extraction of persistent beverage spills and dirt footprint stains on tan factory carpet, restoring a like-new cabin environment."
  },
  {
    id: "gal-3",
    title: "Mirror Chrome & Caliper Polish",
    category: "Wheel & Tire Detailing",
    beforeUrl: "https://images.unsplash.com/photo-1611245084931-10d9fa35faef?auto=format&fit=crop&q=80&w=600",
    afterUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600",
    description: "Acid-free wheel purification extracting years of baked-on brake dust, complemented by custom caliper scrub and tire UV shielding."
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do I need to provide power or water at my location?",
    answer: "No! RD’s Mobile Car Wash arrives fully equipped. Our professional detailing trucks carry their own onboard high-pressure filtered water tanks, quiet generators, vacuums, and professional tools. We can detail your car in your driveway, office parking lot, garage, or even an open-air business complex."
  },
  {
    question: "How do I request a quote, and how accurate is it?",
    answer: "You can use our Quick Quote Calculator on this website, submit a form on our Contact Page, or call/text Tiecia Ayers at (817) 719-5056. Our online calculator gives highly accurate starting estimates based on your vehicle's frame size and chosen detailing package. We'll confirm the final price upon local inspection."
  },
  {
    question: "What surrounding areas do you service besides Houston?",
    answer: "We are proudly based in Houston, Texas, and service the entire metropolitan area including River Oaks, The Heights, Sugar Land, Katy, Pearland, Woodlands, Bellaire, Cypress, and Memorial. If you're slightly outside these ranges, contact us directly and we will try our best to accommodate your address!"
  },
  {
    question: "How often should I have my car professionally detailed?",
    answer: "For general daily drivers in Houston's climate, we recommend an exterior ceramic wash every 2 weeks, and a structural Full Detail or Paint Protection Waxing every 3 to 6 months to preserve your car's investment value, lock in gloss, and shielding it from heat, humidity, and atmospheric road contaminants."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit and debit cards, secure mobile payments (Apple Pay, Google Pay), cash, and direct deposit invoices for fleet corporate partners."
  }
];
