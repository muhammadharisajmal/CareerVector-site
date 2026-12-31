import Feedback from "./Feedback";
export const metadata = {
  title: "Contact and corrections",
  description:
    "Report a broken link, suggest a correction or ask a question about CareerVector.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <div className="cv-wrap space-y-6">
      <h1>Contact CareerVector</h1>
      <p>
        Found a broken lesson or a detail that needs correcting? Include the
        page address and what you expected to see.
      </p>
      {email && (
        <a className="cv-primary" href={"mailto:" + email}>
          Email privately · {email}
        </a>
      )}
      <Feedback />
      <a
        className="underline text-sky-300"
        href="https://github.com/muhammadharisajmal/CareerVector-site/issues"
      >
        Browse existing feedback on GitHub ↗
      </a>
    </div>
  );
}
