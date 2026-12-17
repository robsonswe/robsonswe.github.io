import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSkills } from "../hooks/useSkills";
import {
  SystemsVisual,
  AgentsVisual,
  DataVisual,
  InfrastructureVisual,
} from "./CapabilityVisuals";

const visuals = [SystemsVisual, AgentsVisual, DataVisual, InfrastructureVisual];

export default function Capabilities() {
  const { t, i18n } = useTranslation();
  const { skillsData: groups, loading } = useSkills();
  const items = t("capabilities.items", { returnObjects: true });
  const [active, setActive] = useState(0);

  if (loading) return null;

  const list = Array.isArray(items) ? items : [];

  const normalizeLang = (lang) => {
    if (!lang) return "default";
    const [language, country] = lang.split("-");
    return country ? `${language}-${country.toLowerCase()}` : language;
  };

  const currentLang = normalizeLang(i18n.language);
  const localized = (value) => value?.[currentLang] || value?.default || "";

  return (
    <section aria-labelledby="stack-heading" className="flex flex-col">
      <div className="border-t border-ink pt-[1.35rem] mb-[1.25rem]">
        <h2 id="stack-heading" className="font-serif text-[1.65rem] text-ink">
          {t("capabilities.title")}
        </h2>
      </div>

      {/* Mobile-only 2x2 tab switcher */}
      <div
        className="md:hidden grid grid-cols-2 gap-[0.45rem] mb-[0.85rem]"
        role="tablist"
        aria-label={t("capabilities.title")}
      >
        {list.map((item, index) => {
          const isActive = active === index;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(index)}
              className={`flex items-baseline gap-[0.4rem] border px-[0.65rem] py-[0.55rem] text-left font-mono text-[0.72rem] transition-colors ${
                isActive
                  ? "border-ink bg-paper-alt text-ink font-medium"
                  : "border-rule bg-paper-bright text-ink-muted"
              }`}
            >
              <span className="text-accent text-[0.64rem]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Card grid: 4 cols desktop, 2 cols tablet, single active card on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[0.9rem]">
        {list.map((item, index) => {
          const Visual = visuals[index];
          return (
            <article
              key={index}
              className={`group/card flex flex-col justify-between border border-rule bg-paper-bright transition-colors hover:border-[#bab3a5] ${
                active === index ? "flex" : "hidden md:flex"
              }`}
            >
              <div className="bg-paper-alt border-b border-rule h-[138px] px-[0.75rem] pt-[0.55rem] pb-[0.75rem] flex flex-col overflow-hidden">
                <span className="font-mono text-[0.64rem] leading-none text-accent mb-[0.45rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 flex items-center justify-center min-h-0">
                  <div className="w-full max-w-[245px] bg-paper-bright border border-[#c9c3b6] px-[0.55rem] py-[0.45rem] font-mono text-[0.58rem] shadow-[0_2px_8px_rgba(29,28,25,0.04)] transition-transform group-hover/card:-translate-y-0.5 group-hover/card:border-[#a9a293]">
                    {Visual ? <Visual /> : null}
                  </div>
                </div>
              </div>

              <div className="p-4 flex flex-col gap-[0.85rem] flex-1">
                <div>
                  <h3 className="font-serif text-[1.06rem] leading-tight mb-[0.45rem]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[0.78rem] leading-relaxed text-ink-muted">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Tool-category directory */}
      <div className="mt-[1.1rem] border border-rule bg-paper-bright px-[1.4rem] py-[1.25rem]">
        {(groups || []).map((group) => (
          <div key={group.id} className="mb-[1.25rem] last:mb-0">
            <div className="font-mono text-[0.7rem] font-bold text-accent uppercase tracking-[0.05em] border-b border-rule pb-[0.4rem] mb-[0.55rem]">
              {localized(group.title)}
            </div>
            <p className="font-sans text-[0.8rem] leading-[1.65] text-ink">
              {(group.skills || []).map((skill) => localized(skill)).join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
