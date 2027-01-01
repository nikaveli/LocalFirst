import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Star } from "lucide-react";
import Link from "@/components/SiteLink";
import SubpageHeader from "@/components/SubpageHeader";
import SubpageFooter from "@/components/SubpageFooter";
import RestaurantHeroVideo from "@/components/RestaurantHeroVideo";
import { BubbleButton, FoodPhoto, ImageZoom } from "@/components/RestaurantVisuals";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { photographyInquiry, photographyInquiryLabel } from "@/lib/photography-inquiry";
import { questions } from "@/lib/faq";

export const metadata = pageMetadata("/");
const textNick = photographyInquiry;
const postsEmbedUrl = "https://www.localmarketingmanager.com/api/local-posts/localfirst-local-posts-widget?objectFit=cover";
// Hidden 2026-12-31: the Local Marketing Manager posts widget reports "no longer active". Set to true once it is reactivated.
const showUpdates = false;
const offerInquiry = `sms:+13035240591?&body=${encodeURIComponent("Hi Nick, I'm interested in the year of Google Business Profile management for $1,000, with the half-day photography and video shoot and 360 Street View tour included.")}`;
const included = [
  { name: "Complete Profile Optimization", items: ["Complete and optimize your business profile", "Business information and descriptions", "Service listings and descriptions", "Menu listings and descriptions", "Website and booking links", "Booking information"] },
  { name: "Ongoing Profile Management", items: ["Monthly profile maintenance and updates", "Business hours management", "Holiday and special business hours", "Keep business information accurate and current"] },
  { name: "Customer Engagement & Reputation", items: ["Monitor customer reviews", "Professionally respond to reviews within 48 hours", "Maintain an active, customer-focused presence"] },
  { name: "Content & Business Promotion", items: ["2–5 Google posts every week", "Business announcements and updates", "Promotions and special offers", "Upcoming events", "Showcase products and services"] },
];

export default function Home() {
  return <div className="restaurant-home" data-restaurant-home>
    <JsonLd data={pageSchema("/")} />
    <SubpageHeader />

    <main id="main-content" tabIndex={-1}>
      <section className="rh-hero" aria-labelledby="hero-title">
        <RestaurantHeroVideo />
        <div className="rh-hero-shade" aria-hidden="true" />
        <div className="rh-hero-copy">
          <p className="rh-eyebrow"><span className="rh-dot" /> For local businesses · Denver &amp; Aurora</p>
          <h1 id="hero-title">How to get more customers<br /><em>in 2027.</em></h1>
          <p className="rh-hero-lede">The customers you’re looking for are already looking for you.</p>
          <p className="rh-hero-detail">Every day, customers actively search Google for the products and services you offer. Many are ready to spend money. Are they choosing your business or your competition? Your Google Business Profile plays a critical role in that decision.</p>
          <div className="rh-actions"><BubbleButton href={textNick}>{photographyInquiryLabel}</BubbleButton><Link href="/#pricing" data-underline-link="">See the solution <ArrowDown size={15} aria-hidden="true" /></Link></div>
        </div>
        <div className="rh-hero-bottom"><span>Google Business Profile management in Denver &amp; Aurora.</span><a href="#reviews" aria-label="Scroll to reviews"><ArrowDown size={20} /></a></div>
      </section>

      <section id="reviews" className="rh-reviews rh-pad" aria-labelledby="reviews-title">
        <div className="rh-shell rh-reviews-layout">
          <header><p className="rh-eyebrow">What businesses are saying</p><h2 id="reviews-title">Good work.<br /><em>In their words.</em></h2><p className="rh-review-source">Selected reviews from the LocalFirst Google profile.</p></header>
          <div className="rh-review-list">
            <article><div className="rh-stars" role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" aria-hidden="true" />)}</div><blockquote>“The tour looks professional and polished, and it instantly upgraded my Google business profile. The team was responsive and delivered the project quickly.”</blockquote><p>Daniel Trujillo <span>Google review · excerpt</span></p></article>
            <article><div className="rh-stars" role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" aria-hidden="true" />)}</div><blockquote>“I highly recommend this service to anyone who is looking to amp up their local business profile on Google.”</blockquote><p>Alice P Ochoa <span>Google review · excerpt</span></p></article>
          </div>
        </div>
      </section>

      <section className="rh-google rh-pad" aria-labelledby="google-title">
        <div className="rh-shell">
          <header className="rh-section-heading" data-rh-reveal><div><p className="rh-eyebrow">The truth about your Google Business Profile</p><h2 id="google-title">Intent. Opportunity.<br /><em>Conversion.</em></h2></div><p>Three fundamental principles of local customer acquisition. They explain why you may be missing out on sales, and what to do about it.</p></header>
          <div className="rh-steps">{[
            ["01 Intent", "Customers are already actively searching for the products or services you offer. The demand already exists."],
            ["02 Opportunity", "Your Google Business Profile puts your business in a position to be discovered, evaluated and considered."],
            ["03 Conversion", "Give potential customers the confidence, trust and compelling reasons to choose your business over your competitors."],
          ].map(([title, copy]) => <article key={title} data-rh-reveal><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
      </section>

      <ImageZoom id="work" name="tacos" alt="Tacos topped with herbs, onion, and sauce, photographed on-site by LocalFirst" eyebrow="The first impression" title={<>Being found isn’t enough.<br /><em>You need to be chosen.</em></>} after={<>The intent already exists.<br />The customers are ready to spend.</>} copy="Your photos, videos, reviews and business information shape customers’ first impressions. An outdated or underutilized profile can stand between your business and its next sale." position="50% 58%" />

      <section className="rh-gallery rh-pad" aria-labelledby="gallery-title">
        <div className="rh-shell">
          <header className="rh-section-heading" data-rh-reveal><div><p className="rh-eyebrow">$1,500 value · Included at no additional cost</p><h2 id="gallery-title">Your business deserves<br /><em>to stand out.</em></h2></div><p>A profile only stays active when fresh photos and video go up every week. That’s why I’m including a professional half-day photography and video shoot, a $1,500 value. It gives me real photos and video of your business, products, services and the details that make you unique to post week after week. I’ll also create a 360° Google Street View tour of your interior, so customers can step inside before they visit. <strong>Both are included at no additional cost.</strong></p></header>
          <div className="rh-photo-grid">
            <figure className="rh-photo rh-photo--wide"><div className="rh-photo-mask" data-parallax="trigger" data-parallax-start="4" data-parallax-end="-4" data-parallax-disable="mobileLandscape"><div className="rh-photo-inner" data-parallax="target"><FoodPhoto name="burger" alt="Toasted burger with golden onion rings on red-and-white checkered paper" /></div></div><figcaption><span>The favorites</span><span>Worth coming back for</span></figcaption></figure>
            <figure className="rh-photo rh-photo--tall"><div className="rh-photo-mask" data-parallax="trigger" data-parallax-start="-4" data-parallax-end="4" data-parallax-disable="mobileLandscape"><div className="rh-photo-inner" data-parallax="target"><FoodPhoto name="steak" alt="Grilled steak with guacamole, lime, and fresh garnishes" position="50% 65%" /></div></div><figcaption><span>The details</span><span>Up close. On location.</span></figcaption></figure>
            <figure className="rh-photo rh-photo--small"><div className="rh-photo-mask" data-parallax="trigger" data-parallax-start="4" data-parallax-end="-4" data-parallax-disable="mobileLandscape"><div className="rh-photo-inner" data-parallax="target"><FoodPhoto name="dessert" alt="Layered dessert topped with cream and a strawberry" position="50% 74%" /></div></div><figcaption><span>The sweet finish</span><span>Save a little room</span></figcaption></figure>
            <figure className="rh-photo rh-photo--last"><div className="rh-photo-mask" data-parallax="trigger" data-parallax-start="-4" data-parallax-end="4" data-parallax-disable="mobileLandscape"><div className="rh-photo-inner" data-parallax="target"><FoodPhoto name="spread" alt="A plate of tacos, rice, beans, lime, and salsa photographed at a local restaurant" /></div></div><figcaption><span>The whole spread</span><span>Give them a reason to visit</span></figcaption></figure>
          </div>
          <div className="rh-gallery-foot"><p>Real businesses. Real visits.<br />Photography by Nick, not a stock library.</p><Link href="/first-impressions" data-underline-link="">Watch my local business visits <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section id="how-it-works" className="rh-process rh-pad" aria-labelledby="process-title">
        <div className="rh-shell"><header className="rh-section-heading" data-rh-reveal><div><p className="rh-eyebrow">The solution</p><h2 id="process-title">You run your business.<br /><em>I’ll take care of your Google Business Profile.</em></h2></div><p>One year. Complete management. One affordable price. You have a business to run. I’ll handle your profile for an entire year, keeping it accurate, active and professionally presented — so you can focus on your customers.</p></header>
          <div className="rh-steps">{[
            ["01", "Accurate.", "I complete and optimize your business profile, then keep your business information, hours, and holiday and special hours accurate and current every month."],
            ["02", "Active.", "2–5 Google posts every week with fresh photos and video, announcements, promotions, special offers and upcoming events. I monitor your reviews and professionally respond within 48 hours."],
            ["03", "Professionally presented.", "Weekly posts need real photos and video, so your year starts with a professional half-day photography and video shoot, a $1,500 value, plus a 360° Google Street View tour of your interior. Both are included at no additional cost."],
          ].map(([number, title, copy]) => <article key={number} data-rh-reveal><span className="rh-step-number">{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
      </section>

      <ImageZoom id="signature" name="shrimp" alt="Close-up of seasoned shrimp over a colorful restaurant dish" eyebrow="$1,500 value · Included at no additional cost" title={<>A professional half-day<br /><em>photography and video shoot.</em></>} after={<>You take care of your customers.<br />I’ll help you attract more of them.</>} copy="Included with your year of management at no additional cost, along with a 360° Google Street View tour of your interior. I showcase your business, products, services and the details that make you unique." dark />

      <section id="pricing" className="rh-pricing rh-pad" aria-labelledby="pricing-title">
        <div className="rh-shell"><header className="rh-section-heading" data-rh-reveal><div><p className="rh-eyebrow">One year. Complete management. One affordable price.</p><h2 id="pricing-title">$1,000 for<br /><em>the entire year.</em></h2></div><p>Equivalent to just $83.33 per month. My 2027 gift to you: a professional half-day photography and video shoot, a $1,500 value, and a 360° Google Street View tour of your interior, both included at no additional cost.</p></header>
          <h3 className="rh-pricing-group-title">12 months of complete professional management</h3>
          <div className="rh-pricing-grid rh-pricing-grid--included">{included.map((group, index) => <article className={`rh-price-card ${index === 3 ? "rh-price-card--featured" : ""}`} key={group.name}>
            <p className="rh-eyebrow">{group.name}</p>
            <ul>{group.items.map(item => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>
          </article>)}</div>
          <p className="rh-pricing-note">All applicable services are included, whether you run a restaurant, contracting business, barbershop, auto repair shop or retail business.</p>
          <div className="rh-holiday" data-rh-reveal>
            <div className="rh-holiday-tag"><span>Half-day photo &amp; video shoot · 360° Street View tour</span><span>My 2027 gift to you</span></div>
            <div className="rh-holiday-body">
              <p className="rh-holiday-price"><span>$</span>1,000 <em>for the entire year.</em></p>
              <p className="rh-holiday-copy"><strong>Your business deserves to stand out.</strong> A profile only stays active when fresh photos and video go up every week. So your year starts with a professional half-day photography and video shoot, a $1,500 value, that gives me real photos and video of your business to post week after week. I’ll also create a 360° Google Street View tour of your interior, so customers can step inside before they visit. <strong>It’s my 2027 gift to you: both are included in your $1,000 year at no additional cost.</strong></p>
              <p className="rh-holiday-fine">Equivalent to just $83.33 per month</p>
              <a className="rh-price-link" href={offerInquiry}>Text Nick about your profile<ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <Link href="/google-business-profile-visual-refresh#includes" data-underline-link="">See full service details <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="about" className="rh-founder rh-pad" aria-labelledby="founder-title">
        <div className="rh-shell rh-founder-grid">
          <figure className="rh-founder-photo"><div className="rh-founder-mask" data-parallax="trigger" data-parallax-start="3" data-parallax-end="-3" data-parallax-disable="mobileLandscape"><div data-parallax="target"><Image src="/media/restaurant-home/nick.webp" alt="Nick Molina, founder and photographer at LocalFirst" width={900} height={1350} sizes="(max-width: 767px) 90vw, 40vw" /></div></div><figcaption>Nick Molina <span>Your photographer. Your point of contact.</span></figcaption></figure>
          <div className="rh-founder-copy" data-rh-reveal><p className="rh-eyebrow">The person behind the camera</p><h2 id="founder-title">I’m Nick.<br /><em>I’ll see you there.</em></h2><p className="rh-founder-lead">I’m local, I manage your profile myself, and I show up in person for your shoot.</p><p>You take care of your customers. I’ll help you attract more of them, with a Google Business Profile that stays accurate, active and professionally presented for the entire year.</p><p>I work in Denver and Aurora. Other Front Range visits are available by arrangement.</p><Link href="/about" data-underline-link="">A little more about me <ArrowUpRight size={16} aria-hidden="true" /></Link><div className="rh-credentials"><span>Google Local Guide · Level 7</span><span>BBB A+ Accredited</span><span>Colorado-based</span></div></div>
        </div>
      </section>

      {showUpdates && <section id="updates" className="rh-updates rh-pad" aria-labelledby="updates-title">
        <div className="rh-shell">
          <header className="rh-section-heading" data-rh-reveal>
            <div><p className="rh-eyebrow">What’s happening</p><h2 id="updates-title">Fresh updates<br /><em>from LocalFirst.</em></h2></div>
            <p>Local business tips, photography, and ideas for keeping your Google Business Profile current.</p>
          </header>
          <div className="rh-posts-embed" data-lenis-prevent>
            <iframe src={postsEmbedUrl} title="LocalFirst local posts" loading="lazy" id="local-posts-iframe" />
          </div>
          <p className="rh-posts-help">Scroll within the posts to explore more. <a href={postsEmbedUrl} target="_blank" rel="noopener noreferrer" data-underline-link="">Open updates in a new tab <ArrowUpRight size={14} aria-hidden="true" /></a></p>
        </div>
      </section>}

      <section id="faqs" className="rh-faq rh-pad" aria-labelledby="faq-title">
        <div className="rh-shell">
          <header className="rh-section-heading" data-rh-reveal>
            <div><p className="rh-eyebrow">Before we get started</p><h2 id="faq-title">A few questions?<br /><em>Start here.</em></h2></div>
            <p>Find answers about Google Business Profile management, photography, and video. Still have a question? <a href={textNick} data-underline-link="">Ask Nick.</a></p>
          </header>
          <div className="rh-faq-list" data-rh-reveal>
            {questions.map(([question, answer], i) => <details key={question} open={i === 0}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="rh-close rh-pad" aria-labelledby="close-title"><div className="rh-shell" data-rh-reveal><p className="rh-eyebrow">The intent already exists. The customers are ready to spend.</p><h2 id="close-title">Give them a reason<br /><em>to choose you.</em></h2><p>One year of complete Google Business Profile management for $1,000, with a professional half-day photography and video shoot — a $1,500 value — and a 360° Google Street View tour of your interior included at no additional cost. It’s my 2027 gift to you. Call or text Nicholas Molina.</p><BubbleButton href={textNick}>{photographyInquiryLabel}</BubbleButton><a className="rh-close-phone" href="tel:+13035240591" data-underline-link="">Or call 303-524-0591</a></div></section>
    </main>

    <SubpageFooter />
  </div>;
}
