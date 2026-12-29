import s from './splash-screen.module.css'

export function SplashScreen() {
  return (
    <div className={s.splash} aria-hidden="true">
      <div className={s.frame}>
        <div className={s.arch}>
          {/* plain img: it must be ready immediately */}
          <img src="/images/hero-bride.webp" alt="" fetchPriority="high" />
        </div>
      </div>
      <p className={s.name}>Beautybride</p>
      <p className={s.tagline}>Bridal beauty studio</p>
    </div>
  )
}