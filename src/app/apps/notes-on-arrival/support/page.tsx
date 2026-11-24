import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, AppPage, BASE_PATH, EmailLink, Section, linkClass } from "../AppPage";

export const metadata: Metadata = {
  title: `Support · ${APP_NAME}`,
  description: `Help and answers for ${APP_NAME}.`,
};

export default function Support() {
  return (
    <AppPage current="support" title="Support">
      <Section title="Contact">
        <p>
          Have a question, found a bug, or have an idea? Email me at <EmailLink />.
        </p>
      </Section>

      <Section title="I didn't get a notification when I arrived">
        <ul className="list-disc pl-5 flex flex-col gap-2 marker:text-[#999999] dark:marker:text-[#555555]">
          <li>
            In Settings › Notes on Arrival, turn on Notifications and set Location to &ldquo;While
            Using the App&rdquo; with Precise Location on.
          </li>
          <li>
            Check that the note&apos;s &ldquo;Notify on Arrival&rdquo; switch is on (open the note,
            tap the pin button).
          </li>
          <li>
            Reminders fire when you enter the area around a place. If you were already there when
            you added it, leave and come back.
          </li>
          <li>iOS can take a minute or two and usually notifies within about 500 feet.</li>
        </ul>
      </Section>

      <Section title="How many places can I add?">
        <p>iPhone allows up to 20 active places. Pause or remove one to add another.</p>
      </Section>

      <Section title="I deleted a note by accident">
        <p>
          Right after deleting, shake your iPhone or swipe left with three fingers, then tap Undo.
        </p>
      </Section>

      <Section title="Privacy">
        <p>
          Notes on Arrival collects no data. Your notes stay on your iPhone. Read the full{" "}
          <Link href={`${BASE_PATH}/privacy`} className={linkClass}>
            Privacy Policy
          </Link>
          .
        </p>
      </Section>
    </AppPage>
  );
}
