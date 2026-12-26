import { Fraunces } from "next/font/google";
import { SEASON } from "@/config/season";
import { SeasonOnly } from "@/components/season/season-only";
import { SnowCap } from "@/components/season/snow-cap";
import { Holly } from "@/components/season/art";

// The site only loads upright Fraunces. This is its real italic, downloaded by
// the browser only when the greeting line is on the page.
const italic = Fraunces({
  subsets: ["latin"],
  style: "italic",
  display: "swap",
  preload: false,
  axes: ["opsz"],
});

/**
 * Sits between <main> and the footer on every page. season.css drops the line
 * into the empty space under the CTA band when the page ends with one.
 */
export function BeforeFooter() {
  if (!SEASON.on) return null;
  return (
    <SeasonOnly>
      {SEASON.footerLine && SEASON.greeting ? (
        <div className="season-only season-line">
          <div className="season-line-row">
            <s aria-hidden />
            <Holly className="season-holly" />
            <p>
              <em className={italic.className}>{SEASON.greeting}</em>{" "}
              <span>{SEASON.greetingTail}</span>
            </p>
            <Holly className="season-holly season-holly-right" />
            <s aria-hidden />
          </div>
        </div>
      ) : null}
      {SEASON.footerSnow ? (
        <div aria-hidden className="season-only season-footer-snow">
          <SnowCap seed={4} up={7} down={12} inset={-30} taper={0} />
        </div>
      ) : null}
    </SeasonOnly>
  );
}
