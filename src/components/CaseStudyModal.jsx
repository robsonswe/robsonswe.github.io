import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";

export default function CaseStudyModal({ projects, index, onClose, onIndexChange }) {
  const { t, i18n } = useTranslation();

  const normalizeLang = (lang) => {
    if (!lang) return "default";
    const [language, country] = lang.split("-");
    return country ? `${language}-${country.toLowerCase()}` : language;
  };

  const currentLang = normalizeLang(i18n.language);
  const localized = (obj) => obj?.[currentLang] || obj?.default || "";

  const project = index !== null && index !== undefined ? projects?.[index] : undefined;

  if (!project) return null;

  const categoryLabel = t(`work.categories.${project.category}`, {
    defaultValue: project.category,
  });
  const name = localized(project.name);
  const summary = localized(project.caseStudy?.summary);
  const prevIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;
  const prevName = localized(projects[prevIndex]?.name);
  const nextName = localized(projects[nextIndex]?.name);
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <Dialog
      open={index !== null && index !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        {/* Top bar */}
        <div className="px-5 md:px-8 py-3.5 md:py-4 border-b border-rule flex items-center justify-between gap-4 bg-paper-alt/60">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-accent">{pad(index + 1)}</span>
            <span className="text-rule">/</span>
            <span className="text-ink-muted uppercase">{categoryLabel}</span>
          </div>
          <DialogClose className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink transition-colors">
            {t("modal.close")}
            <X size={16} aria-hidden="true" />
          </DialogClose>
        </div>

        {/* Header */}
        <div className="px-5 md:px-8 pt-5 md:pt-6 pb-4 md:pb-5 border-b border-rule flex flex-col md:flex-row md:items-baseline md:justify-between gap-3">
          <DialogTitle className="font-serif text-3xl tracking-tight text-ink">
            {name}
          </DialogTitle>
          <div className="flex items-center gap-6 font-mono text-xs">
            {project.preview ? (
              <a
                href={project.preview}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {t("modal.livePreview")} ↗
              </a>
            ) : null}
            <a
              href={project.caseStudy?.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:underline"
            >
              {localized(project.caseStudy?.repoLabel)}
            </a>
          </div>
        </div>
        <DialogDescription className="sr-only">{summary}</DialogDescription>

        {/* Body */}
        <div className="px-5 md:px-8 py-5 md:py-6 flex flex-col gap-5 md:gap-6">
          <figure className="bg-paper-alt border border-rule overflow-hidden">
            <img
              src={project.screenshot}
              alt={localized(project.screenshotAlt)}
              className="block w-full h-auto"
            />
          </figure>

          <p className="font-sans text-sm leading-relaxed text-ink text-pretty">
            {summary}
          </p>

          <div className="pt-4 border-t border-rule flex flex-col gap-2">
            <span className="font-mono text-xs text-ink-muted">{t("modal.techStack")}</span>
            <span className="font-mono text-xs text-ink">{project.caseStudy?.stack}</span>
          </div>
        </div>

        {/* Footer switcher */}
        <div className="px-5 md:px-8 py-4 border-t border-rule flex items-center justify-between gap-4 font-mono text-xs">
          <button
            type="button"
            onClick={() => onIndexChange(prevIndex)}
            className="text-ink-muted hover:text-ink transition-colors"
          >
            ← {t("modal.prev")}: {prevName}
          </button>
          <span className="text-ink-muted tabular-nums">
            {pad(index + 1)} / {pad(projects.length)}
          </span>
          <button
            type="button"
            onClick={() => onIndexChange(nextIndex)}
            className="text-ink-muted hover:text-ink transition-colors"
          >
            {nextName} {t("modal.next")} →
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
