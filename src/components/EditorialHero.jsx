import { useTranslation } from "react-i18next";

export default function EditorialHero() {
  const { t } = useTranslation();
  const subtitle = t("hero.subtitle");
  const subtitleParts = subtitle.split("&");

  return (
    <section aria-labelledby="ed-title" className="flex flex-col gap-8 pb-10 border-b border-rule">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 flex flex-col gap-2">
          <h1 id="ed-title" className="font-serif text-4xl md:text-5xl leading-tight tracking-tight text-ink">
            Robson Santana
          </h1>
          <p className="font-serif text-xl md:text-2xl text-ink-muted">
            {subtitleParts.length > 1 ? (
              <>
                {subtitleParts[0]}
                <span className="italic text-accent">&amp;</span>
                {subtitleParts.slice(1).join("&")}
              </>
            ) : (
              subtitle
            )}
          </p>
        </div>
        <div className="lg:col-span-5">
          <p className="font-sans text-base leading-relaxed text-ink-muted text-pretty">
            {t("hero.intro")}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs text-ink-muted">
        <a href="mailto:robsonssdev@gmail.com" className="hover:text-accent transition-colors">
          robsonssdev@gmail.com ↗
        </a>
        <a
          href="https://linkedin.com/in/robsonswe"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          linkedin/robsonswe ↗
        </a>
        <a
          href="https://github.com/robsonswe"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          github/robsonswe ↗
        </a>
      </div>
    </section>
  );
}
