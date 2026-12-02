export function PrivacyProviders() {
  return (
    <>
      <h2>{'5. Who we share information with'}</h2>
      <table className="scan-table">
        <thead>
          <tr>
            <th scope="col">{'Provider'}</th>
            <th scope="col">{'Purpose'}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{'Google'}</td>
            <td>{'Sign-in and Google Sheets features, if you use them'}</td>
          </tr>
          <tr>
            <td>{'AI service provider'}</td>
            <td>{'Reading cards, summaries, and email drafts'}</td>
          </tr>
          <tr>
            <td>{'Payment processor'}</td>
            <td>{'Payments and subscriptions'}</td>
          </tr>
          <tr>
            <td>{'Email delivery provider'}</td>
            <td>{'Account and security emails'}</td>
          </tr>
          <tr>
            <td>{'Cloud hosting providers'}</td>
            <td>{'Running the website, application, and database'}</td>
          </tr>
          <tr>
            <td>{'Website service providers'}</td>
            <td>{'Fonts and passing website enquiries to us'}</td>
          </tr>
        </tbody>
      </table>
      <p>
        {
          'We may also disclose information when the law requires it, to protect rights and safety, or in a business sale or reorganization, subject to applicable law. Section 4 sets stricter limits for Google user data.'
        }
      </p>
      <p>
        {
          'These providers may collect, use, or store information outside Canada, including in the United States and other countries where they operate, for the purposes in the table. It may be accessible to courts, law enforcement, and security authorities there. Email '
        }
        <a href="mailto:support@dovvy.ca">{'support@dovvy.ca'}</a>
        {
          ' for information about our policies on service providers outside Canada.'
        }
      </p>
    </>
  );
}
