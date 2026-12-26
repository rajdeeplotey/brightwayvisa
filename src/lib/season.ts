import { SEASON } from "@/config/season";

const DEV = process.env.NODE_ENV === "development";

/**
 * Runs in <head> before first paint. Pages are built ahead of time, so the
 * date has to be checked in the browser; doing it here means the season never
 * flashes on or off. India has no daylight saving: IST is always UTC+5:30.
 *
 * `?seasonDate=YYYY-MM-DD` is compiled in for `next dev` only.
 */
export const seasonScript = SEASON.on
  ? `(function(){try{
  var day = new Date(Date.now() + 19800000).toISOString().slice(0, 10);${
    DEV
      ? `
  var test = new URLSearchParams(location.search).get('seasonDate');
  if (/^\\d{4}-\\d{2}-\\d{2}$/.test(test)) day = test;`
      : ""
  }
  if (day >= ${JSON.stringify(SEASON.from)} && day <= ${JSON.stringify(SEASON.until)})
    document.documentElement.setAttribute('data-season', '');
}catch(e){}})();`
  : null;

const played = new Set<string>();

/** Has this one-time touch already played during the visit? */
export function hasPlayed(key: string) {
  if (played.has(key)) return true;
  try {
    return sessionStorage.getItem(`bw-season-${key}`) !== null;
  } catch {
    return false; // storage blocked: once per page load
  }
}

export function markPlayed(key: string) {
  played.add(key);
  try {
    sessionStorage.setItem(`bw-season-${key}`, "1");
  } catch {}
}
