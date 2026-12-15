import type { Metadata } from 'next';

import { breadcrumbs, JsonLd } from '@/components/JsonLd';
import { ProsePage } from '@/components/Prose';
import { pageMeta, PUBLISHER, SITE_NAME, SUPPORT_EMAIL } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  `Privacy Policy | ${SITE_NAME}`,
  `How ${SITE_NAME} handles your data: the app collects nothing, and this website counts visits anonymously.`,
  '/privacy',
);

export default function Privacy() {
  return (
    <ProsePage title="Privacy Policy" crumb="Privacy" intro="Last updated December 15, 2026">
      <JsonLd data={breadcrumbs('Privacy Policy', '/privacy')} />
      <p>
        {SITE_NAME} is made by {PUBLISHER} (“we”). This policy covers the {SITE_NAME} app for iPhone and Android and
        this website. We never sell your data.
      </p>

      <h2>The app</h2>
      <p>
        {SITE_NAME} doesn’t collect personal information. Your progress, gold, crew and settings are saved on your
        device and never leave it. There’s no account, no analytics and no advertising in the app.
      </p>

      <h2>This website</h2>
      <p>
        This website uses our own analytics, with no analytics cookies. We record the pages viewed, the site or
        campaign link that brought you here, your country, demo games played and store buttons clicked. To count
        visitors, we turn your IP address and browser type into a code that changes every day. We store the code with
        these records, but not your IP address. We use this to improve the site. It is not used for advertising.
      </p>

      <h2>Children</h2>
      <p>
        {SITE_NAME} is not directed at children under 13, and we do not knowingly collect personal information from
        them.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, we’ll update this page and the date at the top.</p>

      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </ProsePage>
  );
}
