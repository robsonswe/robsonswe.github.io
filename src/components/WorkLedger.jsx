import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { useProjects } from "../hooks/useProjects";
import CaseStudyModal from "./CaseStudyModal";

export default function WorkLedger() {
  const { t, i18n } = useTranslation();
  const { projectsData } = useProjects();
  const [activeTab, setActiveTab] = useState("all");
  const [openIndex, setOpenIndex] = useState(null);

  const normalizeLang = (lang) => {
    if (!lang) return "default";
    const [language, country] = lang.split("-");
    return country ? `${language}-${country.toLowerCase()}` : language;
  };

  const currentLang = normalizeLang(i18n.language);
  const localized = (obj) => obj?.[currentLang] || obj?.default || "";

  const sorted = [...(projectsData || [])].sort(
    (a, b) => (a.sorting_order ?? 0) - (b.sorting_order ?? 0)
  );

  if (sorted.length === 0) return null;

  // Category slugs derived from data, first-appearance order over sorted list
  const categorySlugs = [];
  for (const project of sorted) {
    for (const slug of project.categories || []) {
      if (!categorySlugs.includes(slug)) categorySlugs.push(slug);
    }
  }
  const tabs = ["all", ...categorySlugs];

  const countFor = (slug) =>
    slug === "all"
      ? sorted.length
      : sorted.filter((p) => p.categories?.includes(slug)).length;

  const tabLabel = (slug) =>
    slug === "all"
      ? t("work.all")
      : t(`work.categories.${slug}`, { defaultValue: slug });

  const visible =
    activeTab === "all"
      ? sorted
      : sorted.filter((p) => p.categories?.includes(activeTab));

  const categoryLabel = (project) =>
    t(`work.categories.${project.category}`, { defaultValue: project.category });

  const sortedIndex = (project) => sorted.indexOf(project);

  return (
    <section
      aria-labelledby="work-heading"
      className="pt-10 border-t border-ink flex flex-col gap-6"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 id="work-heading" className="font-serif text-3xl text-ink">
            {t("work.title")}
          </h2>
        </div>

        {/* Desktop tabs */}
        <div
          className="hidden md:flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-rule font-mono text-xs"
          role="tablist"
          aria-label={t("work.title")}
        >
          {tabs.map((slug) => {
            const active = activeTab === slug;
            return (
              <button
                key={slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(slug);
                  setOpenIndex(null);
                }}
                className={`pb-3 -mb-px border-b-2 transition-colors ${
                  active
                    ? "border-accent text-ink"
                    : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {tabLabel(slug)}{" "}
                <span className="text-ink-muted">({countFor(slug)})</span>
              </button>
            );
          })}
        </div>

        {/* Mobile filter */}
        <div className="md:hidden flex flex-col gap-1.5">
          <label htmlFor="mobile-discipline-select" className="font-mono text-xs text-ink-muted">
            {t("work.filterLabel")}
          </label>
          <select
            id="mobile-discipline-select"
            value={activeTab}
            onChange={(e) => {
              setActiveTab(e.target.value);
              setOpenIndex(null);
            }}
            className="w-full bg-paper-alt border border-ink px-3.5 py-2.5 font-mono text-xs text-ink focus:border-accent focus:ring-0"
          >
            {tabs.map((slug) => (
              <option key={slug} value={slug}>
                {tabLabel(slug)} ({countFor(slug)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Desktop entries */}
      <div className="hidden md:block divide-y divide-rule">
        {visible.map((project) => {
          const visibleIndex = visible.indexOf(project);
          const number = String(sortedIndex(project) + 1).padStart(2, "0");
          return (
            <article
              key={project.id}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-accent">{number}</span>
                  <span className="text-ink-muted uppercase">{categoryLabel(project)}</span>
                </div>
                <h3 className="font-serif text-2xl text-ink">{localized(project.name)}</h3>
                <div className="flex items-center gap-5 font-mono text-xs pt-1">
                  <button
                    type="button"
                    className="text-accent hover:underline"
                    onClick={() => setOpenIndex(visibleIndex)}
                  >
                    {localized(project.caseStudy?.linkLabel)}
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:underline"
                  >
                    {localized(project.caseStudy?.repoLabel)}
                  </a>
                </div>
              </div>

              <div className="md:col-span-8 flex flex-col gap-3">
                <p className="font-sans text-sm leading-relaxed text-ink text-pretty">
                  {localized(project.description)}
                </p>
                <div className="bg-paper-alt border border-rule px-3.5 py-2 font-mono text-xs text-ink-muted">
                  {(project.techs || []).join(" · ")}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile entries */}
      <div className="md:hidden flex flex-col gap-3.5">
        {visible.map((project) => {
          const visibleIndex = visible.indexOf(project);
          const number = String(sortedIndex(project) + 1).padStart(2, "0");
          return (
            <article
              key={project.id}
              className="bg-paper-alt/60 border border-rule border-t-2 border-t-ink p-4 flex flex-col gap-3"
            >
              <span className="font-mono text-xs text-accent">
                {number} · {categoryLabel(project).toUpperCase()}
              </span>
              <h3 className="font-serif text-2xl text-ink leading-snug">
                {localized(project.name)}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-ink-muted text-pretty">
                {localized(project.description)}
              </p>

              <details className="group">
                <summary className="list-none cursor-pointer py-2 flex items-center justify-between font-mono text-xs text-ink border-t border-rule">
                  <span>{t("work.stackScope")}</span>
                  <ChevronDown
                    size={16}
                    className="text-ink-muted transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-2 pb-1 flex flex-col gap-2.5">
                  <p className="font-sans text-xs leading-relaxed text-ink text-pretty">
                    {localized(project.longDescription)}
                  </p>
                  <div className="bg-paper border border-rule px-3 py-2 font-mono text-xs text-ink-muted">
                    {(project.techs || []).join(" · ")}
                  </div>
                </div>
              </details>

              <div className="flex items-center justify-between pt-2 border-t border-rule font-mono text-xs">
                <button
                  type="button"
                  className="py-1.5 text-accent hover:underline"
                  onClick={() => setOpenIndex(visibleIndex)}
                >
                  {localized(project.caseStudy?.linkLabel)}
                </button>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1.5 text-ink hover:underline"
                >
                  {localized(project.caseStudy?.repoLabel)}
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <CaseStudyModal
        projects={visible}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </section>
  );
}
