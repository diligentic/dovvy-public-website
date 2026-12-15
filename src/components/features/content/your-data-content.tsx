import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { ShieldCheck, FileSpreadsheet, Mail } from 'lucide-react';
export function YourDataContent() {
  return (
    <>
      <div className="policy-list">
        {[
          [
            ShieldCheck,
            'Card photos are temporary.',
            'Images are used during processing and review in your browser. Dovvy does not retain card photos after the review step. Saved contact records are separate.',
          ],
          [
            Mail,
            'AI helps. You decide.',
            'AI helps write your follow-up drafts and receives only what each task needs. Your Google account details and Google Sheets data are not sent to it, and we do not sell your data. You review the extracted details and every draft before anything is saved or sent. Our Privacy Policy lists exactly what is shared.',
          ],
          [
            FileSpreadsheet,
            'Your Google Sheet.',
            'Google Sheets access supports syncing contacts to your Sheet. Our Privacy Policy lists the exact permissions we request.',
          ],
          [
            Mail,
            'Your email. Your decision.',
            'Dovvy does not ask for access to your Gmail. You open a draft in your own email app and decide whether and when to send it.',
          ],
        ].map(([Icon, title, text]) => {
          const ItemIcon = Icon as typeof ShieldCheck;
          return (
            <div key={String(title)}>
              <ItemIcon size={25} />
              <h2>{String(title)}</h2>
              <p>{String(text)}</p>
            </div>
          );
        })}
      </div>
      <div className="prose">
        <h2>Separate places. Separate records.</h2>
        <p>
          Dovvy contact records, a synced Google Sheet, and messages or drafts
          in your email are distinct. Deleting a Dovvy account should not be
          treated as deleting records you keep in Google services.
        </p>
        <h2>Disconnecting Google services</h2>
        <p>
          Review connected permissions in your Google Account’s third-party
          connections settings. Removing access prevents future use of that
          authorization; it does not by itself delete existing Sheets or emails.
        </p>
        <h2>Questions about your data?</h2>
        <p>
          Read our <Link href={ROUTES.PRIVACY}>Privacy Policy</Link> and{' '}
          <Link href={ROUTES.DATA_DELETION}>data deletion information</Link>, or
          use the{' '}
          <Link href={ROUTES.PRIVACY_ENQUIRY}>Privacy enquiry form</Link>.
        </p>
      </div>
    </>
  );
}
