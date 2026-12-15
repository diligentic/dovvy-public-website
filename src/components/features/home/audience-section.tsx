import { BriefcaseBusiness, Building2, MapPin } from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
export function AudienceSection() {
  return (
    <section className="section audience-section">
      <div className="container">
        <Reveal className="section-heading centered">
          <Eyebrow>FOR PEOPLE WHO BUILD THROUGH PEOPLE</Eyebrow>
          <h2>
            Your next opportunity
            <br />
            starts with a conversation.
          </h2>
          <p>
            Built for independent professionals and owner-operated businesses
            <br />
            whose next client, customer, or referral starts with a real
            connection.
          </p>
        </Reveal>
        <div className="audience-grid">
          {[
            [
              BriefcaseBusiness,
              'Consultants & agency owners',
              'Keep context for your next client conversation.',
            ],
            [
              Building2,
              'Realtors & mortgage brokers',
              'Remember the details behind a new referral or introduction.',
            ],
            [
              MapPin,
              'Local B2B service providers',
              'Organize contacts from local events and follow up on your terms.',
            ],
          ].map(([Icon, title, text], i) => {
            const ItemIcon = Icon as typeof BriefcaseBusiness;
            return (
              <Reveal
                className={`audience-item audience-${i}`}
                key={String(title)}
              >
                <div className="audience-illustration">
                  <ItemIcon size={49} strokeWidth={1.1} />
                  <span className="audience-orbit" />
                  <span className="audience-orbit second" />
                </div>
                <h3>{String(title)}</h3>
                <p>{String(text)}</p>
              </Reveal>
            );
          })}
        </div>
        <p className="audience-note">
          Starting with professionals and small businesses in Canada. Built
          around one shared workflow.
        </p>
      </div>
    </section>
  );
}
