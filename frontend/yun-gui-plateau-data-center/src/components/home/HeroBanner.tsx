import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import GlobalSearch from '@/components/common/GlobalSearch'
import CesiumHero from './CesiumHero'

export default function HeroBanner() {
  const { t } = useTranslation()
  const [ready, setReady] = useState(false)

  return (
    <section className={`hero-section ${ready ? 'hero-loaded' : ''}`}>
      {/* 3D Cesium globe */}
      <CesiumHero onReady={() => setReady(true)} />

      {/* Placeholder covers until globe loads, then fades out */}
      <div className="hero-placeholder" />

      {/* Overlay content */}
      <div className="hero-content">
        <h1>{t('home.heroTitle')}</h1>
        <p>{t('home.heroSubtitle')}</p>
        <div className="hero-search">
          <GlobalSearch />
        </div>
      </div>
    </section>
  )
}
