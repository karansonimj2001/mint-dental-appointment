type PreloaderProps = {
  progress: number
  leaving: boolean
  failed: boolean
}

/**
 * Full-screen loading experience shown while critical 3D assets warm up.
 * The overlay is purely presentational — App owns the boot sequence.
 */
export default function Preloader({ progress, leaving, failed }: PreloaderProps) {
  const percent = Math.round(Math.min(1, Math.max(0, progress)) * 100)

  return (
    <div
      className={`mint-loader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading the Mint Dental experience"
    >
      <div className="mint-loader-glow" aria-hidden="true" />

      <div className="mint-loader-inner">
        <div className="mint-loader-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3.2c-2.9 0-3.9 1.7-4.8 1.7-.9 0-2.6.8-2.6 3.1 0 1.7.8 2.9 1.2 4.5.5 2 .5 6.3 2.2 6.3 1.5 0 1.7-2.5 2-4.1.2-.9.5-1.4 2-1.4s1.8.5 2 1.4c.3 1.6.5 4.1 2 4.1 1.7 0 1.7-4.3 2.2-6.3.4-1.6 1.2-2.8 1.2-4.5 0-2.3-1.7-3.1-2.6-3.1-.9 0-1.9-1.7-4.8-1.7Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <path
              d="M9.1 6.4c.9.5 1.7.7 2.9.7s2-.2 2.9-.7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity=".45"
            />
          </svg>
        </div>

        <p className="mint-loader-brand">
          mint<span>.</span>dental
        </p>

        <h1 className="mint-loader-title">Preparing a brighter smile...</h1>
        <p className="mint-loader-copy">
          Polishing the details of your interactive dental experience.
        </p>

        <div className="mint-loader-track" aria-hidden="true">
          <span className="mint-loader-fill" style={{ width: `${Math.max(8, percent)}%` }} />
        </div>

        <div className="mint-loader-meta">
          <span>{failed ? 'Some 3D models will stream in shortly' : percent >= 100 ? 'Ready' : `Warming up 3D assets ${percent}%`}</span>
          <span className="mint-loader-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>

      <p className="mint-loader-foot">Modern dental care · White &amp; mint · Built for every screen</p>
    </div>
  )
}
