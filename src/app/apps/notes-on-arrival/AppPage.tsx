import type { ReactNode } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export const APP_NAME = "Notes on Arrival";
export const CONTACT_EMAIL = "joeyqliu@gmail.com";
export const BASE_PATH = "/apps/notes-on-arrival";

export const linkClass =
  "underline underline-offset-4 decoration-[#555555]/40 dark:decoration-[#999999]/40 hover:text-[#111111] dark:hover:text-[#f2f2f2] hover:decoration-[#111111]/60 dark:hover:decoration-[#f2f2f2]/60 transition-colors";

const navItems = [
  { key: "overview", label: "overview", href: BASE_PATH },
  { key: "privacy", label: "privacy", href: `${BASE_PATH}/privacy` },
  { key: "support", label: "support", href: `${BASE_PATH}/support` },
] as const;

type NavKey = (typeof navItems)[number]["key"];

export function EmailLink() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
      {CONTACT_EMAIL}
    </a>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2
        className="text-lg sm:text-xl text-[#111111] dark:text-[#f2f2f2] tracking-tight"
        style={{ fontWeight: 600 }}
      >
        {title}
      </h2>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}

export function AppPage({
  current,
  title,
  meta,
  children,
}: {
  current: NavKey;
  title: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] relative transition-colors">
      <ThemeToggle />

      <div className="min-h-screen flex flex-col px-6 sm:px-14 pt-16 sm:pt-[42px] pb-16 gap-6">
        <nav
          aria-label={`${APP_NAME} pages`}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-[family-name:var(--font-ibm-plex-mono)] pr-16"
        >
          {navItems.map((item) => {
            const active = item.key === current;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "text-[#111111] dark:text-[#f2f2f2]"
                    : "text-[#555555] dark:text-[#999999] hover:text-[#111111] dark:hover:text-[#f2f2f2] transition-colors"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <main className="max-w-[640px] w-full flex flex-col gap-8 pt-4 sm:pt-8 font-[family-name:var(--font-geist)]">
          <header className="flex flex-col gap-2">
            {title !== APP_NAME && (
              <p className="text-sm text-[#555555] dark:text-[#999999]">{APP_NAME}</p>
            )}
            <h1
              className="text-3xl sm:text-[40px] text-[#111111] dark:text-[#f2f2f2] tracking-tight"
              style={{ fontWeight: 500, lineHeight: 1.05 }}
            >
              {title}
            </h1>
            {meta && <p className="text-sm text-[#555555] dark:text-[#999999]">{meta}</p>}
          </header>

          <div
            className="flex flex-col gap-8 text-base text-[#333333] dark:text-[#bbbbbb]"
            style={{ lineHeight: 1.6 }}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
