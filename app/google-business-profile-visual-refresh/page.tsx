import Link from "@/components/SiteLink";
import JsonLd from "@/components/JsonLd";
import SubpageHeader from "@/components/SubpageHeader";
import SubpageFooter from "@/components/SubpageFooter";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { BubbleButton, ImageZoom } from "@/components/RestaurantVisuals";
import { photographyInquiry, photographyInquiryLabel } from "@/lib/photography-inquiry";
import "./refresh.css";

const path = "/google-business-profile-visual-refresh";
export const metadata = pageMetadata(path);

const includes = [
  ["A 2-hour on-site visit", "I come to your business and photograph it the way it looks today. No studio, no stock images."],
  ["20 edited photos of your space", "Exterior, interior, and the atmosphere a customer walks into."],
  ["Delivery within one week", "You receive the finished files, ready for your Google profile, website, and social media."],
  ["Limited time: 360° Street View tour", "A walkable virtual tour of your space, included with the Visual Refresh while the offer lasts."],
];
const questions = [
  ["Why update a profile I already set up?", "Your business keeps changing. New photos, current hours, and accurate information about what you offer help people decide whether to visit or contact you. A profile created years ago may not show the business you run today."],
  ["What does the Visual Refresh include?", "The one-time package includes a 2-hour on-site shoot and 20 edited photos of your space — exterior, interior, and atmosphere. Delivery is within one week of your shoot, and a 360° Street View tour is included for a limited time."],
  ["Are my dishes, products, or services photographed?", "Not in the Visual Refresh. That package covers your space. Individual products, services, and menu items — signature dishes, daily specials, drinks, and desserts — are photographed in the separate $525 Product & Menu Item shoot. Product and menu photography is a lighting setup, not a walkthrough. I bring lights and build a small shooting area for the items themselves, which is why it’s booked separately."],
  ["How long does the shoot take, and when will I receive the content?", "Plan for 2 hours on-site. You’ll receive your 20 edited photos within one week of your shoot."],
  ["Do you come to my business?", "Yes. I come directly to your business and photograph your space and the details customers want to see before they visit."],
  ["Where do you work?", "LocalFirst serves the Denver and Aurora metro area. Other Front Range visits are available by arrangement. Contact Nicholas with your location to confirm availability."],
  ["Is this a monthly service?", "The Visual Refresh is a one-time service. Monthly profile management starts at $99, and monthly content plans are also available. See the homepage pricing section to compare all options."],
  ["Is this only for restaurants and med spas?", "The refresh is for local businesses that want customers to see what they offer. Restaurants, med spas, salons, shops, and service businesses can all benefit from a current, useful first impression. Tell Nicholas about your business so you can discuss what to capture."],
  ["Will this guarantee higher rankings or more customers?", "No ranking or customer outcome is guaranteed. The goal is to help people who find your business understand what you offer and feel more confident taking the next step."],
  ["How do I get started?", "Call or text Nicholas at 303-524-0591. Share your business name, location, and what you would like to refresh. You can discuss availability, timing, and the details of your visit before booking."],
];

export default function VisualRefreshPage() {
  return (
    <div className="lf-subpage lf-refresh-page">
      <JsonLd data={pageSchema(path)} />
      <SubpageHeader activePage="visual-refresh" />
      <main id="main-content" tabIndex={-1}>
        <section className="lf-sub-hero">
          <div className="lf-sub-shell lf-sub-hero__copy">
            <p className="lf-sub-eyebrow">On-site photography &amp; video · Denver &amp; Aurora</p>
            <h1>Google Business Profile photos <em>in Denver &amp; Aurora.</em></h1>
            <p>People looking for what you sell need a reason to choose you. Does your Google profile show your business today? With a Visual Refresh, I come to you and photograph your space so your Google profile shows the business you run today.</p>
            <div className="lf-sub-actions">
              <BubbleButton href={photographyInquiry}>{photographyInquiryLabel}</BubbleButton>
              <a className="lf-sub-button" href="tel:+13035240591">Call 303-524-0591</a>
            </div>
          </div>
        </section>
        <section id="pricing" className="lf-refresh-section lf-pricing-directory" aria-labelledby="pricing-title">
          <div className="lf-sub-shell lf-refresh-copy" data-rh-reveal>
            <p className="lf-sub-eyebrow">One-time visits &amp; monthly content</p>
            <h2 id="pricing-title">All your options. One place.</h2>
            <p>Compare the Visual Refresh, Business Highlight Reels, the dedicated Product &amp; Menu Item shoot, and monthly plans in our homepage pricing section.</p>
            <div className="lf-sub-actions"><BubbleButton href="/#pricing">See all pricing</BubbleButton><Link href="/#monthly" className="lf-sub-button">Explore monthly plans →</Link></div>
          </div>
        </section>
        <section id="includes" className="lf-refresh-section">
          <div className="lf-sub-shell" data-rh-reveal>
            <p className="lf-sub-eyebrow">What’s included</p>
            <h2>Fresh content. A stronger first impression.</h2>
            <p>A 2-hour on-site shoot. 20 edited photos of your space. Delivery within one week of your shoot.</p>
            <p>The Visual Refresh covers your building and the room customers sit in. Products, services, and menu items are photographed in the separate <Link href="/#pricing" data-underline-link="">$525 Product &amp; Menu Item shoot</Link>.</p>
            <div className="lf-refresh-includes">
              {includes.map(([title, description], i) => (
                <article key={title}><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>
              ))}
            </div>
          </div>
        </section>
        <ImageZoom id="on-location" name="burger" alt="A freshly made burger and onion rings photographed on-site by LocalFirst" eyebrow="On location. On your profile." title={<>Show what makes<br /><em>you worth the visit.</em></>} after={<>A real look.<br />Before they arrive.</>} copy="Your space, photographed on-site. Want your dishes and products shot too? That is the Product &amp; Menu Item shoot." />
        <section className="lf-refresh-section">
          <div className="lf-sub-shell lf-refresh-copy" data-rh-reveal>
            <p className="lf-sub-eyebrow">Local businesses. In person.</p>
            <h2>Your Google profile is more than a listing.</h2>
            <p>Before someone calls, visits, books, or buys, they may be comparing businesses on Google. Show the place itself — the storefront they are looking for, the room they will sit in, the care you put into it.</p>
            <p>Setting up your profile once doesn’t keep it current. Fresh visuals and accurate details help customers see the business you’re working hard to build—not an outdated version of it.</p>
            <p>I’m Nicholas Molina, founder of LocalFirst. I work on-site in the Denver and Aurora metro area. Front Range visits are available by arrangement.</p>
            <div className="lf-sub-actions">
              <Link className="lf-sub-button" href="/first-impressions">See local business videos →</Link>
              <Link className="lf-sub-button" href="/about">Meet Nicholas →</Link>
            </div>
          </div>
        </section>
        <section className="lf-refresh-section">
          <div className="lf-sub-shell lf-refresh-copy" data-rh-reveal>
            <p className="lf-sub-eyebrow">Before your visit</p>
            <h2>Questions about the refresh.</h2>
            <div className="lf-refresh-faq">
              {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>
        <section className="lf-sub-cta">
          <div className="lf-sub-shell" data-rh-reveal>
            <h2>Give them a reason to <em>choose you.</em></h2>
            <p>Tell me what you want to photograph. We’ll plan a shoot that shows your business at its best, with fresh photos for your Google profile, website, and social media.</p>
            <div className="lf-sub-actions">
              <BubbleButton href={photographyInquiry}>{photographyInquiryLabel}</BubbleButton>
              <Link className="lf-sub-button" href="/#pricing">See pricing →</Link>
            </div>
          </div>
        </section>
      </main>
      <SubpageFooter />
    </div>
  );
}
