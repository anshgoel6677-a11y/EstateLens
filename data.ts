// Placeholder data for builders and projects on Dwarka Expressway

export interface Builder {
  id: string
  name: string
  logo: string
  yearsInOperation: number
  totalProjects: number
  deliveredProjects: number
  ongoingProjects: number
  trustScore: number
  delayHistory: string
  complaintPatterns: string[]
  reraCompliance: "Full" | "Partial" | "Poor"
  deliveryConsistency: "Excellent" | "Good" | "Average" | "Poor"
  pricingTransparency: "High" | "Medium" | "Low"
  overview: string
}

export interface Project {
  id: string
  name: string
  builderId: string
  builderName: string
  sector: string
  status: "Upcoming" | "Ongoing" | "Launched"
  launchDate: string
  promisedPossession: string
  realisticPossession: string
  priceRange: string
  configurations: string[]
  reraNumber: string
  reraStatus: "Approved" | "Pending" | "Expired"
  reraValidity: string
  amenities: string[]
  risks: string[]
  overview: string
}

export const builders: Builder[] = [
  {
    id: "adani-realty",
    name: "Adani Realty",
    logo: "/adani-corporate-logo.jpg",
    yearsInOperation: 12,
    totalProjects: 25,
    deliveredProjects: 18,
    ongoingProjects: 7,
    trustScore: 78,
    delayHistory: "Average delays of 6-12 months on past projects",
    complaintPatterns: ["Quality concerns in initial handovers", "Maintenance fee disputes"],
    reraCompliance: "Full",
    deliveryConsistency: "Good",
    pricingTransparency: "High",
    overview:
      "Adani Realty is part of the Adani Group, one of India's largest conglomerates. They entered real estate in 2012 and have projects across Gujarat, Maharashtra, and NCR.",
  },
  {
    id: "sobha-limited",
    name: "Sobha Limited",
    logo: "/sobha-corporate-logo.jpg",
    yearsInOperation: 28,
    totalProjects: 150,
    deliveredProjects: 135,
    ongoingProjects: 15,
    trustScore: 85,
    delayHistory: "Minor delays of 3-6 months on some projects",
    complaintPatterns: ["Parking allocation issues"],
    reraCompliance: "Full",
    deliveryConsistency: "Excellent",
    pricingTransparency: "High",
    overview:
      "Sobha Limited is a Bangalore-based real estate company with over 28 years of experience. Known for backward integration and quality construction.",
  },
  {
    id: "godrej-properties",
    name: "Godrej Properties",
    logo: "/godrej-corporate-logo.jpg",
    yearsInOperation: 35,
    totalProjects: 200,
    deliveredProjects: 175,
    ongoingProjects: 25,
    trustScore: 82,
    delayHistory: "Occasional delays of 6-9 months",
    complaintPatterns: ["Super built-up area calculations", "Clubhouse completion delays"],
    reraCompliance: "Full",
    deliveryConsistency: "Good",
    pricingTransparency: "High",
    overview:
      "Part of the 127-year-old Godrej Group, Godrej Properties is one of India's leading real estate developers with projects across 12 cities.",
  },
  {
    id: "emaar-india",
    name: "Emaar India",
    logo: "/emaar-corporate-logo.jpg",
    yearsInOperation: 18,
    totalProjects: 35,
    deliveredProjects: 28,
    ongoingProjects: 7,
    trustScore: 75,
    delayHistory: "Significant delays of 12-24 months on some projects",
    complaintPatterns: ["Possession delays", "Quality inconsistencies", "Service charges"],
    reraCompliance: "Full",
    deliveryConsistency: "Average",
    pricingTransparency: "Medium",
    overview:
      "Emaar India is a subsidiary of Dubai-based Emaar Properties, known for projects like Burj Khalifa. Has faced legal challenges in some Indian projects.",
  },
  {
    id: "m3m-india",
    name: "M3M India",
    logo: "/m3m-corporate-logo.jpg",
    yearsInOperation: 14,
    totalProjects: 45,
    deliveredProjects: 30,
    ongoingProjects: 15,
    trustScore: 68,
    delayHistory: "Delays ranging from 12-36 months on multiple projects",
    complaintPatterns: ["Possession delays", "Hidden charges", "Quality issues", "Legal disputes"],
    reraCompliance: "Partial",
    deliveryConsistency: "Average",
    pricingTransparency: "Medium",
    overview:
      "M3M India is a Gurgaon-based developer with significant presence on Dwarka Expressway. Has faced regulatory scrutiny and buyer complaints.",
  },
  {
    id: "tata-housing",
    name: "Tata Housing",
    logo: "/tata-housing-corporate-logo.jpg",
    yearsInOperation: 40,
    totalProjects: 100,
    deliveredProjects: 90,
    ongoingProjects: 10,
    trustScore: 88,
    delayHistory: "Minimal delays, typically within 3 months",
    complaintPatterns: ["Minor finishing issues"],
    reraCompliance: "Full",
    deliveryConsistency: "Excellent",
    pricingTransparency: "High",
    overview:
      "Tata Housing is a subsidiary of Tata Sons, backed by the trust and legacy of the Tata Group. Known for ethical practices and quality delivery.",
  },
]

export const projects: Project[] = [
  {
    id: "sobha-city",
    name: "Sobha City",
    builderId: "sobha-limited",
    builderName: "Sobha Limited",
    sector: "Sector 108",
    status: "Ongoing",
    launchDate: "March 2019",
    promisedPossession: "December 2024",
    realisticPossession: "March 2025",
    priceRange: "₹1.2 Cr - ₹2.5 Cr",
    configurations: ["2 BHK", "3 BHK", "4 BHK"],
    reraNumber: "RERA-GRG-PROJ-1234-2019",
    reraStatus: "Approved",
    reraValidity: "December 2025",
    amenities: ["Swimming Pool", "Clubhouse", "Gym", "Tennis Court", "Landscaped Gardens"],
    risks: ["Minor construction delays due to monsoon", "Traffic congestion in area"],
    overview:
      "Sobha City is a premium residential project spread across 39 acres with world-class amenities and Sobha's signature quality construction.",
  },
  {
    id: "adani-oyster-grande",
    name: "Adani Oyster Grande",
    builderId: "adani-realty",
    builderName: "Adani Realty",
    sector: "Sector 102",
    status: "Ongoing",
    launchDate: "June 2020",
    promisedPossession: "June 2025",
    realisticPossession: "December 2025",
    priceRange: "₹1.5 Cr - ₹3.2 Cr",
    configurations: ["3 BHK", "4 BHK", "5 BHK"],
    reraNumber: "RERA-GRG-PROJ-2345-2020",
    reraStatus: "Approved",
    reraValidity: "June 2026",
    amenities: ["Infinity Pool", "Sky Lounge", "Multiplex", "Golf Simulator", "Spa"],
    risks: ["6-month delay expected", "High maintenance costs"],
    overview:
      "Oyster Grande offers ultra-luxury apartments with premium specifications and extensive recreational facilities.",
  },
  {
    id: "godrej-habitat",
    name: "Godrej Habitat",
    builderId: "godrej-properties",
    builderName: "Godrej Properties",
    sector: "Sector 104",
    status: "Launched",
    launchDate: "January 2024",
    promisedPossession: "December 2027",
    realisticPossession: "June 2028",
    priceRange: "₹1.8 Cr - ₹4.5 Cr",
    configurations: ["3 BHK", "4 BHK"],
    reraNumber: "RERA-GRG-PROJ-3456-2024",
    reraStatus: "Approved",
    reraValidity: "December 2028",
    amenities: ["Smart Home Features", "EV Charging", "Rooftop Garden", "Co-working Space"],
    risks: ["New launch - track construction progress", "Premium pricing"],
    overview: "Godrej Habitat is a newly launched project featuring sustainable design and smart home technology.",
  },
  {
    id: "m3m-golf-estate",
    name: "M3M Golf Estate",
    builderId: "m3m-india",
    builderName: "M3M India",
    sector: "Sector 65",
    status: "Ongoing",
    launchDate: "August 2018",
    promisedPossession: "December 2022",
    realisticPossession: "June 2025",
    priceRange: "₹2.5 Cr - ₹8 Cr",
    configurations: ["3 BHK", "4 BHK", "5 BHK", "Penthouse"],
    reraNumber: "RERA-GRG-PROJ-4567-2018",
    reraStatus: "Approved",
    reraValidity: "December 2025",
    amenities: ["Golf Course", "Private Pool", "Concierge", "Helipad"],
    risks: ["Significant delays (2.5+ years)", "Legal disputes pending", "Quality variations reported"],
    overview:
      "M3M Golf Estate is a luxury project overlooking a golf course, but has faced significant delays and buyer complaints.",
  },
  {
    id: "emaar-digi-homes",
    name: "Emaar Digi Homes",
    builderId: "emaar-india",
    builderName: "Emaar India",
    sector: "Sector 62",
    status: "Ongoing",
    launchDate: "November 2019",
    promisedPossession: "March 2024",
    realisticPossession: "September 2025",
    priceRange: "₹90 L - ₹1.8 Cr",
    configurations: ["2 BHK", "3 BHK"],
    reraNumber: "RERA-GRG-PROJ-5678-2019",
    reraStatus: "Approved",
    reraValidity: "March 2026",
    amenities: ["Smart Automation", "Jogging Track", "Kids Play Area", "Yoga Deck"],
    risks: ["18-month delay expected", "Construction quality to be monitored"],
    overview: "Emaar Digi Homes targets first-time buyers with smart features at relatively affordable pricing.",
  },
  {
    id: "tata-primanti",
    name: "Tata Primanti",
    builderId: "tata-housing",
    builderName: "Tata Housing",
    sector: "Sector 72",
    status: "Ongoing",
    launchDate: "February 2021",
    promisedPossession: "December 2025",
    realisticPossession: "March 2026",
    priceRange: "₹2 Cr - ₹5 Cr",
    configurations: ["3 BHK", "4 BHK", "Villas"],
    reraNumber: "RERA-GRG-PROJ-6789-2021",
    reraStatus: "Approved",
    reraValidity: "December 2026",
    amenities: ["Forest Trail", "Amphitheater", "Sports Complex", "Pet Park"],
    risks: ["3-month buffer expected", "Premium segment - verify payment plan"],
    overview: "Tata Primanti offers forest-themed living with extensive green spaces and premium villa options.",
  },
]

export const buyerTraps = [
  {
    id: "hidden-charges",
    title: "Hidden Charges & Cost Manipulation",
    description: "Builders often advertise base prices but add substantial hidden charges later.",
    examples: [
      "PLC (Preferential Location Charges) for floor, facing, corner units",
      "EDC/IDC (External/Internal Development Charges)",
      "Club membership fees (often ₹5-10 lakhs)",
      "Car parking charges (₹3-8 lakhs per slot)",
      "GST not included in advertised price",
    ],
    protection: "Always ask for an all-inclusive price breakdown in writing before booking.",
  },
  {
    id: "free-offerings",
    title: 'The "Free" Offerings Illusion',
    description: 'Nothing in real estate is truly free. "Free" items are usually factored into the base price.',
    examples: [
      '"Free" modular kitchen worth ₹10 lakhs',
      '"Free" air conditioners and appliances',
      '"Free" club membership for first 50 buyers',
      '"No GST" offers (it\'s included in inflated price)',
    ],
    protection: 'Compare total cost with similar projects. Calculate per sq.ft. rate including all "free" items.',
  },
  {
    id: "rent-appreciation",
    title: "Unrealistic Rent & Appreciation Promises",
    description: "Brokers and builders often promise unrealistic rental returns and appreciation.",
    examples: [
      "Promised 8-10% rental yield (reality: 2-3% in Gurgaon)",
      "20-30% annual appreciation claims",
      "Guaranteed buyback schemes (rarely honored)",
      "Assured rental programs (check fine print carefully)",
    ],
    protection: "Research actual rental rates on property portals. Don't make decisions based on promised returns.",
  },
  {
    id: "carpet-area",
    title: "Carpet Area vs Super Built-Up Confusion",
    description: "The area you actually get vs. what you pay for can differ by 30-40%.",
    examples: [
      "Super built-up area includes common areas, stairs, walls",
      "1500 sq.ft. super built-up may be only 900-1000 sq.ft. carpet",
      "Loading factor varies from 25% to 45%",
      "RERA mandates carpet area disclosure but enforcement varies",
    ],
    protection: "Always ask for carpet area. Calculate price per sq.ft. on carpet area basis.",
  },
  {
    id: "possession-tricks",
    title: "Possession Date Tricks",
    description: "Builders use creative language to avoid commitment on possession dates.",
    examples: [
      '"Expected possession" vs. "committed possession"',
      "Possession date from date of approval, not booking",
      "Force majeure clauses covering almost everything",
      '"Ready to move" projects still under construction',
    ],
    protection: "Get possession date in writing with clear penalties for delay. Check RERA timeline.",
  },
  {
    id: "maintenance-plc",
    title: "Maintenance & PLC Traps",
    description: "Post-purchase costs can add significantly to your investment.",
    examples: [
      "Maintenance charges of ₹4-8 per sq.ft. per month",
      "Builders running maintenance for 5+ years at inflated rates",
      "Sinking fund, corpus fund, and other one-time charges",
      "PLC for views that may be blocked by future towers",
    ],
    protection: "Get maintenance estimates in writing. Ask about society formation timeline.",
  },
]

export function getTrustScoreColor(score: number): string {
  if (score >= 75) return "text-trust-high"
  if (score >= 50) return "text-trust-medium"
  return "text-trust-low"
}

export function getTrustScoreBgColor(score: number): string {
  if (score >= 75) return "bg-trust-high"
  if (score >= 50) return "bg-trust-medium"
  return "bg-trust-low"
}

export function getTrustScoreLabel(score: number): string {
  if (score >= 80) return "Highly Trusted"
  if (score >= 70) return "Trusted"
  if (score >= 60) return "Moderate Trust"
  if (score >= 50) return "Caution Advised"
  return "High Risk"
}
