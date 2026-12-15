export function DataDeletionContent() {
  return (
    <div className="prose">
      <h2>Before you delete</h2>
      <p>Export any contact records you want to keep to CSV or Excel.</p>
      <h2>Requesting account and data deletion</h2>
      <p>
        Email <a href="mailto:support@dovvy.ca">support@dovvy.ca</a> from your
        account address and ask us to delete your account. We delete it from our
        active database within 30 days and cancel any paid plan. Some information
        may remain in backups and server logs. Application logs are deleted
        after 30 days; other server logs currently have no automatic deletion
        date. We may keep limited billing and legal records as required by law.
      </p>
      <h2>Cancellation is not deletion</h2>
      <p>
        Cancelling a paid plan moves your account to the Free plan at the end of
        the billing period. It does not delete your account.
      </p>
      <h2>Google Sheets and your email</h2>
      <p>
        Spreadsheets in your Google account and messages in your email stay
        there until you delete them. You can revoke Dovvy’s access in your{' '}
        <a href="https://myaccount.google.com/permissions">
          Google Account permissions
        </a>
        .
      </p>
      <h2>Business-card photos</h2>
      <p>We do not store card images on our servers after processing.</p>
    </div>
  );
}
