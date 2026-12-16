import '../styles/globals.css'
import { useEffect } from 'react'

import { Newsreader, Inter, IBM_Plex_Mono } from 'next/font/google'
import i18n from '../locales/i18n'

const newsreader = Newsreader({ weight: ['400', '500'], style: ['normal', 'italic'], subsets: ['latin'], display: 'swap', variable: '--font-serif' })
const inter = Inter({ weight: ['400', '500', '600'], subsets: ['latin'], display: 'swap', variable: '--font-sans' })
const plexMono = IBM_Plex_Mono({ weight: ['400', '500'], subsets: ['latin'], display: 'swap', variable: '--font-mono' })

const resolveLanguage = (lang) => {
  if (!lang) return 'en'
  const [language, country] = lang.split('-')
  const langCode = language.toLowerCase()
  const countryCode = country ? country.toUpperCase() : undefined

  if (langCode === 'pt') {
    if (countryCode === 'PT') return 'pt-PT'
    return 'pt-BR' // bare 'pt' (and pt-BR / other pt-*) default to Brazilian Portuguese
  }
  if (langCode === 'es') return 'es'
  if (langCode === 'en') return 'en'
  return 'en'
}

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const detected =
      typeof navigator !== 'undefined'
        ? navigator.languages?.[0] || navigator.language
        : undefined
    const target = resolveLanguage(detected)
    if (target !== i18n.language) {
      i18n.changeLanguage(target)
    }
  }, [])

  return (
    <div className={`${newsreader.variable} ${inter.variable} ${plexMono.variable}`}>
      <Component {...pageProps} />
    </div>
  )
}
