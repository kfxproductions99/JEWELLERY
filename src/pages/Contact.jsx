import SectionReveal from '../components/SectionReveal.jsx';
import ContactForm from '../components/ContactForm.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { WHATSAPP_BASE_URL, WHATSAPP_DISPLAY_NUMBER } from '../lib/whatsapp.js';

/**
 * Contact
 * -------------------------------------------------------------------------
 * Contact form + unbranded Pakistani showroom demo details + WhatsApp CTA.
 */
const mapLink = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Main Boulevard, Gulberg III, Lahore, Pakistan');

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="label">Client Concierge</p>
          <h1>We&apos;d love to assist you.</h1>
          <p>
            Whether you&apos;re ordering a bridal set, requesting ring sizing, or inquiring
            about custom gold weights — reach our concierge directly on WhatsApp or via
            the inquiry form below.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap contact-grid">
          <SectionReveal as="div" direction="up">
            <ContactForm />
          </SectionReveal>

          <SectionReveal as="div" className="contact-info" direction="up" delay={0.1}>
            <dl>
              <div>
                <dt>Showroom Location</dt>
                <dd>Main Boulevard, Gulberg III, Lahore, Pakistan</dd>
              </div>
              <div>
                <dt>WhatsApp &amp; Direct Line</dt>
                <dd>
                  <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">
                    {WHATSAPP_DISPLAY_NUMBER}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:concierge@jewellerydemo.pk">concierge@jewellerydemo.pk</a>
                </dd>
              </div>
            </dl>

            <div style={{ marginBottom: '2rem' }}>
              <WhatsAppButton
                label="Message on WhatsApp"
                sub={WHATSAPP_DISPLAY_NUMBER}
                message="Assalam-o-Alaikum, I have an inquiry regarding your jewellery collection."
              />
            </div>

            <div className="showroom-card">
              <p className="label">Private Appointments</p>
              <h3>Gulberg III Flagship Showroom</h3>
              <p>
                Open Monday – Saturday, 12:00 PM to 9:00 PM PKT. Custom bridal consultations
                and insured nationwide dispatch across Pakistan.
              </p>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ marginTop: '1.25rem' }}
              >
                Open Directions in Maps →
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
