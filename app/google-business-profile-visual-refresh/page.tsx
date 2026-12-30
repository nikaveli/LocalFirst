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
  ["Complete Profile Optimization", ["Complete and optimize your business profile", "Business information and descriptions", "Service listings and descriptions", "Menu listings and descriptions", "Website and booking links", "Booking information"]],
  ["Ongoing Profile Management", ["Monthly profile maintenance and updates", "Business hours management", "Holiday and special business hours", "Keep business information accurate and current"]],
  ["Customer Engagement & Reputation", ["Monitor customer reviews", "Professionally respond to reviews within 48 hours", "Maintain an active, customer-focused presence"]],
  ["Content & Business Promotion", ["2–5 Google posts every week", "Business announcements and updates", "Promotions and special offers", "Upcoming events", "Showcase products and services"]],
] as const;
const questions = [
  ["Why does my Google Business Profile matter?", "Every day, customers actively search Google for the products and services you offer. Many are ready to spend money. Your photos, videos, reviews and business information shape their first impressions. An outdated or underutilized profile can stand between your business and its next sale."],
  ["What does the year of management include?", "12 months of complete professional management in four areas: complete profile optimization, ongoing profile management, customer engagement and reputation, and content and business promotion. A professional half-day photography and video shoot is also included."],
  ["What is the photography and video shoot?", "A professional half-day photography and video shoot to showcase your business, products, services and the details that make you unique. It is a $1,500 value, included at no additional cost."],
  ["How much does it cost?", "$1,000 for the entire year. That is equivalent to just $83.33 per month, and the half-day photography and video shoot is included at no additional cost."],
  ["How often do you post to my profile?", "2–5 Google posts every week: business announcements and updates, promotions and special offers, upcoming events, and posts that showcase your products and services."],
  ["Do you respond to my reviews?", "Yes. I monitor your customer reviews and professionally respond within 48 hours."],
  ["Do you keep my hours and business information current?", "Yes. Monthly profile maintenance covers your business hours, holiday and special business hours, and keeping your business information accurate and current."],
  ["Is this only for restaurants?", "No. All applicable services are included, whether you run a restaurant, contracting business, barbershop, auto repair shop or retail business."],
  ["Where do you work?", "LocalFirst serves the Denver and Aurora metro area. Other Front Range visits are available by arrangement. Contact Nicholas with your location to confirm availability."],
  ["Will this guarantee higher rankings or more customers?", "No ranking or customer outcome is guaranteed. The goal is to give people who find your business the confidence, trust and compelling reasons to choose you."],
  ["How do I get started?", "Call or text Nicholas Molina at 303-524-0591. Share your business name and location, and we’ll talk through your profile before you decide."],
];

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
            <p>You run your business. I’ll take care of your Google Business Profile. One year. Complete management. One affordable price. A professional half-day photography and video shoot, a $1,500 value, is included at no additional cost.</p>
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
            <p>Equivalent to just $83.33 per month. A professional half-day photography and video shoot, a $1,500 value, is included at no additional cost.</p>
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
        <ImageZoom id="on-location" name="burger" alt="A freshly made burger and onion rings photographed on-site by LocalFirst" eyebrow="$1,500 value · Included at no additional cost" title={<>Your business deserves<br /><em>to stand out.</em></>} after={<>A professional half-day<br />photography and video shoot.</>} copy="I’m including a professional half-day photography and video shoot to showcase your business, products, services and the details that make you unique. Give customers confidence and compelling reasons to choose you." />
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
            <p>You take care of your customers. I’ll help you attract more of them. $1,000 for the entire year, with a professional half-day photography and video shoot included at no additional cost.</p>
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
