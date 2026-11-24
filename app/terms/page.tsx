import JsonLd from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import Link from "@/components/SiteLink";
import SubpageFooter from "@/components/SubpageFooter";
import SubpageHeader from "@/components/SubpageHeader";

export const metadata = pageMetadata("/terms");

const EFFECTIVE = "23 November 2026";

export default function TermsPage() {
  return (
    <div className="lf-subpage">
      <JsonLd data={pageSchema("/terms")} />
      <SubpageHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="lf-sub-hero">
          <div className="lf-sub-shell lf-sub-hero__copy">
            <p className="lf-sub-eyebrow">Terms</p>
            <h1>Terms of service</h1>
            <p>
              LocalFirst is a sole proprietorship in Denver, Colorado, run by Nicholas Molina.
              These terms cover the website and the work LocalFirst does for businesses. What
              each client is actually buying is whatever the two of you agreed in writing.
            </p>
            <p className="lf-legal__date">Effective {EFFECTIVE}</p>
          </div>
        </section>

        <section className="lf-sub-section">
          <div className="lf-sub-shell lf-legal">
            <h2>The work</h2>
            <p>
              LocalFirst offers on-site photography and video, Google Business Profile visual
              refreshes and ongoing profile management, and website design and development. Prices
              and promotions shown on this site are quotes, not offers that bind either side until
              the scope, date, and price are agreed in writing.
            </p>

            <h2>Scheduling and payment</h2>
            <p>
              Shoot dates, deliverables, payment amount, and timing are agreed per job. A monthly
              plan continues only for as long as both sides want it to, and either side can end it
              by saying so. Anything LocalFirst has already delivered or scheduled for the current
              period stays payable.
            </p>

            <h2>What the client provides</h2>
            <p>
              Access to the premises at the agreed time, and someone who can answer questions
              about the business. If a client asks for particular logos, artwork, music, or other
              material to be used, the client confirms it has the right to use it that way.
              LocalFirst relies on that confirmation.
            </p>

            <h2>Photos and video</h2>
            <p>
              LocalFirst retains copyright in the photographs and video it creates, and grants the
              client an unlimited, ongoing right to use them for its own business &mdash; its
              Google Business Profile, website, social accounts, print, and advertising. That right
              does not end if the working relationship does.
            </p>
            <p>
              LocalFirst may show the work in its own portfolio and marketing, including the{" "}
              <Link href="/first-impressions">First Impressions</Link> gallery. A client can ask
              for its work to be left out, or taken down, at any time.
            </p>

            <h2>Google Business Profile work</h2>
            <p>
              The business owns its Google Business Profile. LocalFirst acts as a manager of it,
              with access the owner grants and can withdraw at any time. Google decides what it
              accepts, how it displays it, and how long it takes; it can reject or remove content,
              change its policies, or suspend a profile for reasons outside anyone&rsquo;s control
              here.
            </p>
            <p>
              LocalFirst does not promise any ranking, position, call volume, or revenue. Anyone
              who promises you a Google ranking is guessing.
            </p>

            <h2>This website</h2>
            <p>
              The site is provided as it is. Its text, photographs, and video belong to LocalFirst
              and may not be copied for commercial use without permission.
            </p>

            <h2>Liability</h2>
            <p>
              LocalFirst&rsquo;s total liability for any claim arising from its work is limited to
              the amount the client paid for the work the claim is about. Neither side is liable to
              the other for indirect or consequential loss, including lost profit. Nothing here
              limits liability that cannot be limited by law.
            </p>

            <h2>Governing law</h2>
            <p>
              These terms are governed by the laws of the State of Colorado, and any dispute
              belongs in the state or federal courts sitting in Denver, Colorado.
            </p>

            <h2>Changes</h2>
            <p>
              If these terms change, the effective date above changes with them. The terms that
              apply to a job are the ones in place when it was agreed.
            </p>

            <h2>Contact</h2>
            <p>
              Nicholas Molina, LocalFirst &middot; 2590 Welton St Ste 200, Denver, CO 80205
              <br />
              <a href="mailto:nick.molina@icloud.com">nick.molina@icloud.com</a> &middot;{" "}
              <a href="tel:+13035240591">303-524-0591</a>
            </p>
            <p>
              See also the <Link href="/privacy">privacy policy</Link>.
            </p>
          </div>
        </section>
      </main>
      <SubpageFooter />
    </div>
  );
}
