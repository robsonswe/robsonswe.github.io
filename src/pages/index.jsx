import "../locales/i18n";
import MetaData from "../components/metadata";
import EditorialHero from "../components/EditorialHero";
import Capabilities from "../components/Capabilities";
import WorkLedger from "../components/WorkLedger";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <MetaData pageTitle={t("meta.title", { defaultValue: "Robson Santana — Software engineering & data analysis" })} />
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 md:px-6 py-10 md:py-14 flex flex-col gap-10 md:gap-12">
        <EditorialHero />
        <Capabilities />
        <WorkLedger />
      </main>
      <footer className="border-t border-ink">
        <div className="max-w-5xl mx-auto px-5 md:px-6 py-5 flex items-center justify-center font-mono text-xs text-ink-muted">
          <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
        </div>
      </footer>
    </div>
  );
}
