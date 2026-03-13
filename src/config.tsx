import { ShieldCheck, Award, Home, Layers, Zap, Droplets, CheckCircle } from "lucide-react";

export const siteConfig = {
    company: {
        name: "All Seasons Roofing Contractors Ltd",
        legalName: "All Seasons Roofing Contractors Ltd",
        year: 2000,
        description: "A local, family-owned business based in Deeside, Flintshire with over 15 years of experience. From minor repairs to complete renewals, with 24-hour emergency callouts.",
        logoUrl: "https://all-seasons-roofers.co.uk/assets/img/logo.webp",
        logoHasName: true,
        logoClassName: "max-h-14 w-auto max-w-[240px] bg-white/80 backdrop-blur-md border border-white/40 p-2.5 rounded-xl object-contain drop-shadow-md",
    },
    contact: {
        phoneFormatted: "+44 7572 142140",
        phoneUrl: "tel:+447572142140",
        whatsappUrl: "https://wa.me/447572142140",
        email: "contact@allseasonsroofingcontractorsltd.com",
        address: "48 Hamilton Ave, Sandycroft, Deeside CH5 2PB, United Kingdom",
    },
    socials: {
        instagram: "#",
        facebook: "#",
        twitter: "#",
    },
    seo: {
        primaryLocation: "Deeside",
        heroSubtitle: "Trusted Expert Roofers.",
        title: "All Seasons Roofing Contractors Ltd | Expert Roofing Services",
    },
    trustSignals: {
        guaranteeYears: 10,
        testimonialsCount: "hundreds of",
        googleRating: "4.5",
        reviewsCount: "102+",
    },
    colors: {
        brandOrange: "#4338CA", // Blue generic brand
        brandDark: "#1a1a1a",
        brandGray: "#f4f4f4",
    },
    heroImage: "https://images.unsplash.com/photo-1635424710928-0544e8512eae?auto=format&fit=crop&q=80&w=2000",
    guarantees: [
        { title: "10 Year Guarantee", icon: ShieldCheck },
        { title: "Fully Insured", icon: ShieldCheck },
        { title: "Local Experts", icon: Award },
        { title: "Quality Materials", icon: CheckCircle },
    ],
    services: [
        {
            title: "New Roofs & Re-Roofing",
            description: "High-quality pitched roof installations.",
            icon: Home,
            image: "/images/pitched_roof.png"
        },
        {
            title: "Flat Roofs",
            description: "Durable and watertight flat roofing solutions.",
            icon: Layers,
            image: "/images/flat_rubber_roof.png"
        },
        {
            title: "Roof Repairs",
            description: "Fast and reliable repair services for leaks and damage.",
            icon: Zap,
            image: "/images/emergency_roof_repair.png"
        },
        {
            title: "Roofline Maintenance",
            description: "Fascias, soffits, and guttering services.",
            icon: Droplets,
            image: "/images/upvc_fascias.png"
        }
    ],
    projects: [
        {
            title: "Complete Slate Re-Roof",
            location: "Deeside",
            before: "/images/before_slate.png",
            after: "/images/after_slate.png"
        },
        {
            title: "Flat Roof Conversion",
            location: "Local Area",
            before: "/images/before_flat.png",
            after: "/images/after_flat.png"
        }
    ],
    reviews: [
        {
            name: "Sarah Jenkins",
            role: "Homeowner",
            text: "All Seasons Roofing Contractors Ltd were incredible. They fixed a leak that three other companies couldn't find. Professional, clean, and very reasonably priced.",
            rating: 5
        },
        {
            name: "Mark Thompson",
            role: "Property Manager",
            text: "We use them for all our commercial properties. Their flat roofing work is second to none. The guarantee gives our clients real peace of mind.",
            rating: 5
        },
        {
            name: "David Wilson",
            role: "Homeowner",
            text: "From the initial quote to the final cleanup, the communication was excellent. The new roof looks stunning. Highly recommended to anyone in Deeside.",
            rating: 5
        },
        {
            name: "Emma Davies",
            role: "Homeowner",
            text: "So impressed with the rapid emergency response. A bad storm took off several roof tiles and they were out the very next morning. Brilliant service.",
            rating: 5
        }
    ],
    faqs: [
        {
            question: "Do you provide free estimates?",
            answer: <>Yes, we offer free, no-obligation quotes and roof surveys for all our customers in <strong className="font-medium text-brand-dark">Deeside</strong> and the surrounding areas.</>
        },
        {
            question: "How quickly can you respond to an emergency leak?",
            answer: <>We operate a <strong className="font-medium text-brand-dark">rapid response service</strong> for emergencies. If you have an active leak or storm damage, our goal is to be at your property within hours.</>
        },
        {
            question: "Do you guarantee your roofing work?",
            answer: <>Absolutely. We are fully confident in our master craftsmanship, which is why we provide a <strong className="font-medium text-brand-dark">long-term Guarantee</strong> on all new roof installations.</>
        },
        {
            question: "Do you require an upfront deposit?",
            answer: <>No, we don't ask for upfront payments. You only pay when the work is completed and you are completely satisfied with the results.</>
        },
        {
            question: "How do I know if I need a simple repair or a full roof replacement?",
            answer: <>If your roof is older or has widespread sagging, a replacement might be more cost-effective. However, if it's just a localized leak, we will always suggest a repair first.</>
        },
        {
            question: "What areas do you cover?",
            answer: <>We provide our premium roofing services across <span className="bg-orange-50 text-brand-orange font-medium px-2 py-0.5 rounded-md inline-block mb-1">Deeside</span> and surrounding regions. If you are unsure whether we cover your specific location, simply give us a quick call!</>
        }
    ]
};
