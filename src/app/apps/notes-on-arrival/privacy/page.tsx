import type { Metadata } from "next";
import { APP_NAME, AppPage, EmailLink, Section, linkClass } from "../AppPage";

const EFFECTIVE_DATE = "November 23, 2026";

export const metadata: Metadata = {
  title: `Privacy Policy · ${APP_NAME}`,
  description: `${APP_NAME} collects no data. Your notes stay on your iPhone.`,
};

export default function Privacy() {
  return (
    <AppPage current="privacy" title="Privacy Policy" meta={`Effective ${EFFECTIVE_DATE}`}>
      <Section title="Summary">
        <p>
          Notes on Arrival collects no data. There are no accounts, analytics, ads, tracking, or
          third-party code, and I run no servers.
        </p>
      </Section>

      <Section title="Your notes">
        <p>
          Notes and their places are stored only on your iPhone and are never sent to me or anyone
          else. There&apos;s no iCloud sync. Deleting the app deletes them.
        </p>
      </Section>

      <Section title="Location">
        <p>
          When you add a place to a note, the app asks for &ldquo;While Using the App&rdquo;
          location access.
        </p>
        <p>
          iOS handles arrival reminders on your iPhone. The app doesn&apos;t record, store, or send
          your location.
        </p>
        <p>
          Searching for a place or using &ldquo;Current Location&rdquo; sends your search text and
          approximate location to Apple Maps to get results, under{" "}
          <a
            href="https://www.apple.com/legal/privacy/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Apple&apos;s Privacy Policy
          </a>
          .
        </p>
      </Section>

      <Section title="Notifications">
        <p>
          Notifications are created on your iPhone and don&apos;t pass through any server. There
          are no push notifications.
        </p>
      </Section>

      <Section title="Purchases">
        <p>
          Apple handles purchases through the App Store. I never receive your payment details or
          personal information.
        </p>
      </Section>

      <Section title="Children">
        <p>The app isn&apos;t directed at children and collects no data from anyone.</p>
      </Section>

      <Section title="Changes to this policy">
        <p>Updates will be posted here with a new effective date.</p>
      </Section>

      <Section title="Contact">
        <p>
          <EmailLink />
        </p>
      </Section>
    </AppPage>
  );
}
