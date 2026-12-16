import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { useSkills } from "../hooks/useSkills";

export default function Capabilities() {
  const { t, i18n } = useTranslation();
  const { skillsData: groups, loading } = useSkills();
  const items = t("capabilities.items", { returnObjects: true });

  if (loading) return null;

  const list = Array.isArray(items) ? items : [];

  const normalizeLang = (lang) => {
    if (!lang) return "default";
    const [language, country] = lang.split("-");
    return country ? `${language}-${country.toLowerCase()}` : language;
  };

  const currentLang = normalizeLang(i18n.language);
  const localizedSkill = (skill) => skill?.[currentLang] || skill?.default || "";

  return (
    <section aria-labelledby="stack-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 flex flex-col gap-2">
        <h2 id="stack-heading" className="font-serif text-2xl md:text-3xl text-ink">
          {t("capabilities.title")}
        </h2>
        <p className="font-sans text-sm text-ink-muted text-pretty">
          {t("capabilities.subtitle")}
        </p>
      </div>

      <div className="lg:col-span-8 border-t border-ink divide-y divide-rule">
        {list.map((item, index) => {
          const group = groups?.[index];
          const stackLine = group?.skills?.map(localizedSkill).join(" · ") ?? "";
          return (
            <details key={index} className="group">
              <summary className="list-none cursor-pointer py-5 flex items-baseline justify-between gap-4 hover:bg-paper-alt/60 px-2 transition-colors">
                <div className="flex items-baseline gap-4 grow">
                  <span className="font-mono text-xs text-accent shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-lg md:text-xl text-ink shrink-0 w-[220px] lg:w-[256px]">{item.title}</span>
                  <span className="hidden sm:inline font-sans text-sm text-ink-muted">
                    {item.subtitle}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  className="text-ink-muted shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="bg-paper-alt p-5 mb-2 flex flex-col gap-3 border border-rule">
                <p className="font-sans text-sm leading-relaxed text-ink text-pretty">
                  {item.body}
                </p>
                <span className="font-mono text-xs text-ink-muted">{stackLine}</span>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
