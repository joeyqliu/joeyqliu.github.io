import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, AppPage, BASE_PATH, EmailLink, Section, linkClass } from "../AppPage";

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
          <strong className="text-[#111111] dark:text-[#f2f2f2]" style={{ fontWeight: 600 }}>
            Notes on Arrival collects no data.
          </strong>{" "}
          There are no accounts, no analytics, no ads, no tracking, and no third-party SDKs or
          code. I don&apos;t run any servers, so there&apos;s nowhere for your data to go.
        </p>
        <p>Notes on Arrival is made by Qizhi Liu, an individual developer.</p>
      </Section>

      <Section title="Your notes">
        <p>
          Your notes, and the places attached to them, are stored only on your iPhone.
          They&apos;re never sent to me or anyone else. There&apos;s no iCloud sync. If you delete
          the app, your notes are deleted with it.
        </p>
      </Section>

      <Section title="Location">
        <p>
          When you add a place to a note, the app asks for &ldquo;While Using the App&rdquo;
          location permission.
        </p>
        <p>
          <strong className="text-[#111111] dark:text-[#f2f2f2]" style={{ fontWeight: 600 }}>
            Arrival reminders
          </strong>{" "}
          are location-based notifications handled by iOS itself, on your iPhone. iOS detects
          when you arrive and shows the notification. The app itself doesn&apos;t record, store,
          or transmit your location.
        </p>
        <p>
          <strong className="text-[#111111] dark:text-[#f2f2f2]" style={{ fontWeight: 600 }}>
            Place search:
          </strong>{" "}
          when you search for a place or use &ldquo;Current Location&rdquo;, your search text and
          approximate location are sent to Apple Maps (Apple&apos;s MapKit) to return results.
          This is governed by{" "}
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
          Notifications are created locally on your iPhone and don&apos;t pass through any server.
          There are no push notifications.
        </p>
      </Section>

      <Section title="Purchases">
        <p>
          Notes on Arrival is a paid download. Purchases are handled entirely by Apple through the
          App Store. I never receive your payment details or any personal information about you.
        </p>
      </Section>

      <Section title="Children">
        <p>
          The app isn&apos;t directed at children, and it collects no data from anyone, including
          children.
        </p>
      </Section>

      <Section title="Changes to this policy">
        <p>
          If this policy changes, I&apos;ll post the update on this page with a new effective
          date.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about privacy? Email me at <EmailLink />. For help using the app, see the{" "}
          <Link href={`${BASE_PATH}/support`} className={linkClass}>
            Support page
          </Link>
          .
        </p>
      </Section>
    </AppPage>
  );
}
