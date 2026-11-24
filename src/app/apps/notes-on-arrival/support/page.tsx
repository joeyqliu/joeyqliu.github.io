import type { Metadata } from "next";
import { APP_NAME, AppPage, EmailLink, Section } from "../AppPage";

export const metadata: Metadata = {
  title: `Support · ${APP_NAME}`,
  description: `Help for ${APP_NAME}.`,
};

export default function Support() {
  return (
    <AppPage current="support" title="Support">
      <Section title="Contact">
        <p>
          <EmailLink />
        </p>
      </Section>

      <Section title="I didn't get a notification when I arrived">
        <ul className="list-disc pl-5 flex flex-col gap-2 marker:text-[#999999] dark:marker:text-[#555555]">
          <li>
            In Settings › Notes on Arrival, turn on Notifications and set Location to &ldquo;While
            Using the App&rdquo; with Precise Location on.
          </li>
          <li>Open the note, tap the pin button, and check that &ldquo;Notify on Arrival&rdquo; is on.</li>
          <li>
            Reminders fire when you enter a place&apos;s area. If you were already there when you
            added it, leave and come back.
          </li>
          <li>iOS can take a minute or two and usually notifies within about 500 feet.</li>
        </ul>
      </Section>

      <Section title="How many places can I add?">
        <p>Up to 20 active places. Pause or remove one to add another.</p>
      </Section>

      <Section title="I deleted a note by accident">
        <p>Right after deleting, shake your iPhone or swipe left with three fingers, then tap Undo.</p>
      </Section>
    </AppPage>
  );
}
