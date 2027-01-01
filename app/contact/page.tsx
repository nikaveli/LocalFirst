import JsonLd from "@/components/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import ContactForm from "@/components/ContactForm";
import SubpageFooter from "@/components/SubpageFooter";
import SubpageHeader from "@/components/SubpageHeader";
import { BubbleButton } from "@/components/RestaurantVisuals";
import { photographyInquiry, photographyInquiryLabel } from "@/lib/photography-inquiry";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <div className="lf-subpage">
      <JsonLd data={pageSchema("/contact")} />
      <SubpageHeader activePage="contact" />
      <main id="main-content" tabIndex={-1}>
        <section className="lf-sub-hero lf-contact-hero">
          <div className="lf-sub-shell lf-sub-hero__copy" data-motion-intro>
            <p className="lf-sub-eyebrow">Contact</p>
            <h1>Contact LocalFirst <em>in Denver &amp; Aurora.</em></h1>
            <p>
              Call or text Nick about a year of complete Google Business Profile management, with a professional half-day photography and video shoot and a 360° Google Street View tour of your interior included at no additional cost. Website services are also available.
              Tell me what your business offers and what you want customers to see.
              Prefer email? The form below opens a draft you can review and send.
            </p>
            <div className="lf-sub-actions">
              <BubbleButton href={photographyInquiry}>{photographyInquiryLabel}</BubbleButton>
              <a className="lf-sub-button" href="tel:+13035240591">Call 303-524-0591</a>
            </div>
          </div>
        </section>

        <section className="lf-contact-main lf-sub-section">
          <div className="lf-sub-shell lf-contact-main__grid">
            <aside className="lf-contact-details" data-motion-group>
              <div>
                <p className="lf-sub-eyebrow">Phone</p>
                <a className="lf-contact-details__lead" href="tel:+13035240591">303-524-0591</a>
                <span>Call or text Nicholas directly.</span>
              </div>
              <div>
                <p className="lf-sub-eyebrow">Email</p>
                <a className="lf-contact-details__email" href="mailto:nick@localfirstonline.com">nick@localfirstonline.com</a>
              </div>
              <div>
                <p className="lf-sub-eyebrow">Service area</p>
                <span>Denver / Aurora metro on-site.<br />Front Range available by arrangement. Colorado only.</span>
              </div>
              <div>
                <p className="lf-sub-eyebrow">Hours</p>
                <span>Monday – Saturday<br />8 AM – 7 PM Mountain Time</span>
              </div>
              <blockquote>You take care of your customers. I’ll help you attract more of them.</blockquote>
            </aside>

            <div className="lf-contact-form-wrap">
              <p className="lf-sub-eyebrow">Send a message</p>
              <h2>Tell me about <em>your business.</em></h2>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SubpageFooter />
    </div>
  );
}
