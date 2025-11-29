import {
  Award,
  Code,
  Globe,
  Heart,
  Lightbulb,
  Megaphone,
  Package,
  Palette,
  Rocket,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

export const Navbars = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portpolio", href: "/portpolio" },
  { name: "Contact", href: "/contact" },
];

export const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "200+", label: "Happy Clients" },
  { number: "50+", label: "Team Members" },
  { number: "15+", label: "Years Experience" },
];

export const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom websites and web applications built with cutting-edge technologies.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive designs that delight users and drive engagement.",
  },
  {
    icon: Rocket,
    title: "Brand Identity",
    description:
      "Comprehensive branding solutions that make your business stand out.",
  },
  {
    icon: Zap,
    title: "Digital Marketing",
    description:
      "Strategic marketing campaigns that deliver measurable results.",
  },
];

export const portfolio = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "/project-ecommerce.jpg",
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Design",
    image: "/project-mobile.jpg",
  },
  {
    title: "Brand Identity",
    category: "Branding",
    image: "/project-branding.jpg",
  },
];

export const whychooseUs = [
  {
    icon: Users,
    label: "Client-Focused",
    description: "Your success is our priority",
  },
  {
    icon: Award,
    label: "Award-Winning",
    description: "Industry recognized work",
  },
  {
    icon: Zap,
    label: "Fast Delivery",
    description: "On-time project completion",
  },
  {
    icon: Star,
    label: "Quality First",
    description: "Excellence in every detail",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery",
    description: "We analyze your needs and define project goals",
  },
  {
    step: "02",
    title: "Design",
    description: "Create stunning designs that match your vision",
  },
  {
    step: "03",
    title: "Development",
    description: "Build your solution with cutting-edge technology",
  },
  {
    step: "04",
    title: "Launch",
    description: "Deploy and support your successful project",
  },
];

export const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechCorp",
    content:
      "CreativeStudio transformed our digital presence. Their attention to detail and creativity exceeded all expectations.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, StartupX",
    content:
      "Working with CreativeStudio was a game-changer. They delivered exceptional results on time and within budget.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director, BrandCo",
    content:
      "The team's expertise and professionalism made our project a huge success. Highly recommended!",
    rating: 5,
  },
];

export const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We constantly push boundaries and explore new technologies to deliver cutting-edge solutions.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "We love what we do and pour our hearts into every project we undertake.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We work closely with our clients as partners to achieve shared success.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "We maintain the highest standards in everything we create and deliver.",
  },
];

export const AboutStats = [
  { icon: TrendingUp, number: "500+", label: "Projects Delivered" },
  { icon: Users, number: "200+", label: "Happy Clients" },
  { icon: Globe, number: "25+", label: "Countries Served" },
  { icon: Award, number: "40+", label: "Awards Won" },
];

export const teams = [
  {
    name: "Sarah Johnson",
    role: "Creative Director",
    image: "/team-sarah.jpg",
  },
  { name: "Michael Chen", role: "Lead Developer", image: "/team-michael.jpg" },
  { name: "Emily Rodriguez", role: "UX/UI Designer", image: "/team-emily.jpg" },
  { name: "David Kim", role: "Marketing Strategist", image: "/team-david.jpg" },
];

export const allServices = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom websites and web applications built with the latest technologies",
    deliverables: [
      "Responsive website design",
      "Custom web applications",
      "E-commerce platforms",
      "CMS integration",
      "API development",
      "Performance optimization",
    ],
    tools: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"],
    image: "/service-web.jpg",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces that delight users and drive engagement",
    deliverables: [
      "User research & analysis",
      "Wireframing & prototyping",
      "Visual design",
      "Design systems",
      "Usability testing",
      "Interactive prototypes",
    ],
    tools: ["Figma", "Adobe XD", "Sketch", "InVision", "Miro"],
    image: "/service-mobile.jpg",
  },
  {
    icon: Package,
    title: "Brand Identity",
    description:
      "Comprehensive branding solutions that make your business stand out",
    deliverables: [
      "Logo design",
      "Brand guidelines",
      "Color palette",
      "Typography system",
      "Marketing materials",
      "Brand strategy",
    ],
    tools: ["Adobe Illustrator", "Photoshop", "After Effects", "Figma"],
    image: "/service-branding.jpg",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Strategic marketing campaigns that deliver measurable results",
    deliverables: [
      "SEO optimization",
      "Content marketing",
      "Social media strategy",
      "Email campaigns",
      "Analytics & reporting",
      "PPC advertising",
    ],
    tools: ["Google Analytics", "SEMrush", "HubSpot", "Mailchimp", "Hootsuite"],
    image: "/service-web.jpg",
  },
];

export const pricing = [
    {
      name: "Starter",
      price: "$2,999",
      description: "Perfect for small projects and startups",
      features: [
        "Single page website",
        "Basic SEO optimization",
        "Mobile responsive",
        "Contact form integration",
        "1 month support",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$7,999",
      description: "Ideal for growing businesses",
      features: [
        "Multi-page website",
        "Advanced SEO optimization",
        "CMS integration",
        "E-commerce functionality",
        "3 months support",
        "Analytics setup",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for large organizations",
      features: [
        "Custom web application",
        "Advanced features",
        "API integrations",
        "Dedicated project manager",
        "12 months support",
        "Priority updates",
      ],
      popular: false,
    },
  ];


export  const projects = [
    {
      title: "Luxury Fashion E-Commerce",
      category: "Web Development",
      description: "A modern e-commerce solution with advanced filtering and seamless checkout",
      tags: ["React", "Node.js", "Stripe"],
      timeline: "3 months",
      results: "+150% sales increase",
      image: "/project/fashion.jpg",
    },
    {
      title: "Fitness Tracking App",
      category: "Mobile Design",
      description: "Comprehensive fitness tracking app with personalized workout plans",
      tags: ["Mobile", "Wearables", "Health"],
      timeline: "6 months",
      results: "50K+ downloads",
      image: "/project/fitness.jpg",
    },
    {
      title: "Tech Startup Branding",
      category: "Brand Identity",
      description: "Complete brand overhaul including logo, guidelines, and marketing materials",
      tags: ["Branding", "Design", "Strategy"],
      timeline: "2 months",
      results: "Brand recognition +200%",
      image: "/project/startup.jpg",
    },
    {
      title: "Restaurant Booking System",
      category: "Web Development",
      description: "Custom reservation platform with automated confirmations and reminders",
      tags: ["Vue.js", "Firebase", "API"],
      timeline: "2 months",
      results: "Bookings +220%",
      image: "/project/restaurant.jpg",
    },
    {
      title: "Real Estate Platform",
      category: "Web Development",
      description: "Property listing platform with virtual tours and advanced search",
      tags: ["Next.js", "3D", "Maps"],
      timeline: "4 months",
      results: "Listings sold 2x faster",
      image: "/project/realestate.jpg",
    },
    {
      title: "Organic Skincare Brand",
      category: "Brand Identity",
      description: "Natural beauty brand with sustainable packaging design",
      tags: ["Shopify", "Custom Theme", "SEO"],
      timeline: "3 months",
      results: "300% revenue growth",
      image: "/project/skincare.jpg",
    },
    {
      title: "Educational Platform",
      category: "Web Development",
      description: "Online learning platform with live classes and interactive content",
      tags: ["React", "WebRTC", "Video"],
      timeline: "7 months",
      results: "100K+ students",
      image: "/project/education.jpg",
    },
    {
      title: "Music Streaming App",
      category: "Mobile Design",
      description: "Personalized music discovery and streaming service",
      tags: ["Flutter", "GraphQL", "Redis"],
      timeline: "6 months",
      results: "1M+ monthly listeners",
      image: "/project/music.jpg",
    },
    {
      title: "Travel Booking Site",
      category: "UI/UX Design",
      description: "User-friendly travel booking experience with smart recommendations",
      tags: ["UX", "Personalization", "Mobile"],
      timeline: "3 months",
      results: "Conversion rate +165%",
      image: "/project/travel.jpg",
    },
    {
      title: "Cryptocurrency Exchange",
      category: "Web Development",
      description: "Secure and user-friendly crypto trading platform",
      tags: ["React", "WebSocket", "Blockchain"],
      timeline: "8 months",
      results: "$50M+ trading volume",
      image: "/project/crypto.jpg",
    },
    {
      title: "Coffee Shop Chain App",
      category: "Mobile Design",
      description: "Loyalty program and mobile ordering application",
      tags: ["React Native", "Firebase", "Push Notifications"],
      timeline: "4 months",
      results: "80% customer retention",
      image: "/project/coffee.jpg",
    },
    {
      title: "Social Media Dashboard",
      category: "Digital Marketing",
      description: "Analytics and management tool for social media managers",
      tags: ["React", "D3.js", "OAuth"],
      timeline: "5 months",
      results: "5K+ active agencies",
      image: "/project/social.jpg",
    },
  ];

export const faqs = [
    {
      question: "What is your typical project timeline?",
      answer: "Project timelines vary depending on scope and complexity. A simple website typically takes 4-6 weeks, while complex applications can take 3-6 months. We'll provide a detailed timeline during our initial consultation.",
    },
    {
      question: "What is your pricing structure?",
      answer: "We offer flexible pricing based on project requirements. Our packages start from $2,999 for basic websites to custom enterprise solutions. We provide detailed quotes after understanding your specific needs.",
    },
    {
      question: "Do you offer ongoing support?",
      answer: "Yes! We provide ongoing support and maintenance packages. All projects include initial support, and we offer extended support contracts for continued assistance, updates, and improvements.",
    },
    {
      question: "Can you work with existing brands and designs?",
      answer: "Absolutely! We can work with your existing brand guidelines and designs, or help refresh and modernize them. We're flexible and adapt to your specific requirements.",
    },
    {
      question: "What technologies do you work with?",
      answer: "We specialize in modern technologies including React, Next.js, Node.js, TypeScript, and more. We stay current with industry trends to deliver cutting-edge solutions.",
    },
    {
      question: "Do you work with international clients?",
      answer: "Yes! We work with clients globally and have experience managing projects across different time zones. We use modern collaboration tools to ensure smooth communication.",
    },
  ];  