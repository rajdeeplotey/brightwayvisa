// Country-specific visa information for the Services section.
//
// IMPORTANT: eligibility, document checklists and processing times below are
// INDICATIVE — they change with embassy/high-commission policy and depend on
// each applicant's profile. The confirmed checklist and timeline for a given
// case is provided during the free assessment. The `DISCLAIMER` string is
// shown on every category detail page.

export const DISCLAIMER =
  "Requirements, document checklists and processing times are indicative only and change with current embassy / high-commission policy and each applicant’s profile. We confirm the exact checklist and timeline for your case during your free assessment.";

export type CountryInfo = {
  country: string;
  flag: string;
  overview?: string;
  eligibility?: string[];
  documents?: string[];
  processingTime?: string;
  note?: string;
};

export type VisaCategory = {
  slug: string;
  title: string;
  tagline: string;
  /** lucide icon name resolved in the UI */
  icon: string;
  intro: string;
  /** label above the country picker */
  selectorLabel: string;
  countries: CountryInfo[];
};

// Common document set reused across visitor-visa destinations, kept DRY.
const COMMON_VISITOR_DOCS = [
  "Passport valid for at least 6 months with blank pages",
  "Completed visa application form",
  "Recent passport-size photographs (as per embassy specification)",
  "Proof of funds — personal bank statements (usually last 6 months)",
  "Income proof — salary slips / ITRs / business proof",
  "Employment or business documents (leave letter, registration, etc.)",
  "Travel itinerary and confirmed return flight reservation",
  "Accommodation details / invitation letter from host (if any)",
  "Cover letter explaining the purpose of travel and ties to India",
];

export const VISA_CATEGORIES: VisaCategory[] = [
  // ── Visitor Visa ─────────────────────────────────────────────────────
  {
    slug: "visitor-visa",
    title: "Visitor Visa",
    tagline: "Tourism, family visits & short business trips",
    icon: "Luggage",
    intro:
      "A visitor (tourist / business) visa lets you travel abroad for a short stay — tourism, meeting family, or business meetings. Requirements and the mission that processes your file differ by country, so select your destination below to see the visa overview, the documents required as per the embassy / high commission in India, and the estimated processing time from the mission in New Delhi.",
    selectorLabel: "Select your destination country",
    countries: [
      {
        country: "Canada",
        flag: "🇨🇦",
        overview:
          "Temporary Resident Visa (Visitor Visa) for tourism or visiting family. Biometrics are given at a VFS Global centre in India; files are assessed by the High Commission of Canada, New Delhi and IRCC.",
        documents: [
          ...COMMON_VISITOR_DOCS,
          "Completed IMM 5257 form and biometrics (VFS)",
          "Invitation letter from relatives in Canada (if visiting family)",
        ],
        processingTime:
          "Indicative: around 4–8 weeks after biometrics (High Commission of Canada, New Delhi) — varies with season and profile.",
      },
      {
        country: "U.S.A",
        flag: "🇺🇸",
        overview:
          "B-1/B-2 visitor visa for business (B-1) or tourism / visiting family (B-2). Requires a DS-160 and a personal interview at the U.S. Embassy, New Delhi or a U.S. Consulate.",
        documents: [
          "Passport valid for at least 6 months",
          "DS-160 confirmation page and visa fee receipt",
          "Interview appointment confirmation",
          "One recent photograph (as per U.S. specification)",
          "Proof of funds and income (bank statements, ITRs)",
          "Employment / business proof and purpose of travel",
          "Strong evidence of ties to India (family, job, assets)",
          "Invitation / itinerary and prior travel history (if any)",
        ],
        processingTime:
          "Depends on interview appointment availability at the U.S. Embassy, New Delhi / consulates; the visa is generally issued within about a week after a successful interview.",
      },
      {
        country: "United Kingdom",
        flag: "🇬🇧",
        overview:
          "Standard Visitor visa for tourism, visiting family or business. Applied online with biometrics at a VFS Global centre; decided by UK Visas & Immigration.",
        documents: [
          ...COMMON_VISITOR_DOCS,
          "Online application and biometric appointment (VFS)",
          "Sponsor / host documents and accommodation proof (if applicable)",
        ],
        processingTime:
          "Indicative: standard service around 3 weeks; priority services may be available at additional cost.",
      },
      {
        country: "Australia",
        flag: "🇦🇺",
        overview:
          "Visitor visa (subclass 600) for tourism, visiting family or business visitor activities. Applied online through ImmiAccount to the Department of Home Affairs.",
        documents: [
          ...COMMON_VISITOR_DOCS,
          "Online ImmiAccount application",
          "Overseas visitor health cover (recommended)",
        ],
        processingTime:
          "Indicative: typically a few weeks; varies by stream and individual circumstances.",
      },
      {
        country: "New Zealand",
        flag: "🇳🇿",
        overview:
          "Visitor visa for tourism or visiting family, applied online to Immigration New Zealand (INZ).",
        documents: [
          ...COMMON_VISITOR_DOCS,
          "Online INZ application",
          "Sponsorship form from host in New Zealand (if applicable)",
        ],
        processingTime:
          "Indicative: usually a few weeks; varies with application volumes.",
      },
      {
        country: "Europe (Schengen)",
        flag: "🇪🇺",
        overview:
          "Short-stay Schengen visa (Type C) for up to 90 days across the Schengen area. Applied at the embassy / VFS of your main destination country in New Delhi (or the relevant jurisdiction).",
        documents: [
          "Passport valid 3+ months beyond return, with 2 blank pages",
          "Schengen application form and photographs",
          "Travel medical insurance (minimum €30,000 cover)",
          "Confirmed flight reservation and day-by-day itinerary",
          "Accommodation proof (hotel bookings / invitation)",
          "Proof of funds — bank statements and income proof",
          "Employment / business proof and cover letter",
        ],
        processingTime:
          "Indicative: usually decided within 15 calendar days of the appointment; can extend to 30–45 days in some cases.",
      },
    ],
  },

  // ── Student Spouse (Dependent) Visa ──────────────────────────────────
  {
    slug: "student-spouse-visa",
    title: "Student Spouse Visa (Dependent Visa)",
    tagline: "Join your partner who is studying abroad",
    icon: "HeartHandshake",
    intro:
      "If your spouse or partner is studying abroad, a dependent (spouse) visa lets you join them — and in several countries, work while you are there. Rules on eligibility and work rights vary by country and by the partner’s course, so select a country to see what applies.",
    selectorLabel: "Select a country",
    countries: [
      {
        country: "United Kingdom",
        flag: "🇬🇧",
        overview:
          "Dependant partner of a Student visa holder. Generally available where the student is on an eligible course — typically a postgraduate course of 9 months or longer, or a government-sponsored course.",
        eligibility: [
          "Student partner on an eligible (usually postgraduate) course",
          "Genuine and subsisting relationship / marriage",
          "Required maintenance funds held for the dependant",
          "Valid passport and, where required, a TB test certificate",
        ],
        note: "Work rights for dependants depend on the student’s course level.",
      },
      {
        country: "Canada",
        flag: "🇨🇦",
        overview:
          "Spouse or common-law partner of an international student. A Spousal Open Work Permit (SOWP) may be available where the student is enrolled in an eligible programme (recent rules limit SOWP mainly to spouses of students in master’s, doctoral and select professional programmes).",
        eligibility: [
          "Valid marriage / common-law relationship evidence",
          "Student partner enrolled in an eligible programme",
          "Proof of funds to support the family",
          "Passport and, where applicable, medical exam",
        ],
      },
      {
        country: "Australia",
        flag: "🇦🇺",
        overview:
          "Partner included on the student’s subclass 500 visa as a member of the family unit, with work rights subject to conditions.",
        eligibility: [
          "Genuine relationship evidence (marriage / de facto)",
          "Overseas Student Health Cover (OSHC) for the family",
          "Adequate funds for the family unit",
          "Health and character requirements met",
        ],
      },
      {
        country: "New Zealand",
        flag: "🇳🇿",
        overview:
          "Partner of a student visa holder — a partner-based visitor or work visa may be available depending on the student’s level of study.",
        eligibility: [
          "Evidence of a genuine and stable relationship",
          "Student partner in eligible study",
          "Proof of funds and health / character requirements",
        ],
      },
      {
        country: "Finland",
        flag: "🇫🇮",
        overview:
          "Residence permit for a family member of a student residing in Finland.",
        eligibility: [
          "Proof of relationship (marriage / registered partnership)",
          "Sufficient secure means of support",
          "Valid health insurance",
        ],
      },
      {
        country: "Denmark",
        flag: "🇩🇰",
        overview:
          "Residence permit as an accompanying family member of a student in Denmark.",
        eligibility: [
          "Documented relationship with the student",
          "Proof of adequate funds and suitable housing",
          "Valid passport and health insurance",
        ],
      },
    ],
  },

  // ── Permanent Residency ──────────────────────────────────────────────
  {
    slug: "permanent-residency",
    title: "Permanent Residency",
    tagline: "Skilled-worker pathways to settle abroad",
    icon: "Landmark",
    intro:
      "Permanent Residency lets you live, work and settle abroad long-term. We guide skilled applicants through the points-based skilled-worker routes of Australia, New Zealand and Canada — from skills assessment and language testing to the final application.",
    selectorLabel: "Select a country",
    countries: [
      {
        country: "Australia",
        flag: "🇦🇺",
        overview:
          "Points-tested skilled migration — Skilled Independent (189), State Nominated (190) and Skilled Work Regional (491) visas.",
        eligibility: [
          "Occupation on the relevant skilled occupation list",
          "Positive skills assessment from the assessing authority",
          "Competent+ English (IELTS / PTE Academic)",
          "Age, qualifications and work experience points",
          "Expression of Interest (EOI) via SkillSelect, then invitation",
        ],
      },
      {
        country: "New Zealand",
        flag: "🇳🇿",
        overview:
          "Skilled Migrant Category resident visa — a points system rewarding skilled employment, qualifications and experience.",
        eligibility: [
          "Skilled employment or a job offer in New Zealand (typically)",
          "Recognised qualifications and relevant work experience",
          "English language ability",
          "Health and character requirements",
        ],
      },
      {
        country: "Canada",
        flag: "🇨🇦",
        overview:
          "Express Entry (Federal Skilled Worker, Canadian Experience Class, Federal Skilled Trades) and Provincial Nominee Programs (PNP), ranked by the Comprehensive Ranking System (CRS).",
        eligibility: [
          "Educational Credential Assessment (ECA)",
          "Language test — IELTS / CELPIP (English) or TEF (French)",
          "Qualifying skilled work experience",
          "Create an Express Entry profile; higher CRS scores get invited",
        ],
      },
    ],
  },

  // ── Super Visa ───────────────────────────────────────────────────────
  {
    slug: "super-visa",
    title: "Super Visa",
    tagline: "For parents & grandparents — Canada",
    icon: "Users",
    intro:
      "Canada’s Super Visa lets parents and grandparents of Canadian citizens or permanent residents visit for extended periods — a multiple-entry visa valid for up to 10 years, allowing stays of up to 5 years per entry.",
    selectorLabel: "Programme details",
    countries: [
      {
        country: "Canada — Parents & Grandparents",
        flag: "🇨🇦",
        overview:
          "A multiple-entry visa (valid up to 10 years) for parents and grandparents of Canadian citizens or PRs, allowing a stay of up to 5 years at first entry.",
        documents: [
          "Passport and completed application with biometrics (VFS)",
          "Letter of invitation from the child / grandchild in Canada",
          "Proof of the child / grandchild’s Canadian citizenship or PR status",
          "Proof that the host meets the Low Income Cut-Off (LICO) minimum income (e.g. Notice of Assessment)",
          "Written commitment of financial support from the host",
          "Valid Canadian private medical insurance (minimum $100,000 cover, valid at least 1 year)",
          "Upfront medical examination (IME)",
          "Proof of relationship and applicant’s ties to home country",
        ],
        note: "Approval requires the host in Canada to meet the minimum necessary income (LICO) for the household size, and valid medical insurance for the applicant.",
      },
    ],
  },

  // ── Study Abroad (formerly Study Visa) ───────────────────────────────
  {
    slug: "study-abroad",
    title: "Study Abroad",
    tagline: "Universities & colleges across 13 countries",
    icon: "GraduationCap",
    intro:
      "We help students choose the right course and country, secure admission, and prepare a strong study-visa application. Select a destination to see the main eligibility for studying there. General essentials everywhere: a valid passport, an offer / admission letter from a recognised institution, proof of funds, and (for most) an English proficiency test such as IELTS, PTE or TOEFL.",
    selectorLabel: "Select a study destination",
    countries: [
      {
        country: "U.S.A",
        flag: "🇺🇸",
        eligibility: [
          "Admission (I-20) from an SEVP-approved institution",
          "Academic records; SAT/GRE/GMAT where required",
          "English proficiency — TOEFL / IELTS / PTE / Duolingo",
          "Proof of funds and SEVIS fee; F-1 visa interview",
        ],
      },
      {
        country: "United Kingdom",
        flag: "🇬🇧",
        eligibility: [
          "Offer (CAS) from a licensed student sponsor",
          "Academic qualifications for the chosen course",
          "English — IELTS for UKVI / approved SELT",
          "Maintenance funds as per UKVI; TB test where required",
        ],
      },
      {
        country: "Canada",
        flag: "🇨🇦",
        eligibility: [
          "Letter of Acceptance from a Designated Learning Institution",
          "Provincial Attestation Letter (where applicable)",
          "Proof of funds (tuition + living); GIC commonly used",
          "English — IELTS / PTE; strong academic record",
        ],
      },
      {
        country: "Australia",
        flag: "🇦🇺",
        eligibility: [
          "Confirmation of Enrolment (CoE) from a CRICOS provider",
          "Genuine Student (GS) requirement met",
          "English — IELTS / PTE / TOEFL",
          "Proof of funds and Overseas Student Health Cover (OSHC)",
        ],
      },
      {
        country: "New Zealand",
        flag: "🇳🇿",
        eligibility: [
          "Offer of place from an approved institution",
          "Proof of funds for tuition and living costs",
          "English proficiency evidence",
          "Health and character requirements",
        ],
      },
      {
        country: "Finland",
        flag: "🇫🇮",
        eligibility: [
          "Admission to a Finnish higher-education institution",
          "Proof of sufficient funds for living costs",
          "English proficiency for English-taught programmes",
          "Residence permit for studies",
        ],
      },
      {
        country: "Denmark",
        flag: "🇩🇰",
        eligibility: [
          "Admission letter from a Danish institution",
          "Proof of funds / payment of tuition where applicable",
          "English proficiency evidence",
          "Residence permit for studies",
        ],
      },
      {
        country: "Malta",
        flag: "🇲🇹",
        eligibility: [
          "Acceptance from a Maltese institution",
          "Proof of funds and accommodation",
          "English proficiency evidence",
          "Health insurance and study visa / residence permit",
        ],
      },
      {
        country: "Hungary",
        flag: "🇭🇺",
        eligibility: [
          "Admission from a Hungarian university",
          "Proof of funds for tuition and living",
          "English proficiency for English-taught programmes",
          "Residence permit for study purposes",
        ],
      },
      {
        country: "Greece",
        flag: "🇬🇷",
        eligibility: [
          "Acceptance from a Greek institution",
          "Proof of funds and accommodation",
          "English proficiency evidence",
          "National (study) visa / residence permit",
        ],
      },
      {
        country: "Lithuania",
        flag: "🇱🇹",
        eligibility: [
          "Admission from a Lithuanian institution",
          "Proof of sufficient funds",
          "English proficiency evidence",
          "National visa (D) and residence permit",
        ],
      },
      {
        country: "Latvia",
        flag: "🇱🇻",
        eligibility: [
          "Acceptance from a Latvian institution",
          "Proof of funds for studies and living",
          "English proficiency evidence",
          "Long-stay (D) visa / residence permit",
        ],
      },
      {
        country: "Cyprus",
        flag: "🇨🇾",
        eligibility: [
          "Admission from a Cypriot institution",
          "Proof of funds and accommodation",
          "English proficiency evidence",
          "Student visa / residence permit",
        ],
      },
    ],
  },
];

export function getCategory(slug: string): VisaCategory | undefined {
  return VISA_CATEGORIES.find((c) => c.slug === slug);
}
