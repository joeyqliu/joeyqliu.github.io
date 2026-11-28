import { Fragment } from "react";
import Link from "next/link";
import { CaretRightIcon, DotIcon } from "@phosphor-icons/react/ssr";
import ThemeToggle from "@/components/ThemeToggle";
import { languages, skills, volunteer, workJobs } from "@/data/experience";

type EntryProps = {
  title: string;
  role: string;
  dates: string;
  body: string[];
  defaultOpen?: boolean;
};

const sectionTitleClass =
  "text-3xl sm:text-[40px] text-[#111111] dark:text-[#f2f2f2] font-[family-name:var(--font-geist)] tracking-tight pt-4";

// Label/value rows for skills + languages (mono label, geist value).
function Rows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-[120px_1fr] sm:grid-cols-[160px_1fr] gap-x-4 gap-y-3">
      {rows.map(({ label, value }) => (
        <Fragment key={label}>
          <dt className="text-[13px] text-[#555555] dark:text-[#999999] font-[family-name:var(--font-ibm-plex-mono)] pt-1">
            {label}
          </dt>
          <dd
            className="text-base sm:text-lg text-[#111111] dark:text-[#f2f2f2] font-[family-name:var(--font-geist)]"
            style={{ lineHeight: 1.5 }}
          >
            {value}
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}

// Collapsible <details> entry shared by jobs and volunteer work.
function Entry({ title, role, dates, body, defaultOpen }: EntryProps) {
  return (
    <details
      open={defaultOpen}
      className="group py-8 first:pt-0 border-b border-[#111111]/10 dark:border-[#f2f2f2]/10 last:border-b-0"
    >
      <summary className="list-none [&::-webkit-details-marker]:hidden flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-2">
            <CaretRightIcon
              weight="duotone"
              aria-hidden="true"
              className="w-4 h-4 text-[#555555] dark:text-[#999999] transition-transform duration-200 group-open:rotate-90 shrink-0"
            />
            <h2
              className="text-2xl sm:text-[28px] text-[#111111] dark:text-[#f2f2f2] font-[family-name:var(--font-geist)]"
              style={{ fontWeight: 500, lineHeight: 1.1 }}
            >
              {title}
            </h2>
          </div>
          <p className="text-[13px] text-[#555555] dark:text-[#999999] font-[family-name:var(--font-ibm-plex-mono)]">
            {dates}
          </p>
        </div>
        <p className="text-[13px] text-[#555555] dark:text-[#999999] font-[family-name:var(--font-ibm-plex-mono)] ml-6">
          {role}
        </p>
      </summary>

      <div className="flex flex-col gap-4 mt-4 ml-6">
        {body.map((paragraph, i) => (
          <div key={i} className="flex gap-2">
            <DotIcon
              weight="duotone"
              aria-hidden="true"
              className="w-5 h-5 mt-0.5 shrink-0 text-[#555555]/70 dark:text-[#999999]/70"
            />
            <p
              className="flex-1 text-base sm:text-lg text-[#111111] dark:text-[#f2f2f2] font-[family-name:var(--font-geist)]"
              style={{ lineHeight: 1.5 }}
            >
              {paragraph}
            </p>
          </div>
        ))}
      </div>
    </details>
  );
}

export default function Work() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] relative transition-colors">
      <ThemeToggle />

      <div className="min-h-screen flex flex-col px-6 sm:px-14 pt-16 sm:pt-[42px] pb-12 sm:pb-12 gap-6">
        <Link
          href="/"
          className="text-[13px] text-[#555555] dark:text-[#999999] hover:text-[#111111] dark:hover:text-[#f2f2f2] font-[family-name:var(--font-ibm-plex-mono)] w-fit transition-colors"
        >
          ← back
        </Link>

        <section className="max-w-[760px] w-full flex flex-col gap-10 pt-4 sm:pt-8">
          <h1
            className="text-3xl sm:text-[40px] text-[#111111] dark:text-[#f2f2f2] font-[family-name:var(--font-geist)] tracking-tight"
            style={{ fontWeight: 500, lineHeight: 1.05 }}
          >
            work
          </h1>

          {/* Each entry is a collapsible <details> — edit src/data/experience.ts; toggle `defaultOpen` to change initial state */}
          <div className="flex flex-col">
            {workJobs().map(({ company, role, dates, defaultOpen, work: body }) => (
              <Entry key={company} title={company} role={role} dates={dates} body={body} defaultOpen={defaultOpen} />
            ))}
          </div>

          <h2 className={sectionTitleClass} style={{ fontWeight: 500, lineHeight: 1.05 }}>
            volunteer
          </h2>

          <div className="flex flex-col">
            {volunteer.map(({ org, role, dates, defaultOpen, work: body }) => (
              <Entry key={`${org}-${role}`} title={org} role={role} dates={dates} body={body} defaultOpen={defaultOpen} />
            ))}
          </div>

          <h2 className={sectionTitleClass} style={{ fontWeight: 500, lineHeight: 1.05 }}>
            skills
          </h2>
          <Rows rows={skills.map(({ group, items }) => ({ label: group, value: items.join(" · ") }))} />

          <h2 className={sectionTitleClass} style={{ fontWeight: 500, lineHeight: 1.05 }}>
            languages
          </h2>
          <Rows rows={languages.map(({ name, level }) => ({ label: name, value: level }))} />
        </section>
      </div>
    </div>
  );
}
