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
              'The independent thinker.',
              'Consultants & agency owners',
              'From a promising introduction to a conversation about what you can build together.',
            ],
            [
              Building2,
              'The local connector.',
              'Realtors & mortgage brokers',
              'Keep the details that help you turn a new introduction into a lasting relationship.',
            ],
            [
              MapPin,
              'The business builder.',
              'Local B2B service providers',
              'Spend less time organizing the cards and more time continuing the conversation.',
            ],
          ].map(([Icon, title, label, text], i) => {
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
                <span className="small">{String(label)}</span>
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
