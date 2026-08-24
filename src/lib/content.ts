// Brightway Visa Consultants — real site content, transcribed verbatim from
// the live brightwayvisa.com (Home / About / Our Services / Gallery / Contact).
// The only departures from source: injected spam removed (a betting link + a
// bogus "higher limits" block that had been injected into the old WordPress
// install), and heading casing normalised (a purely typographic change). This
// is the single source of truth every page renders from.

export const SITE = {
  name: "Brightway Visa Consultants",
  legalName: "Brightway Visa Consultants Pvt. Ltd",
  short: "Brightway",
  mark: "BVC",
  url: "https://brightwayvisa.com",
  email: "info@brightwayvisa.com",
  emailHref: "mailto:info@brightwayvisa.com",
  phone: "+91 76190 76190",
  phoneHref: "tel:+917619076190",
  phones: [
    { label: "+91 98032 90032", href: "tel:+919803290032" },
    { label: "+91 76190 76190", href: "tel:+917619076190" },
    { label: "+91 161 5050034", href: "tel:+911615050034" },
  ],
  address:
    "SCO 21, 3rd Floor, Adj. Federal Bank, Feroze Gandhi Market, Ludhiana, Punjab, India.",
  addressShort: "Feroze Gandhi Market, Ludhiana, Punjab",
  // Exact business name — resolves to their Google Business listing (matches
  // the query their own site uses to pin the office).
  mapQuery: "Brightway Visa Consultants Pvt. Ltd.",
  announcement:
    "Reach out to us for Canada, U.S, U.K, Australia and Schengen countries’ various visas. We are your trusted partner in visa solutions.",
  hours: [
    { days: "Monday – Friday", time: "9:30 am – 5:30 pm" },
    { days: "Saturday", time: "10:00 am – 4:00 pm" },
  ],
  facebookHref: "https://www.facebook.com/BVCludhiana/",
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/BVCludhiana/",
      icon: "Facebook",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/bvcludhiana",
      icon: "Youtube",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/bvcludhiana/",
      icon: "Instagram",
    },
    { label: "Twitter", href: "https://twitter.com/VisaBrightway", icon: "Twitter" },
  ],
  director: { name: "Adv. Vikas Kumar", role: "Director" },
} as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const DESTINATIONS = [
  { name: "Canada", flag: "🇨🇦" },
  { name: "Australia", flag: "🇦🇺" },
  { name: "United Kingdom", flag: "🇬🇧" },
  { name: "U.S.A", flag: "🇺🇸" },
  { name: "Europe", flag: "🇪🇺" },
  { name: "New Zealand", flag: "🇳🇿" },
] as const;

// Countries offered in the assessment form's "Select your Country".
export const FORM_COUNTRIES = [
  "Canada",
  "Australia",
  "UK",
  "USA",
  "Schengen",
  "New Zealand",
] as const;

export const HERO = {
  eyebrow: "Top-rated visa consultants in India",
  titleLead: "Welcome to",
  titleAccent: "Brightway Visa",
  titleTail: "Consultants Pvt. Ltd.",
  body: "The best study visa consultants in Ludhiana. Your gateway to seamless immigration solution. We pride ourselves on offering the best visa consulting services tailored to your needs.",
  primaryCta: "Free Assessment",
  secondaryCta: "Book Your Free Consultancy",
} as const;

// The "Why Brightway" stat band, shown site-wide.
export const WHY_STATS = [
  { value: "10+", label: "Years Experience" },
  { value: "100%", label: "Success Rate" },
  { value: "Free", label: "Consultancy" },
  { value: "Smooth", label: "Visa Process" },
] as const;

// BVC six-step workflow (About page).
export const WORKFLOW = [
  "Examine Your Options",
  "Identify Country and the visa",
  "Arrange the documents",
  "Apply for visa application",
  "Approval of the Application",
  "Finally get ready to fly",
] as const;

// Six visa services (Our Services page), verbatim summaries.
export const SERVICES = [
  {
    slug: "spouse-visa",
    title: "Spouse Visa",
    body: "A spouse visa allows a person to join their partner in a foreign country for the purpose of family reunification. Brightway Visa Consultants provide expert guidance for a smooth…",
  },
  {
    slug: "visitor-visa",
    title: "Visitor Visa",
    body: "Brightway Visa Consultants offer expert guidance for visitor visas, ensuring a smooth application process. Benefit from their knowledge and experience to enhance your chances of…",
  },
  {
    slug: "permanent-residency",
    title: "Permanent Residency",
    body: "Brightway Visa Consultants specialize in facilitating Permanent Residency (PR) applications, providing expert guidance and personalized solutions. Navigate the immigration…",
  },
  {
    slug: "work-visa",
    title: "Work Visa",
    body: "Brightway Visa Consultants specialize in facilitating work visas, ensuring a seamless process for individuals seeking employment abroad. Our services cover documentation, application…",
  },
  {
    slug: "super-visa",
    title: "Super Visa",
    body: "Brightway Visa Consultants offer expert guidance for visitor visas, ensuring a smooth application process. Benefit from their knowledge and experience to enhance your chances of…",
  },
  {
    slug: "study-visa",
    title: "Study Visa",
    body: "Brightway Visa Consultants specialize in facilitating Permanent Residency (PR) applications, providing expert guidance and personalized solutions. Navigate the immigration…",
  },
] as const;

// "Our Services Include" — the process capabilities (Our Services page).
export const SERVICES_INCLUDE = [
  {
    title: "Visa Consultation",
    body: "For visa categories that require an interview as part of the application process, we offer specialised interview preparation services. Our consultants will provide valuable insights into what to expect during the interview and offer tips and strategies to help you present yourself confidently and effectively.",
  },
  {
    title: "Visa Application Assistance",
    body: "Navigating the visa application process can be daunting, but our team is here to help. We provide comprehensive assistance with preparing and submitting your visa application, ensuring that all required documents are completed accurately and submitted on time.",
  },
  {
    title: "Documentation Review",
    body: "Before submitting your visa application, it’s crucial to ensure that all documentation is in order and meets the requirements of the relevant immigration authorities. Our consultants will review your documents thoroughly, offering guidance on any additional documentation that may be needed to strengthen your application.",
  },
  {
    title: "Interview Preparation",
    body: "For visa categories that require an interview as part of the application process, we offer specialised interview preparation services. Our consultants will provide valuable insights into what to expect during the interview and offer tips and strategies to help you present yourself confidently and effectively.",
  },
  {
    title: "Follow-up and Updates",
    body: "Once your visa application has been submitted, our team of Best Visa Consultant will continue to monitor its progress and provide regular updates on its status. We will liaise with the immigration authorities on your behalf, addressing any queries or concerns that may arise during the processing period.",
  },
  {
    title: "Post-Visa Services",
    body: "Our commitment to you doesn’t end once your visa is approved. We offer a range of post-visa services, including assistance with travel arrangements, relocation support, and guidance on fulfilling any visa conditions or requirements.",
  },
] as const;

// Home-page intro prose (verbatim).
export const HOME_INTRO = [
  "We guide our clients through the legal requirements and documentation needed to get work permits, permanent residency, visitor visa or study visa with Best Immigration Consultants. We have a great record of providing visas in all over Punjab and specially in Ludhiana. Till now, we have served thousands of visas overseas for education and immigration with best Visa Consultant in Ludhiana.",
  "Our main goal is to offer stress-free services to our clients of visas in Best Immigration Consultants in india. We provide expert guidance, anytime support, and ensure that our client’s immigration goals are achieved.",
] as const;

export const WHY_BRIGHTWAY = {
  heading: "Why Brightway Visa Consultants?",
  body: "There are multiple reasons to cater you in fulfilling your dream of studying abroad with Best Visa Consultants in Ludhiana. Therefore; Brightway visa consultants come up excellent guidance to youngsters in matter of Study, Work or moving abroad. We determine to value and your efforts, time and money which make you sure that you are at right place for working system is memorable.",
  // Shown under Adv. Vikas Kumar on the home director card (client request
  // 2026-08-10: company name here, not the generic agency descriptor).
  agencyLabel: "Brightway Visa Consultants Pvt. Ltd",
  directorQuote:
    "We the Best Visa Consultants in Ludhiana, believe in empowering individuals to achieve their dreams of global mobility. Our customer-centric approach, combined with a wealth of industry knowledge, sets us apart as a reliable partner in your journey toward international opportunities.",
} as const;

export const MISSION = {
  heading: "Mission Statement",
  body: "We are specialized in different categories of immigration to Canada and other type of services including study aboard, visitor, spouse, permanent residency and tourist visas of many countries. With our head office located at Ludhiana, Punjab, India we pride ourselves in our efficiency, professionalism and honesty. We are committed to spending time on your case so as to analyze your conditions and offer you a customized solution which is also the most cost effective.",
} as const;

// ── About page ──────────────────────────────────────────────────────────
export const ABOUT = {
  intro: {
    heading: "Introduction",
    body: [
      "Welcome to Brightway Visa, the best study visa consultants in Ludhiana. Your gateway to seamless immigration solution. We pride ourselves on offering the best visa consulting services tailored to your needs.",
      "BVC is one of the Best Study Visa Consultants in Ludhiana, India.",
    ],
  },
  whyChoose: {
    heading: "Why Choose Brightway Consultant?",
    body: [
      "We guide our clients through the legal requirements and documentation needed to get work permits, permanent residency, visitor visa or study visa with Best Immigration Consultants. We have a great record of providing visas in all over Punjab and specially in Ludhiana. Till now, we have served thousands of visas overseas for education and immigration with best Visa Consultant in Ludhiana.",
      "Our main goal is to offer stress-free services to our clients of visas in Best Immigration Consultants in india. We provide expert guidance, anytime support, and ensure that our client’s immigration goals are achieved.",
      "Our experienced consultant’s will give you the best knowledge of all types of visa. When you enter Best Immigration Consultants in Ludhiana and Punjab your dream of settling and building a career abroad comes true with the Best UK Study Visa Consultants in Ludhiana.",
    ],
  },
  commitment: {
    heading: "Our Commitment to Excellence",
    intro:
      "At Brightway Visa Consultants, excellence is more than a goal; it’s our guiding principle. As the Best UK Study Visa Consultants in Ludhiana, we offer unparalleled service and support, ensuring professionalism, efficiency, and expertise at every step of your visa journey.",
    pillars: [
      {
        title: "Expertise",
        body: "Our team’s wealth of knowledge keeps you informed with accurate and up-to-date advice on immigration laws and regulations.",
      },
      {
        title: "Transparency",
        body: "We conduct business with integrity, providing honest assessments, transparent pricing, and timelines to build trust every step of the way.",
      },
      {
        title: "Continuous Improvement",
        body: "We’re dedicated to innovation, constantly improving our services with new technologies and ongoing training to ensure the best outcomes for you.",
      },
    ],
  },
} as const;

// ── Our Services page intro ─────────────────────────────────────────────
export const SERVICES_PAGE = {
  heading: "Unlocking your world: Ludhiana’s best visa consulting services",
  body: [
    "Welcome to our Brightway Visa Services, the Ludhiana best visa consultants where we outline the comprehensive range of Visa Consulting Services we offer to individuals and businesses alike. As trusted and Best Visa Consultant, we understand the complexities of immigration processes and strive to provide tailored solutions to meet your specific needs. Our team of experienced professionals is dedicated to guide you through every step of the visa application process, ensuring a smooth and hassle-free experience.",
    "Contact Best Visa Consultant today to learn more about how we can assist you with your visa application needs. Let our team of experts help you navigate the complexities of immigration and achieve your goals of travelling, studying, working, or living abroad. If you’re looking for assistance, Ludhiana best visa consultants are here to provide you with the guidance and support you need for a successful visa application process.",
  ],
} as const;

// ── Gallery page ────────────────────────────────────────────────────────
export const GALLERY = {
  eyebrow: "Visa Success Stories",
  heading: "Welcome to Brightway Visa’s Gallery: Ludhiana’s Top Visa Consultants",
  intro:
    "At Bright Way Ludhiana Top Visa Consultants, we’re proud to have helped numerous individuals navigate the complex world of visa applications. Here are some summarized examples highlighting successful cases:",
  blocks: [
    {
      title: "Expertise and Experience",
      body: "Our team of seasoned professionals possesses extensive expertise in visa consultation services. With years of experience and a deep understanding of visa regulations and processes, we ensure smooth and hassle-free visa applications for our clients.",
    },
    {
      title: "Client Success Stories",
      body: "In our gallery, you’ll find glimpses of the success stories of our clients. From securing student visas to work permits and immigration visas, we have helped individuals achieve their dreams of studying, working, and settling abroad.",
    },
    {
      title: "Personalized Assistance",
      body: "We understand that each client’s visa requirements are unique. That’s why we offer personalized assistance tailored to meet individual needs. Our dedicated consultants guide clients through every step of the visa application process, providing expert advice and support.",
    },
    {
      title: "Transparency and Trust",
      body: "At Brightway Visa, transparency and trust are at the core of everything we do. Our gallery reflects our commitment to maintaining the highest standards of integrity and professionalism in visa consultancy.",
    },
    {
      title: "Community Engagement",
      body: "Through various outreach programs and initiatives, we strive to empower and support aspiring individuals in fulfilling their aspirations of international travel and settlement.",
    },
  ],
  outro:
    "Take a virtual tour of our gallery to discover the faces and stories behind Ludhiana’s top visa consultancy firm. From heartwarming testimonials to snapshots of successful visa applications, our gallery offers a glimpse into the transformative journey that awaits you at Brightway Visa. Join the ranks of satisfied individuals who have chosen Brightway Visa as their trusted partner for ludhiana top visa consultants.",
  cta: "For expert guidance and assistance with your visa requirements, get in touch with ludhiana top visa consultants at Brightway Visa today.",
} as const;

// ── Contact page ────────────────────────────────────────────────────────
export const CONTACT = {
  heading: "Top Visa Consultants in Ludhiana",
  body: "Are you looking for reliable visa consultation services in Ludhiana? Look no further! Brightway Visa Consultants is here to cater to all your visa and immigration needs. As the top visa consultants in Ludhiana, we pride ourselves on offering expert guidance and personalized assistance to ensure a smooth and hassle-free visa application process.",
} as const;
