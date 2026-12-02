export function PrivacyGoogleData() {
  return (
    <>
      <h2>{'4. Google user data'}</h2>
      <p>
        {
          'Using Google is optional. You can sign up with an email address and password instead. Google Drive permission is requested only if you connect Google Sheets. We request only these permissions:'
        }
      </p>
      <table className="scan-table">
        <thead>
          <tr>
            <th scope="col">{'Permission'}</th>
            <th scope="col">{'What Dovvy does with it'}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{'openid, userinfo.email, userinfo.profile'}</td>
            <td>
              {
                'Signs you in and identifies your account using your name, email address, profile picture, and Google account identifier.'
              }
            </td>
          </tr>
          <tr>
            <td>{'drive.file'}</td>
            <td>
              {
                'Creates a spreadsheet for your contacts in your Google Drive. Dovvy reads its rows to display contacts, check for duplicates and maintain headers, and writes contact rows and formatting. It cannot see your other Drive files.'
              }
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        {
          'Dovvy no longer requests any Gmail permission and does not read, create, or send email in your Gmail account. If you connected an earlier version of Dovvy, a Gmail permission may still be listed in your Google Account until you revoke it. When you choose to open a draft in Gmail or your mail app, the recipient, subject, and message are passed to that app through your browser.'
        }
      </p>
      <p>
        <strong>{'Storage and protection.'}</strong>
        {
          ' We store Google authorization tokens, the permissions you granted, and the ID, web address, and name of your linked spreadsheet. Data is encrypted in transit. Long-lived (refresh) tokens are encrypted in our database.'
        }
      </p>
      <p>
        <strong>{'Sharing.'}</strong>
        {
          ' We transfer Google user data to others only: with your consent, as needed to provide or improve the features you see in Dovvy (our hosting providers; our email delivery provider, which receives your name and email address to send account emails; and our payment processor, which receives your account email address if you start a paid subscription); to comply with law; for security purposes; or as part of a merger, acquisition, or sale of assets after getting your explicit consent.'
        }
      </p>
      <p>
        <strong>{'Limited Use.'}</strong>
        {
          " Dovvy's use and transfer of information received from Google APIs to any other app will adhere to the "
        }
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          {'Google API Services User Data Policy'}
        </a>
        {', including the Limited Use requirements.'}
      </p>
      <p>
        {
          'We use Google user data only to provide or improve the features you see in Dovvy, apart from the security and legal purposes described here. In particular, we do not use Google user data for advertising, we do not sell it, and we do not use Google Workspace data to develop, improve, or train generalized AI or machine learning models. People do not read it unless you give permission for specific data (for example, when you ask us for support), it is necessary for security or to comply with law, or it is aggregated and anonymized for internal operations.'
        }
      </p>
      <p>
        <strong>{'Disconnecting.'}</strong>
        {" You can revoke Dovvy's access at "}
        <a href="https://myaccount.google.com/permissions">
          {'https://myaccount.google.com/permissions'}
        </a>
        {
          '. There is no disconnect button inside Dovvy. Revoking stops further access but does not delete what we already hold.'
        }
      </p>
      <p>
        <strong>{'Keeping and deleting Google data.'}</strong>
        {
          ' We keep your Google sign-in details, tokens, and spreadsheet details while your account is open. To have them deleted, email '
        }
        <a href="mailto:support@dovvy.ca">{'support@dovvy.ca'}</a>
        {
          '. We delete them within 30 days; section 6 explains logs and backups. Spreadsheets in your Google account stay there until you delete them. Contacts saved in Dovvy remain until you ask us to delete them or your account.'
        }
      </p>
    </>
  );
}
