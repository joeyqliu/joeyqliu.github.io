import type { Metadata } from "next";
import { APP_NAME, AppPage } from "./AppPage";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Notes that remind you when you get somewhere. For iPhone.",
};

export default function NotesOnArrival() {
  return (
    <AppPage current="overview" title={APP_NAME} meta="For iPhone">
      <p>
        Add a place to a note, like the store a shopping list is for. When you get there, the note
        appears as a notification.
      </p>
      <p>Lists have checkboxes you can check off and reset. Your notes stay on your iPhone.</p>
    </AppPage>
  );
}
