// ============================================================
// BMOC SPORTS V3 — ALL COPY/CONTENT CONSTANTS
// Notre Dame Colors: Navy + Gold (ZERO GREEN)
// ============================================================

export const SITE = {
  name: "BMOC SPORTS",
  tagline: "BUILT FROM LEGACY",
  phone: "+1.443.416.7525",
  email: "info@bmoc-sports.com",
  location: "DETROIT, MI",
  hours: "MON - FRI 9AM - 5PM",
  credit: "BUILT BY MAB MADE IT",
  creditUrl: "https://mabmadeit.com",
} as const;

export const NAV_LINKS = [
  { label: "Training", href: "#pillars" },
  { label: "Programs", href: "#programs" },
  { label: "Legacy", href: "#legacy" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#enroll" },
] as const;

export const HERO = {
  headline: ["BMOC", "SPORTS"],
  subtitle:
    "Elite youth athletic development for ages 8-18. Three generations of professional athletics. One mission: build complete athletes.",
  cta: "ENROLL NOW",
  ctaSecondary: "FREE ASSESSMENT",
  stats: [
    { value: "3", label: "GENERATIONS" },
    { value: "500+", label: "ATHLETES TRAINED" },
    { value: "8-18", label: "AGES SERVED" },
    { value: "DETROIT", label: "HOME BASE" },
  ],
} as const;

export const PILLARS = {
  label: "TRAINING PILLARS",
  heading: "THE FOUNDATION OF ELITE DEVELOPMENT",
  items: [
    {
      number: "01",
      title: "Speed & Explosiveness",
      description:
        "First-step quickness, acceleration mechanics, and change-of-direction speed. We build the explosive foundation that separates good athletes from elite ones.",
      detail:
        "Professional-grade speed training adapted from NFL combine preparation. Every drill has purpose -- no wasted motion, no wasted reps.",
    },
    {
      number: "02",
      title: "Position Mastery",
      description:
        "Sport-specific skill development for football and basketball. Route running, footwork patterns, defensive positioning, and game-speed situational training.",
      detail:
        "Javin brings position-specific knowledge from the NFL -- refined through coaching his own son from youth sports to the NBA.",
    },
    {
      number: "03",
      title: "Injury Prevention",
      description:
        "Recovery science, load management, and movement efficiency. We protect the investment in your athlete by training them to stay healthy.",
      detail:
        "Professional athletes know: availability is the best ability. We teach young athletes recovery and prevention habits that compound over a career.",
    },
    {
      number: "04",
      title: "Performance Nutrition",
      description:
        "Fueling for performance, not just eating. Hydration systems, pre/post-training nutrition, and education that athletes carry for life.",
      detail:
        "What you put in determines what you get out. We educate athletes AND parents on nutrition systems used at the professional level.",
    },
  ],
} as const;

export const PROGRAMS = {
  label: "PROGRAMS",
  heading: "SPORT-SPECIFIC TRAINING",
  football: {
    label: "// FOOTBALL",
    title: "Football Performance Development",
    description:
      "Elite receiver drills, DB footwork, route precision, and game-speed situational training. Built on the same systems Javin used in the NFL.",
    features: [
      "Route running & release packages",
      "Defensive back footwork & hip turns",
      "Game-speed situational drills",
      "QB-WR timing & chemistry sessions",
      "Film study & football IQ development",
      "Pre-season & off-season programming",
    ],
  },
  basketball: {
    label: "// BASKETBALL",
    title: "Basketball Performance Development",
    description:
      "First-step quickness, court agility, vertical jump development, and movement efficiency. The same development philosophy that produced an NBA player.",
    features: [
      "First-step quickness & acceleration",
      "Court agility & lateral movement",
      "Vertical jump development",
      "Conditioning & endurance systems",
      "Movement efficiency & body control",
      "Position-specific skill refinement",
    ],
  },
} as const;

export const LEGACY = {
  label: "THE LEGACY",
  heading: "THREE GENERATIONS. ONE MISSION.",
  quote:
    "I've lived every level of this journey -- from youth sports to the NFL, and now as a father watching my son compete at the highest level in the NBA. What I know for certain is this: development matters. Discipline matters. Structure matters.",
  quoteHighlights: ["NFL", "NBA"],
  story:
    "Three generations of professional athletics didn't happen by accident. James Hunter played his entire NFL career with the Detroit Lions. His son Javin Hunter suited up for the Baltimore Ravens. And now, Jaden Ivey competes at the highest level in the NBA with the Chicago Bulls. This isn't theory. This is lived experience across generations of elite athletes. BMOC was built to give young athletes the right foundation early -- so their ceiling is never limited by a lack of preparation. Talent opens doors -- but preparation keeps them open. Too many young athletes train hard. Very few are taught how to train correctly. That's the gap BMOC closes.",
  generations: [
    {
      gen: "1ST GENERATION",
      name: "James Hunter",
      league: "NFL",
      team: "Detroit Lions",
      badge: "NFL",
      description:
        "Professional career with the Detroit Lions. Established the Hunter athletic legacy in Detroit.",
    },
    {
      gen: "2ND GENERATION",
      name: "Javin Hunter",
      league: "NFL",
      team: "Baltimore Ravens",
      badge: "FOUNDER",
      description:
        "Former NFL Wide Receiver. Founded BMOC Sports to pass professional-grade training to the next generation.",
    },
    {
      gen: "3RD GENERATION",
      name: "Jaden Ivey",
      league: "NBA",
      team: "Chicago Bulls",
      badge: "ACTIVE",
      description:
        "Currently competing at the highest level in the NBA. Living proof that the BMOC development system works.",
    },
  ],
} as const;

export const TESTIMONIALS = {
  label: "PROVEN RESULTS",
  heading: "WHAT PARENTS SAY",
  items: [
    {
      name: "Marcus T.",
      role: "Parent of 14-year-old WR",
      quote:
        "My son has trained with a lot of coaches. Nobody brings what Coach Javin brings -- the NFL experience, the discipline, the attention to detail. In three months, my son went from a good receiver to a dangerous one.",
      stat: "+40%",
      statLabel: "Speed Improvement",
      period: "3 months training",
    },
    {
      name: "Denise W.",
      role: "Parent of 11-year-old athlete",
      quote:
        "What sold me was the complete approach. They don't just run drills -- they teach nutrition, recovery, mental toughness. My daughter came home after the first session and asked when she could go back.",
      stat: "100%",
      statLabel: "Return Rate",
      period: "After first session",
    },
    {
      name: "Coach Ray P.",
      role: "High School Football Coach",
      quote:
        "I send my players to BMOC because the training translates directly to game performance. The position-specific work is on another level. These kids come back fundamentally better.",
      stat: "15+",
      statLabel: "College Scouts Engaged",
      period: "Direct referrals",
    },
    {
      name: "James & Lisa K.",
      role: "Parents of 16-year-old PG",
      quote:
        "The basketball development program changed our son's trajectory. His first-step quickness and court vision improved dramatically. College scouts are noticing.",
      stat: "+60%",
      statLabel: "Court Vision Score",
      period: "6 months training",
    },
  ],
} as const;

export const CHATBOT = {
  heading: "GOT QUESTIONS? ASK BMOC.",
  subtitle:
    "24/7 AI assistant trained on our programs, coaches, and philosophy.",
  welcome:
    "Welcome to BMOC Sports! I'm here to answer questions about our elite youth training programs, coaching staff, and everything that makes BMOC different. What would you like to know?",
  quickActions: [
    "What age groups do you train?",
    "Tell me about the coaching staff",
    "How do I enroll my child?",
    "What makes BMOC different?",
  ],
} as const;

export const CTA = {
  heading: "JOIN THE LEGACY",
  body: "The future starts with the right foundation. Give your athlete access to professional-grade training built on three generations of elite experience.",
  primary: "ENROLL NOW",
  secondary: "FREE ASSESSMENT",
} as const;

export const FOOTER = {
  navLinks: ["HOME", "TRAINING", "PROGRAMS", "LEGACY", "REVIEWS", "CONTACT"],
  navHrefs: ["#top", "#pillars", "#programs", "#legacy", "#testimonials", "#enroll"],
} as const;
