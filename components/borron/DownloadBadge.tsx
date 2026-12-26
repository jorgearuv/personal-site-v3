import { appName, appStoreUrl } from './app-info'
import styles from './borron.module.css'

export function DownloadBadge() {
  return (
    <div className={styles.download}>
      {appStoreUrl ? (
        <a className={styles.badge} href={appStoreUrl}>
          {/* Apple only allows its logo inside this official badge. */}
          <img
            src='https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/es-mx'
            alt={`Descarga ${appName} en el App Store`}
            width={240}
            height={80}
          />
        </a>
      ) : (
        <span className={styles.buttonDisabled}>
          Próximamente en el App Store
        </span>
      )}
      <p>Gratis · Para iPhone con iOS 18 o posterior</p>
    </div>
  )
}
