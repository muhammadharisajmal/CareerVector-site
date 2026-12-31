import Link from "next/link";
export const metadata = {
  title: "About CareerVector and our editorial process",
  description:
    "How CareerVector builds its career guides, exercises and role recommendations.",
  alternates: { canonical: "/about" },
};
export default function About() {
  return (
    <div className="cv-wrap space-y-7">
      <h1>About CareerVector</h1>
      <p className="text-xl">
        CareerVector is an independent learning project maintained by{" "}
        <a
          className="underline text-sky-300"
          href="https://github.com/muhammadharisajmal/CareerVector-site"
        >
          Muhammad Haris Ajmal
        </a>
        . It helps students explore the work behind technology job titles before
        investing in a course.
      </p>
      <section className="cv-panel space-y-4">
        <h2 className="text-xl font-bold text-white">
          Try a role before choosing it
        </h2>
        <p>
          Imagine a student registration system that shows a full course as
          available. A developer might fix the seat counter. An analyst might
          look for a delay between two systems. A designer might make the status
          clearer. The same problem can tell you which kind of work you enjoy.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/compare?a=software-developer&b=systems-analyst"
            className="cv-primary"
          >
            Compare two roles
          </Link>
          <Link href="/quiz" className="cv-action">
            Try the interest quiz
          </Link>
        </div>
      </section>
      <h2 className="text-xl font-bold text-white">How our material is made</h2>
      <p>
        CareerVector uses AI assistance to draft and organize educational
        material. The CareerVector byline identifies the project. Practice
        scenarios use illustrative data. Links to documentation let you check
        technical details directly. We distinguish short practice exercises from
        longer guides and estimate reading time from the text, excluding
        hands-on work.
      </p>
      <p>
        Quiz suggestions use a simple interest rubric. Learning times are
        estimates. Neither predicts hiring outcomes. Where we cite U.S. pay, the
        period and source matter. A national median cannot predict a local
        starting salary.
      </p>
      <h2 className="text-xl font-bold text-white">Corrections and funding</h2>
      <p>
        Lessons are free to read. If advertising is enabled, paid placements are
        labeled separately. To suggest an update, share the page and a source
        through our{" "}
        <Link className="underline text-sky-300" href="/contact">
          feedback page
        </Link>
        .
      </p>
    </div>
  );
}
