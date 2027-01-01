import Link from "@/components/SiteLink";
import JsonLd from "@/components/JsonLd";
import SubpageHeader from "@/components/SubpageHeader";
import SubpageFooter from "@/components/SubpageFooter";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { BubbleButton, ImageZoom } from "@/components/RestaurantVisuals";
import { photographyInquiry, photographyInquiryLabel } from "@/lib/photography-inquiry";
import { questions } from "@/lib/faq";
import "./refresh.css";

const path = "/google-business-profile-visual-refresh";
export const metadata = pageMetadata(path);

const includes = [
  ["Complete Profile Optimization", ["Complete and optimize your business profile", "Business information and descriptions", "Service listings and descriptions", "Menu listings and descriptions", "Website and booking links", "Booking information"]],
  ["Ongoing Profile Management", ["Monthly profile maintenance and updates", "Business hours management", "Holiday and special business hours", "Keep business information accurate and current"]],
  ["Customer Engagement & Reputation", ["Monitor customer reviews", "Professionally respond to reviews within 48 hours", "Maintain an active, customer-focused presence"]],
  ["Content & Business Promotion", ["2–5 Google posts every week", "Business announcements and updates", "Promotions and special offers", "Upcoming events", "Showcase products and services"]],
] as const;

export default function VisualRefreshPage() {
  return (
    <div className="lf-subpage lf-refresh-page">
      <JsonLd data={pageSchema(path)} />
      <SubpageHeader activePage="visual-refresh" />
      <main id="main-content" tabIndex={-1}>
        <section className="lf-sub-hero">
          <div className="lf-sub-shell lf-sub-hero__copy">
            <p className="lf-sub-eyebrow">The solution · Denver &amp; Aurora</p>
            <h1>Google Business Profile management <em>in Denver &amp; Aurora.</em></h1>
            <p>You run your business. I’ll take care of your Google Business Profile. One year. Complete management. One affordable price. My 2027 gift to you: a professional half-day photography and video shoot, a $1,500 value, and a 360° Google Street View tour of your interior, both included at no additional cost.</p>
            <div className="lf-sub-actions">
              <BubbleButton href={photographyInquiry}>{photographyInquiryLabel}</BubbleButton>
              <a className="lf-sub-button" href="tel:+13035240591">Call 303-524-0591</a>
            </div>
          </div>
        </section>
        <section id="pricing" className="lf-refresh-section lf-pricing-directory" aria-labelledby="pricing-title">
          <div className="lf-sub-shell lf-refresh-copy" data-rh-reveal>
            <p className="lf-sub-eyebrow">One year. One affordable price.</p>
            <h2 id="pricing-title">$1,000 for the entire year.</h2>
            <p>Equivalent to just $83.33 per month. My 2027 gift to you: a professional half-day photography and video shoot, a $1,500 value, and a 360° Google Street View tour of your interior, both included at no additional cost.</p>
            <div className="lf-sub-actions"><BubbleButton href="/#pricing">See the offer</BubbleButton><a className="lf-sub-button" href="tel:+13035240591">Call or text Nicholas →</a></div>
          </div>
        </section>
        <section id="includes" className="lf-refresh-section">
          <div className="lf-sub-shell" data-rh-reveal>
            <p className="lf-sub-eyebrow">What’s included</p>
            <h2>12 months of complete professional management.</h2>
            <p>You have a business to run. I’ll handle your profile for an entire year, keeping it accurate, active and professionally presented — so you can focus on your customers.</p>
            <p>All applicable services are included, whether you run a restaurant, contracting business, barbershop, auto repair shop or retail business.</p>
            <div className="lf-refresh-includes lf-refresh-includes--four">
              {includes.map(([title, items], i) => (
                <article key={title}><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>
              ))}
            </div>
          </div>
        </section>
        <ImageZoom id="on-location" name="burger" alt="A freshly made burger and onion rings photographed on-site by LocalFirst" eyebrow="$1,500 value · Included at no additional cost" title={<>Your business deserves<br /><em>to stand out.</em></>} after={<>A professional half-day<br />photography and video shoot.</>} copy="A profile only stays active when fresh photos and video go up every week. That’s why I’m including a professional half-day photography and video shoot. It gives me real photos and video of your business, products, services and the details that make you unique to post week after week. I’ll also create a 360° Google Street View tour of your interior, so customers can step inside before they visit. Both are included at no additional cost." />
        <section className="lf-refresh-section">
          <div className="lf-sub-shell lf-refresh-copy" data-rh-reveal>
            <p className="lf-sub-eyebrow">Intent. Opportunity. Conversion.</p>
            <h2>Being found isn’t enough. You need to be chosen.</h2>
            <p>Customers are already actively searching for the products or services you offer. The demand already exists. Your Google Business Profile puts your business in a position to be discovered, evaluated and considered.</p>
            <p>Your photos, videos, reviews and business information shape customers’ first impressions. An outdated or underutilized profile can stand between your business and its next sale.</p>
            <p>I’m Nicholas Molina, founder of LocalFirst. I work with businesses in the Denver and Aurora metro area. Front Range visits are available by arrangement.</p>
            <div className="lf-sub-actions">
              <Link className="lf-sub-button" href="/first-impressions">See local business videos →</Link>
              <Link className="lf-sub-button" href="/about">Meet Nicholas →</Link>
            </div>
          </div>
        </section>
        <section className="lf-refresh-section">
          <div className="lf-sub-shell lf-refresh-copy" data-rh-reveal>
            <p className="lf-sub-eyebrow">Before we get started</p>
            <h2>Questions about the year.</h2>
            <div className="lf-refresh-faq">
              {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>
        <section className="lf-sub-cta">
          <div className="lf-sub-shell" data-rh-reveal>
            <h2>Give them a reason to <em>choose you.</em></h2>
            <p>You take care of your customers. I’ll help you attract more of them. $1,000 for the entire year, with a professional half-day photography and video shoot and a 360° Google Street View tour of your interior included at no additional cost.</p>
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
