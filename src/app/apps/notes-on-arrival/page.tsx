import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, AppPage, BASE_PATH, linkClass } from "./AppPage";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Notes that remind you when you get somewhere. For iPhone.",
};

export default function NotesOnArrival() {
  return (
    <AppPage current="overview" title={APP_NAME} meta="For iPhone">
      <p>
        Notes on Arrival is a notes app that remembers where a note belongs. Add a place to a
        note, like the store a shopping list is for, and when you get there, the note appears as
        a notification. Tap it and your list is open.
      </p>
      <p>
        Lists have checkboxes, so you can check things off as you shop and reset them for next
        time. Your notes stay on your iPhone.
      </p>
      <p>
        <Link href={`${BASE_PATH}/privacy`} className={linkClass}>
          Privacy policy
        </Link>
        {" · "}
        <Link href={`${BASE_PATH}/support`} className={linkClass}>
          Support
        </Link>
      </p>
    </AppPage>
  );
}
