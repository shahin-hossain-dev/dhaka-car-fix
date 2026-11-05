import { SITE } from "@/lib/constants/site";
import { FEATURED_REVIEW, REVIEWS } from "@/lib/constants/copy";
import { Container, SectionHead } from "./ui";
import { ReviewsCarousel, Stars } from "./reviews-carousel";

const ALL_REVIEWS = [FEATURED_REVIEW, ...REVIEWS];

/** Google wordmark in brand colours. */
function GoogleWordmark() {
  const letters: [string, string][] = [
    ["G", "#4285F4"],
    ["o", "#EA4335"],
    ["o", "#FBBC05"],
    ["g", "#4285F4"],
    ["l", "#34A853"],
    ["e", "#EA4335"],
  ];
  return (
    <span className="text-[34px] leading-none font-medium tracking-tight" aria-label="Google">
      {letters.map(([l, c], i) => (
        <span key={i} style={{ color: c }} aria-hidden>
          {l}
        </span>
      ))}
    </span>
  );
}

export function LandingReviews() {
  const rating = Number(SITE.stats.rating);
  const verdict = rating >= 4.5 ? "Excellent" : rating >= 4 ? "Very good" : "Good";

  return (
    <section aria-labelledby="reviews-heading" className="bg-bone bg-waves-ink relative overflow-hidden py-16 sm:py-24">
      <Container>
        <SectionHead
          id="reviews-heading"
          eyebrow="Testimonials"
          title={
            <>
              Real reviews from <span className="text-primary">Dhaka drivers</span>
            </>
          }
          description="Real feedback from drivers across Dhaka on our battery replacement, mobile mechanic and roadside services."
        />

        <div className="grid items-center gap-8 lg:grid-cols-[220px_1fr] lg:gap-6">
          {/* Rating summary */}
          <a
            href={SITE.address.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center"
          >
            <p className="text-ink text-2xl font-bold tracking-wide uppercase">{verdict}</p>
            <Stars className="mt-2 h-7 w-7" />
            <p className="text-ink mt-2 text-sm">
              Based on <span className="font-bold">{SITE.stats.reviewCount} reviews</span>
            </p>
            <div className="mt-2 transition-transform group-hover:scale-105">
              <GoogleWordmark />
            </div>
          </a>

          <ReviewsCarousel reviews={ALL_REVIEWS} />
        </div>
      </Container>
    </section>
  );
}
