import JsonLd from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import Link from "@/components/SiteLink";
import SubpageFooter from "@/components/SubpageFooter";
import SubpageHeader from "@/components/SubpageHeader";

export const metadata = pageMetadata("/privacy");

const EFFECTIVE = "23 November 2026";

export default function PrivacyPage() {
  return (
    <div className="lf-subpage">
      <JsonLd data={pageSchema("/privacy")} />
      <SubpageHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="lf-sub-hero">
          <div className="lf-sub-shell lf-sub-hero__copy">
            <p className="lf-sub-eyebrow">Privacy</p>
            <h1>Privacy policy</h1>
            <p>
              LocalFirst is a one-person business in Denver, Colorado, run by Nicholas Molina.
              This policy covers two separate things: this website, and the software LocalFirst
              uses to manage Google Business Profiles for client businesses.
            </p>
            <p className="lf-legal__date">Effective {EFFECTIVE}</p>
          </div>
        </section>

        <section className="lf-sub-section">
          <div className="lf-sub-shell lf-legal">
            <h2>This website</h2>
            <p>
              This site has no analytics, no cookies, no tracking pixels, and no advertising
              networks. Nothing is set in your browser to recognise you, here or anywhere else.
            </p>
            <p>
              There are no forms. The contact page lists a phone number and an email address;
              choosing either opens your own phone or mail app, so a message reaches Nicholas
              directly rather than through this site.
            </p>
            <p>
              The site is served by Cloudflare, which handles request logs, including visitor IP
              addresses, to deliver pages and block abuse. LocalFirst does not use those logs to
              build a profile of anyone.
            </p>

            <h2>The Google Business Profile tool</h2>
            <p>
              LocalFirst uses its own software to audit and update Google Business Profiles for
              businesses that have hired it. It is not a product anyone else signs up for.
            </p>

            <h3>How access is granted</h3>
            <p>
              The business owner, or LocalFirst acting as a listed manager of the profile, signs
              in with Google and grants the Google Business Profile scope
              (<code>https://www.googleapis.com/auth/business.manage</code>). Access covers only
              the profiles that account manages, and can be withdrawn at any time.
            </p>

            <h3>What it accesses</h3>
            <ul>
              <li>Business information: name, address, phone, hours, categories, attributes, services, menus, and description.</li>
              <li>Photos and videos on the profile.</li>
              <li>Posts, including scheduled and published ones.</li>
              <li>Reviews and replies to reviews.</li>
              <li>Profile performance figures Google reports, such as views and calls.</li>
            </ul>

            <h3>What it is used for</h3>
            <p>
              Only two things: reading the connected profile in order to audit it, and publishing
              updates, posts, photos, videos, and review replies to that same profile. Nothing is
              published without a person reviewing and approving it first.
            </p>

            <h3>What is stored, and where</h3>
            <p>
              A Google sign-in token, a working copy of the profile&rsquo;s own content, and any
              media queued for publication are kept on a private server in the United States.
              Access is limited to Nicholas Molina.
            </p>

            <h3>What never happens</h3>
            <p>
              Information received from Google is not sold, not shared with advertisers or data
              brokers, not used for advertising, and not used to train or improve any artificial
              intelligence or machine-learning model.
            </p>
            <p>
              LocalFirst&rsquo;s use and transfer of information received from Google APIs to any
              other app adheres to the{" "}
              <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener noreferrer" target="_blank">
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>

            <h3>Where AI is involved</h3>
            <p>
              Post wording and the direction for photos and video may be drafted with AI
              assistance, based on the business&rsquo;s own website and profile. A person reviews
              every draft before anything is published, and a client&rsquo;s Google data is not
              used to train any model.
            </p>

            <h3>Removing access and deleting data</h3>
            <p>
              A business can revoke access at{" "}
              <a href="https://myaccount.google.com/permissions" rel="noopener noreferrer" target="_blank">
                myaccount.google.com/permissions
              </a>
              , remove LocalFirst as a manager of the profile, or ask by email. On request, the
              stored sign-in token and the working copy of profile content are deleted within 30
              days. Anything already published stays on the profile, which the business owns.
            </p>

            <h2>Other companies involved</h2>
            <p>
              Cloudflare delivers this website. A hosting provider in the United States runs the
              server. DataForSEO supplies public search and business-listing data about businesses
              and their competitors. None of them receives information obtained from a
              client&rsquo;s Google account.
            </p>

            <h2>Children</h2>
            <p>
              LocalFirst sells to businesses and does not direct this site or its services to
              children, or knowingly collect information from them.
            </p>

            <h2>Changes</h2>
            <p>
              If this policy changes, the effective date above changes with it. Material changes
              affecting a current client will be sent to that client directly.
            </p>

            <h2>Contact</h2>
            <p>
              Nicholas Molina, LocalFirst &middot; 2590 Welton St Ste 200, Denver, CO 80205
              <br />
              <a href="mailto:nick@localfirstonline.com">nick@localfirstonline.com</a> &middot;{" "}
              <a href="tel:+13035240591">303-524-0591</a>
            </p>
            <p>
              See also the <Link href="/terms">terms of service</Link>.
            </p>
          </div>
        </section>
      </main>
      <SubpageFooter />
    </div>
  );
}
