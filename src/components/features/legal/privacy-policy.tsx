import { PrivacyCollection } from './privacy-collection';
import { PrivacyGoogleData } from './privacy-google-data';
import { PrivacyProviders } from './privacy-providers';
import { PrivacyRights } from './privacy-rights';
export function PrivacyPolicy() {
  return (
    <div className="prose legal-prose">
      <PrivacyCollection />
      <PrivacyGoogleData />
      <PrivacyProviders />
      <PrivacyRights />
    </div>
  );
}
