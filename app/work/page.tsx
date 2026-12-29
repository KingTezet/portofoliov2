import type { Metadata } from "next";
import Image from "next/image";
import { curatedProjects, impactHighlights } from "@/lib/projects";

// Shared in freelance-platform proposals, where contact details are not allowed
// before a contract starts. Keep this page free of email, phone, social, CV and
// GitHub links, and of links back to the rest of the site.

const NAME = "Moch Sugih Nugraha";
const TITLE = `Selected Work | ${NAME}`;
const DESCRIPTION =
  "Case studies: Next.js and Supabase web apps, operations dashboards, workflow automation, and map-based data tools.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  authors: [{ name: NAME }],
  alternates: { canonical: "/work" },
  robots: { index: false, follow: false },
  openGraph: { type: "website", url: "/work", title: TITLE, description: DESCRIPTION, images: ["/images/projects/chogo.webp"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/projects/chogo.webp"] },
};

const slugs = [
  "chogo-coffee-superapp",
  "medal-umkm",
  "tahungoding-core-web",
  "siperta",
  "kedai-karuhun",
  "arsis",
  "vr-geonusa",
];

const projects = slugs.flatMap((slug) => curatedProjects.find((p) => p.slug === slug) ?? []);
const moreProjects = curatedProjects.filter((p) => !slugs.includes(p.slug));

// These demos show my own WhatsApp or GitHub link, so they are listed without a link here.
const demoHasContact = new Set(["nata-focus-os", "nata-space"]);

const label = "font-mono text-xs uppercase tracking-wider text-zinc-500";

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-zinc-700 marker:text-zinc-400">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#fcfbfa] text-zinc-900 selection:bg-zinc-900 selection:text-white">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-zinc-500">{NAME}</p>
          <h1 className="font-sf-pro mt-3 text-5xl font-medium leading-none tracking-tight md:text-7xl">Selected Work</h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-600">
            Web apps, operations dashboards, and automations built with Next.js, TypeScript, Supabase, and n8n. The
            case studies cover the problem, my role, and what I built.
          </p>
        </header>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-zinc-200 py-10 lg:grid-cols-4">
          {impactHighlights.map((h) => (
            <div key={h.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-sm leading-6 text-zinc-600">
                {h.label} <span className="text-zinc-500">({h.project})</span>
              </dt>
              <dd className="font-sf-pro text-3xl font-medium tracking-tight sm:text-4xl">{h.value}</dd>
            </div>
          ))}
        </dl>

        {projects.map((p, i) => (
          <article key={p.slug} className="grid gap-8 border-b border-zinc-200 py-14 lg:grid-cols-2 lg:gap-14">
            <div>
              {p.thumbnail_url && (
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 lg:sticky lg:top-8">
                  <Image
                    src={p.thumbnail_url}
                    alt={p.title}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
            <div>
              <p className={label}>{p.category}</p>
              <h2 className="font-sf-pro mt-3 text-3xl font-medium leading-tight tracking-tight">{p.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-zinc-700">{p.caseStudy?.overview ?? p.summary}</p>
              {p.caseStudy?.challenge && <p className="mt-4 text-base leading-relaxed text-zinc-600">{p.caseStudy.challenge}</p>}
              {p.caseStudy?.role && (
                <>
                  <h3 className={`${label} mt-8`}>My role</h3>
                  <p className="mt-3 text-base leading-relaxed text-zinc-700">
                    {p.slug === "vr-geonusa" && "Team research project. "}
                    {p.caseStudy.role}
                  </p>
                </>
              )}
              {p.caseStudy?.built && (
                <>
                  <h3 className={`${label} mt-8`}>What I built</h3>
                  <Points items={p.caseStudy.built} />
                </>
              )}
              {p.caseStudy?.outcome && (
                <>
                  <h3 className={`${label} mt-8`}>Result</h3>
                  <Points items={p.caseStudy.outcome} />
                </>
              )}
              <p className="mt-8 text-sm leading-6 text-zinc-500">{p.tags.join(" · ")}</p>
              {p.demo_url ? (
                <a
                  href={p.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
                >
                  Visit live site
                </a>
              ) : (
                <p className="mt-6 text-sm font-medium text-zinc-600">Private client project, no public demo.</p>
              )}
            </div>
          </article>
        ))}

        <section className="grid gap-8 py-14 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className={label}>AI &amp; Automation</p>
            <h2 className="font-sf-pro mt-3 text-3xl font-medium leading-tight tracking-tight">
              n8n workflows and an LLM content tool
            </h2>
            <p className="mt-4 text-base text-zinc-600">PT Ngulik Teknologi Digital</p>
          </div>
          <div>
            <h3 className={label}>What I built</h3>
            <Points
              items={[
                "A WhatsApp customer-service bot and Instagram publishing, both running on n8n.",
                "An LLM tool that turns a product photo into ready-to-publish marketing copy.",
              ]}
            />
            <h3 className={`${label} mt-8`}>Result</h3>
            <Points
              items={[
                "The bot handles about 70% of Tier-1 inquiries.",
                "Typical response time went from about 2 hours to under 3 seconds.",
                "Marketing copy went from about 15 minutes to under 1 minute per asset.",
              ]}
            />
          </div>
        </section>

        <section className="border-t border-zinc-200 pt-14">
          <h2 className="font-sf-pro text-4xl font-medium tracking-tight">More work</h2>
          <p className="mt-3 text-base text-zinc-600">Personal products, design concepts, and a company profile.</p>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {moreProjects.map((p) => (
              <article key={p.slug}>
                {p.thumbnail_url && (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100">
                    <Image src={p.thumbnail_url} alt={p.title} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <h3 className="font-sf-pro mt-5 text-xl font-medium leading-snug tracking-tight">{p.title}</h3>
                {p.context && <p className="mt-1 text-sm text-zinc-500">{p.context}</p>}
                <p className="mt-3 text-base leading-relaxed text-zinc-700">{p.summary}</p>
                <p className="mt-3 text-sm leading-6 text-zinc-500">{p.tags.join(" · ")}</p>
                {p.demo_url && !demoHasContact.has(p.slug) && (
                  <a
                    href={p.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-sm font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900"
                  >
                    Visit live site
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
