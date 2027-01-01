import Link from "next/link";
import { slots, analytics } from "@/config/publishing";
export const metadata = {
  title: "Privacy and cookies",
  description:
    "How CareerVector handles saved plans, optional measurement, advertising and feedback.",
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return (
    <div className="cv-wrap space-y-5">
      <h1>Privacy and cookies</h1>
      <p>Updated January 1, 2027 · CareerVector</p>
      <div className="cv-panel">
        Google Analytics {analytics ? "requires your opt-in" : "is off"}.
        Advertising{" "}
        {slots.guides || slots.articles
          ? "is enabled on selected lessons, subject to consent settings"
          : "is off"}
        .
      </div>
      <h2>Browsing and saved plans</h2>
      <p>
        You can use CareerVector without registering. Our hosting provider,{" "}
        <a href="https://vercel.com/legal/privacy-policy">Vercel</a>, may
        process network addresses, device and browser information, requested
        pages and timestamps to deliver and secure the service. Provider
        retention rules apply.
      </p>
      <p>
        Bookmarks and completed steps stay in local storage in this browser
        until you remove them or clear site data. Quiz selections stay in page
        memory. Comparison links include the selected role names, so they may
        appear in browser history and server logs.
      </p>
      <h2>Optional analytics</h2>
      <p>
        When enabled, Google Analytics loads only after you choose to allow
        analytics. It may use first-party cookies and process page views,
        identifiers and device information to show us how visitors use lessons.
        Change your choice in the footer when analytics is available. Your
        choice is saved locally. Clearing site data also clears saved progress.
      </p>
      <h2>Advertising and third parties</h2>
      <p>
        When advertising is active, third-party vendors including Google may use
        cookies, web beacons, IP addresses and other identifiers to deliver and
        measure ads. Advertising cookies may let Google and its partners
        personalize ads using visits to this site and other websites. Where
        applicable, use the consent provider’s privacy controls to change or
        withdraw permission. Analytics permission is separate.
      </p>
      <p>
        A resource marked as an affiliate link may include a referral code.
        The provider may record a referral when you follow it and CareerVector may earn a commission.
        No personal information from your study notes is added to those links.
      </p>
      <p>
        Read{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          how Google uses partner data
        </a>
        , manage personalization in{" "}
        <a href="https://myadcenter.google.com/">My Ad Center</a> or visit{" "}
        <a href="https://www.aboutads.info/choices/">
          industry opt-out choices
        </a>
        .
      </p>
      <h2>Feedback and external sites</h2>
      <p>
        Opening a feedback draft passes its text to GitHub in the URL. Posting
        makes it public. Avoid personal information. External resources follow
        their own privacy policies. For a privacy inquiry, use the{" "}
        <Link href="/contact">contact page</Link> to request a private channel
        without disclosing sensitive details.
      </p>
    </div>
  );
}
