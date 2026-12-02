export function PrivacyCollection() {
  return (
    <>
      <p>{'Effective date: November 30, 2026'}</p>
      <p>
        {
          'Dovvy is operated by Diligentic Infotech Canada Inc. ("we", "us"). This policy covers the Dovvy website (https://dovvy.ca) and app (https://app.dovvy.ca). Dovvy turns business cards into contact records and helps you prepare follow-up emails. This policy explains what we collect, how we use and share it, and your choices.'
        }
      </p>
      <p>
        {'Contact: '}
        <a href="mailto:support@dovvy.ca">{'support@dovvy.ca'}</a>
      </p>
      <h2>{'1. Information we collect'}</h2>
      <p>
        <strong>{'Account information.'}</strong>
        {
          ' Name, username, email address, password (stored as a hash, if you use password sign-in), profile settings, and session information such as IP address and browser type. If you sign in with Google, also your profile picture link and Google account identifier.'
        }
      </p>
      <p>
        <strong>{'Business card and contact information.'}</strong>
        {
          ' Card images you capture or upload (see section 3), text and QR data extracted from them, names, job titles, companies, email addresses, phone numbers, websites, addresses, links, notes you write, and AI-generated company and person summaries.'
        }
      </p>
      <p>
        <strong>{'Outreach information.'}</strong>
        {
          ' The instructions you write and the contacts you select to generate email drafts, the drafts generated, and how many drafts you have created.'
        }
      </p>
      <p>
        <strong>{'Billing information.'}</strong>
        {
          ' Subscription status, usage counts, and invoice references. Our payment processor collects and processes your payment card details. We do not store full card numbers.'
        }
      </p>
      <p>
        <strong>{'Support enquiries.'}</strong>
        {' Your name, email, topic, and message.'}
      </p>
      <p>
        <strong>{'Technical logs.'}</strong>
        {
          ' Our servers record your IP address, the web addresses requested, and errors. These records can include email addresses, temporary sign-in codes, and contact names and companies.'
        }
      </p>
      <h2>{'2. How we use information'}</h2>
      <p>
        {
          'We use it to provide the service you ask for: reading cards, saving and exporting contacts, generating company and person summaries, writing drafts, syncing with Google, managing your account and subscription, sending account emails, providing support, preventing abuse, and meeting legal obligations.'
        }
      </p>
      <p>
        {
          'We do not sell personal information and we do not use it for advertising.'
        }
      </p>
      <h2>{'3. Card images and AI processing'}</h2>
      <p>
        {
          'Card images are held in server memory while their contents are extracted. We do not save the images on our servers. We do save the extracted text and contact data.'
        }
      </p>
      <p>
        {
          'We use a third-party AI service for the tasks below and send it the content each one needs:'
        }
      </p>
      <ul>
        <li>{'reading a card: the card images and QR data;'}</li>
        <li>
          {
            "company summaries: company details and public text from the contact's website, which our server retrieves;"
          }
        </li>
        <li>
          {
            "person summaries and suggested profile links: the contact's name, company, job title, city, and email address;"
          }
        </li>
        <li>
          {
            'email drafts: your instructions and the details of the contacts you select, which can include your notes.'
          }
        </li>
      </ul>
      <p>
        {
          'We do not send your Google account profile or data read from your Google spreadsheet to that AI service.'
        }
      </p>
      <p>
        {
          'AI output can be wrong or incomplete. Review it before you rely on it.'
        }
      </p>
    </>
  );
}
