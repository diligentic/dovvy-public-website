// Text mirrors legal/*.md. Update both together.
export function PrivacyPolicy() {
  return (
    <div className="prose">
      <p>{"Effective date: November 30, 2026"}</p>
      <p>{"Dovvy is operated by Diligentic Infotech Canada Inc. (\"we\", \"us\"). This policy covers the Dovvy website (https://dovvy.ca) and app (https://app.dovvy.ca). Dovvy turns business cards into contact records and helps you prepare follow-up emails. This policy explains what we collect, how we use and share it, and your choices."}</p>
      <p>{"Contact: "}<a href="mailto:support@dovvy.ca">{"support@dovvy.ca"}</a></p>
      <h2>{"1. Information we collect"}</h2>
      <p><strong>{"Account information."}</strong>{" Name, username, email address, password (stored as a hash, if you use password sign-in), profile settings, and session information such as IP address and browser type. If you sign in with Google, also your profile picture link and Google account identifier."}</p>
      <p><strong>{"Business card and contact information."}</strong>{" Card images you capture or upload (see section 3), text and QR data extracted from them, names, job titles, companies, email addresses, phone numbers, websites, addresses, links, notes you write, and AI-generated company and person summaries."}</p>
      <p><strong>{"Outreach information."}</strong>{" The instructions you write and the contacts you select to generate email drafts, the drafts generated, and how many drafts you have created."}</p>
      <p><strong>{"Billing information."}</strong>{" Subscription status, usage counts, and invoice references. Our payment processor collects and processes your payment card details. We do not store full card numbers."}</p>
      <p><strong>{"Support enquiries."}</strong>{" Your name, email, topic, and message."}</p>
      <p><strong>{"Technical logs."}</strong>{" Our servers record your IP address, the web addresses requested, and errors. These records can include email addresses, temporary sign-in codes, and contact names and companies."}</p>
      <h2>{"2. How we use information"}</h2>
      <p>{"We use it to provide the service you ask for: reading cards, saving and exporting contacts, generating company and person summaries, writing drafts, syncing with Google, managing your account and subscription, sending account emails, providing support, preventing abuse, and meeting legal obligations."}</p>
      <p>{"We do not sell personal information and we do not use it for advertising."}</p>
      <h2>{"3. Card images and AI processing"}</h2>
      <p>{"Card images are held in server memory while their contents are extracted. We do not save the images on our servers. We do save the extracted text and contact data."}</p>
      <p>{"We use a third-party AI service for the tasks below and send it the content each one needs:"}</p>
      <ul><li>{"reading a card: the card images and QR data;"}</li><li>{"company summaries: company details and public text from the contact's website, which our server retrieves;"}</li><li>{"person summaries and suggested profile links: the contact's name, company, job title, city, and email address;"}</li><li>{"email drafts: your instructions and the details of the contacts you select, which can include your notes."}</li></ul>
      <p>{"We do not send your Google account profile or data read from your Google spreadsheet to that AI service."}</p>
      <p>{"AI output can be wrong or incomplete. Review it before you rely on it."}</p>
      <h2>{"4. Google user data"}</h2>
      <p>{"Using Google is optional. You can sign up with an email address and password instead. Google Drive permission is requested only if you connect Google Sheets. We request only these permissions:"}</p>
      <table className="scan-table"><thead><tr><th scope="col">{"Permission"}</th><th scope="col">{"What Dovvy does with it"}</th></tr></thead><tbody><tr><td>{"openid, userinfo.email, userinfo.profile"}</td><td>{"Signs you in and identifies your account using your name, email address, profile picture, and Google account identifier."}</td></tr><tr><td>{"drive.file"}</td><td>{"Creates a spreadsheet for your contacts in your Google Drive. Dovvy reads its rows to display contacts, check for duplicates and maintain headers, and writes contact rows and formatting. It cannot see your other Drive files."}</td></tr></tbody></table>
      <p>{"Dovvy no longer requests any Gmail permission and does not read, create, or send email in your Gmail account. If you connected an earlier version of Dovvy, a Gmail permission may still be listed in your Google Account until you revoke it. When you choose to open a draft in Gmail or your mail app, the recipient, subject, and message are passed to that app through your browser."}</p>
      <p><strong>{"Storage and protection."}</strong>{" We store Google authorization tokens, the permissions you granted, and the ID, web address, and name of your linked spreadsheet. Data is encrypted in transit. Long-lived (refresh) tokens are encrypted in our database."}</p>
      <p><strong>{"Sharing."}</strong>{" We transfer Google user data to others only: with your consent, as needed to provide or improve the features you see in Dovvy (our hosting providers; our email delivery provider, which receives your name and email address to send account emails; and our payment processor, which receives your account email address if you start a paid subscription); to comply with law; for security purposes; or as part of a merger, acquisition, or sale of assets after getting your explicit consent."}</p>
      <p><strong>{"Limited Use."}</strong>{" Dovvy's use and transfer of information received from Google APIs to any other app will adhere to the "}<a href="https://developers.google.com/terms/api-services-user-data-policy">{"Google API Services User Data Policy"}</a>{", including the Limited Use requirements."}</p>
      <p>{"We use Google user data only to provide or improve the features you see in Dovvy, apart from the security and legal purposes described here. In particular, we do not use Google user data for advertising, we do not sell it, and we do not use Google Workspace data to develop, improve, or train generalized AI or machine learning models. People do not read it unless you give permission for specific data (for example, when you ask us for support), it is necessary for security or to comply with law, or it is aggregated and anonymized for internal operations."}</p>
      <p><strong>{"Disconnecting."}</strong>{" You can revoke Dovvy's access at "}<a href="https://myaccount.google.com/permissions">{"https://myaccount.google.com/permissions"}</a>{". There is no disconnect button inside Dovvy. Revoking stops further access but does not delete what we already hold."}</p>
      <p><strong>{"Keeping and deleting Google data."}</strong>{" We keep your Google sign-in details, tokens, and spreadsheet details while your account is open. To have them deleted, email "}<a href="mailto:support@dovvy.ca">{"support@dovvy.ca"}</a>{". We delete them within 30 days; section 6 explains logs and backups. Spreadsheets in your Google account stay there until you delete them. Contacts saved in Dovvy remain until you ask us to delete them or your account."}</p>
      <h2>{"5. Who we share information with"}</h2>
      <table className="scan-table"><thead><tr><th scope="col">{"Provider"}</th><th scope="col">{"Purpose"}</th></tr></thead><tbody><tr><td>{"Google"}</td><td>{"Sign-in and Google Sheets features, if you use them"}</td></tr><tr><td>{"AI service provider"}</td><td>{"Reading cards, summaries, and email drafts"}</td></tr><tr><td>{"Payment processor"}</td><td>{"Payments and subscriptions"}</td></tr><tr><td>{"Email delivery provider"}</td><td>{"Account and security emails"}</td></tr><tr><td>{"Cloud hosting providers"}</td><td>{"Running the website, application, and database"}</td></tr><tr><td>{"Website service providers"}</td><td>{"Fonts and passing website enquiries to us"}</td></tr></tbody></table>
      <p>{"We may also disclose information when the law requires it, to protect rights and safety, or in a business sale or reorganization, subject to applicable law. Section 4 sets stricter limits for Google user data."}</p>
      <p>{"These providers may collect, use, or store information outside Canada, including in the United States and other countries where they operate, for the purposes in the table. It may be accessible to courts, law enforcement, and security authorities there. Email "}<a href="mailto:support@dovvy.ca">{"support@dovvy.ca"}</a>{" for information about our policies on service providers outside Canada."}</p>
      <h2>{"6. Retention and deletion"}</h2>
      <p>{"We keep account and contact data while your account is open. If you ask us to delete your account, we delete it from our active database within 30 days. Application log files are deleted after 30 days. Other server logs currently have no automatic deletion date, and they and any backups may still hold information after your account is deleted. We may keep limited billing and legal records for as long as the law requires."}</p>
      <p>{"To request deletion, email "}<a href="mailto:support@dovvy.ca">{"support@dovvy.ca"}</a>{". If you have an account, use its email address if you can. You do not need an account to ask us to delete information about you. We may ask for details to confirm your identity and find your records. We handle requests manually; there is no delete button in the app. Cancelling a paid plan does not delete your account. Deleting your account also stops billing: we cancel any paid plan when we delete the account."}</p>
      <h2>{"7. Security"}</h2>
      <p>{"We use safeguards such as encryption in transit, password hashing, and access controls. No system is completely secure. If a breach creates a real risk of significant harm, we will notify affected people and regulators as the law requires."}</p>
      <h2>{"8. Cookies and browser storage"}</h2>
      <p>{"We use cookies and browser storage to keep you signed in, complete Google sign-in, and remember preferences. The app may keep pages and images in your browser cache. We do not use advertising or third-party analytics trackers. Our website loads fonts from a third-party service, which receives your IP address and browser details when it does."}</p>
      <h2>{"9. Your rights"}</h2>
      <p>{"You may ask to access, correct, export, or delete your personal information, or withdraw consent. Email "}<a href="mailto:support@dovvy.ca">{"support@dovvy.ca"}</a>{". We respond within the time the law requires. If you withdraw consent for information that a feature or your account needs, we may not be able to keep providing it. You may also complain to the Office of the Information and Privacy Commissioner of Alberta or the Office of the Privacy Commissioner of Canada."}</p>
      <h2>{"10. People whose cards are scanned"}</h2>
      <p>{"If a Dovvy user scanned your card or saved your details, we may hold them as described above, including AI processing and summaries (section 3). The user may also have copied them to their own Google spreadsheet, files, or email. To ask for access, correction, or deletion in Dovvy, email "}<a href="mailto:support@dovvy.ca">{"support@dovvy.ca"}</a>{". We cannot delete copies a user keeps outside Dovvy. We may pass your request to the user who saved your details so they can handle their copies. Users are responsible for having the consent or other legal authority needed to collect and use their contacts' information, including for AI summaries and outreach."}</p>
      <h2>{"11. Children"}</h2>
      <p>{"Dovvy is for people aged 18 or older."}</p>
      <h2>{"12. Changes"}</h2>
      <p>{"We may update this policy at any time. We post the new version here with a new effective date. Where the law requires your consent, including before we use Google user data in a new way, we will ask for it first."}</p>
    </div>
  );
}
export function TermsOfService() {
  return (
    <div className="prose">
      <p>{"Effective date: November 30, 2026"}</p>
      <p>{"These terms are an agreement between you and Diligentic Infotech Canada Inc. (\"we\", \"us\"), for your use of Dovvy, including https://dovvy.ca and https://app.dovvy.ca. By creating an account or using Dovvy, you agree to them. If you use Dovvy for a business, you confirm you can bind it."}</p>
      <h2>{"1. The service"}</h2>
      <p>{"Dovvy reads business cards, stores contact records, exports and syncs contacts, and helps you draft follow-up emails. It needs an internet connection. Features may change."}</p>
      <h2>{"2. Your account"}</h2>
      <p>{"You must be at least 18. Give accurate information, keep your credentials secure, and tell us promptly about unauthorized use. You are responsible for activity under your account."}</p>
      <h2>{"3. Plans, billing, and cancellation"}</h2>
      <ul><li>{"Dovvy offers a Free plan and a paid monthly plan. Prices, scan and draft allowances, and recipient limits are those shown on the pricing page and, for the paid plan, at checkout when you subscribe."}</li><li>{"The paid plan renews monthly until cancelled. Prices are in Canadian dollars; GST and other applicable taxes are extra."}</li><li>{"Payments are processed by a third-party payment processor."}</li><li>{"You can cancel at any time through the billing portal. Cancellation takes effect at the end of the current billing period, after which your account moves to the Free plan."}</li><li>{"Unused paid plan allowances do not roll over to the next billing period. Free plan allowances are for the life of the account and do not reset."}</li><li>{"Payments are non-refundable except as section 9 states or the law requires."}</li><li>{"We may change prices. If we do, we will email paying customers before the new price applies to them. A new price does not apply to a period you have already paid for."}</li></ul>
      <h2>{"4. Your content and responsibilities"}</h2>
      <p>{"You keep your rights in the content you provide. You allow us to host and process it only to run, secure, and support Dovvy."}</p>
      <p>{"You confirm that you have the right to collect and use the contact information you add. You are responsible for complying with privacy and anti-spam laws, including Canada's Anti-Spam Legislation (CASL): having consent where required, including your identification and contact details and a working unsubscribe method in each commercial message, and honouring unsubscribe requests. You must also respond to lawful access, correction, and deletion requests about contacts you keep, including copies outside Dovvy. If someone asks us about their details, we may pass the request to you, and we may correct or delete the record in Dovvy as the law requires. Dovvy does not make your outreach compliant."}</p>
      <h2>{"5. AI features"}</h2>
      <p>{"Extracted details, summaries, suggested profiles, and drafts are generated automatically and may be inaccurate. Check them before saving or sending. You decide what to send and to whom."}</p>
      <h2>{"6. Acceptable use"}</h2>
      <p>{"Do not use Dovvy to break the law, send spam or harassing messages, collect information without consent or other legal authority where the law requires it, upload malicious files or sensitive data such as government ID or payment card numbers, bypass limits or security, scrape or reverse engineer the service except as law permits, or resell it without our written permission."}</p>
      <h2>{"7. Google and other third-party services"}</h2>
      <p>{"Google connections are optional and subject to Google's terms. Our handling of Google data is described in the "}<a href="https://dovvy.ca/privacy">{"Privacy Policy"}</a>{". We are not responsible for third-party services."}</p>
      <h2>{"8. Our property"}</h2>
      <p>{"Dovvy, including its software and branding, belongs to us or our licensors. We give you a limited, non-exclusive, non-transferable right to use it under these terms."}</p>
      <h2>{"9. Suspension and termination"}</h2>
      <p>{"You may stop using Dovvy at any time. To delete your account, email "}<a href="mailto:support@dovvy.ca">{"support@dovvy.ca"}</a>{" from your account address; cancelling a paid plan does not delete it. Deleting your account also stops billing: we cancel any paid plan when we delete the account. We may suspend or end access if you breach these terms, create legal or security risk, or fail to pay. Where reasonable, we will give notice and a chance to export your contacts."}</p>
      <p>{"If we discontinue Dovvy, we will refund any prepaid amount for the unused period."}</p>
      <h2>{"10. Disclaimers"}</h2>
      <p>{"To the extent the law allows, Dovvy is provided \"as is\" and \"as available\", without warranties of any kind, including fitness for a particular purpose, accuracy, or uninterrupted operation."}</p>
      <h2>{"11. Limitation of liability"}</h2>
      <p>{"To the extent the law allows, we are not liable for indirect, special, incidental, or consequential damages, or lost profits, revenue, data, or opportunities. Our total liability for all claims is limited to the greater of the amount you paid us in the 12 months before the event and C$100."}</p>
      <h2>{"12. Indemnity"}</h2>
      <p>{"If you use Dovvy for business, you will indemnify us against third-party claims arising from your content, your outreach, or your breach of these terms or the law."}</p>
      <h2>{"13. Governing law"}</h2>
      <p>{"The laws of Alberta and the federal laws of Canada that apply there govern these terms. The courts of Alberta have jurisdiction. This does not remove consumer protections that cannot be waived where you live."}</p>
      <h2>{"14. General"}</h2>
      <p>{"If part of these terms is unenforceable, the rest remains in effect. These terms are the whole agreement about your use of Dovvy; the Privacy Policy explains how we handle personal information. We may update these terms at any time by posting the new version here with a new effective date. If you do not agree, cancel any paid plan and stop using Dovvy. Continued use after the effective date means you accept them. Sections that by their nature should continue after your account ends, including 4, 8, 10, 11, 12, and 13, continue to apply."}</p>
      <h2>{"15. Contact"}</h2>
      <p>{"Email "}<a href="mailto:support@dovvy.ca">{"support@dovvy.ca"}</a></p>
    </div>
  );
}
