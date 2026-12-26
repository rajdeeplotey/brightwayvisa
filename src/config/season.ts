// The whole festive season in one place. Everything the New Year touches show
// is read from here, so this is the only file to edit.
//
//  - Switch the whole season off:  on: false
//  - Change the last day:          until: "YYYY-MM-DD" (that day still shows)
//
// Dates are days in India (Asia/Kolkata). The visitor's browser checks them on
// every page load, so the season ends by itself without a new deploy.

interface Season {
  on: boolean;
  from: string;
  until: string;
  greeting: string;
  greetingTail: string;
  santa: boolean;
  snow: boolean;
  fireworks: boolean;
  greetingCard: boolean;
  snowOnCards: boolean;
  footerLine: boolean;
  footerSnow: boolean;
}

export const SEASON: Season = {
  on: true,
  from: "2026-12-26",
  until: "2027-01-07",
  // Empty greeting = the bar keeps its everyday look and sentence, and the
  // greeting card and footer line (which are the greeting) do not show.
  greeting: "Happy New Year 2027",
  greetingTail: "from all of us at Brightway",
  santa: true, // flies across the top bar, once per visit
  snow: true, // falls over the home page cover
  fireworks: true, // home page cover, once per visit
  greetingCard: true, // fills the empty place in the home page services
  snowOnCards: true, // rests on the home page service cards
  footerLine: true, // greeting line above the footer
  footerSnow: true, // snow along the footer's top edge
};
