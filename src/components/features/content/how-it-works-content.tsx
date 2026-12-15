import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { SignupLink } from '@/components/common';
import { JOURNEY } from '@/constants/content';
export function HowItWorksContent() {
  return (
    <>
      <div className="notice">
        <strong>
          Dovvy creates drafts. It never sends email automatically.
        </strong>{' '}
        You decide whether a message is appropriate, review it, and send it
        yourself.
      </div>
      <div className="prose">
        <h2>From business card to follow-up</h2>
        <p>
          Capture a card with your camera or upload an image. Dovvy extracts the
          details for you to check before saving. The{' '}
          <Link href={`${ROUTES.HOME}#demo`}>
            interactive example on the home page
          </Link>{' '}
          uses sample information; it does not scan a real card.
        </p>
      </div>
      <ol className="journey-list">
        {JOURNEY.map(([title, text], i) => (
          <li key={title}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="prose">
        <h2>Review and correct a scanned contact</h2>
        <p>
          Automatic extraction and AI-generated summaries can occasionally be
          wrong. Check
          names, email addresses, phone numbers and other details, and make any
          corrections before saving. Add notes to remember your conversation.
        </p>
        <h2>Save contacts to Google Sheets or export them</h2>
        <p>
          Contacts are saved in Dovvy. You can also connect Google Sheets to
          sync them to a spreadsheet, or export contacts to CSV or Excel. Read
          more about{' '}
          <Link href={ROUTES.YOUR_DATA}>your data and Google access</Link>.
        </p>
        <h2>Prepare a follow-up email</h2>
        <p>
          Use the contact details and your notes to create a draft. Review the
          recipient, message and facts, then open it in Gmail or your mail app,
          or copy it. You decide whether and when to send it.
        </p>
      </div>
      <div className="button-row">
        <SignupLink />
        <Link href={ROUTES.PRICING} className="button secondary">
          Explore Pricing
        </Link>
      </div>
    </>
  );
}
