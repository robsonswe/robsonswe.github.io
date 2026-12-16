import Head from 'next/head'
import { useTranslation } from 'react-i18next'


function MetaData(props) {
  const { t } = useTranslation()

  return (
    <>
      <Head>
        <title>{props.pageTitle}</title>
        <meta property="og:title" content={props.pageTitle} key="title" />
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content={t("meta.description", { defaultValue: "Robson Santana — Software engineering & data analysis. Production backend systems and decision-grade data pipelines." })} />
        <link rel="icon" href="/favicon.ico" />
      </Head>
    </>
  )
}

export default MetaData