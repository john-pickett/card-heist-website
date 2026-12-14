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
    <ProsePage title="Privacy Policy" crumb="Privacy" intro="Last updated December 14, 2026">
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
        This website uses PostHog to count anonymous usage events, such as pages viewed, demo games played and store
        buttons clicked, together with basic browser information. We use this to improve the site. It is not used for
        advertising.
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
