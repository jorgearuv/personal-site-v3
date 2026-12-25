import Link from 'next/link'

import {
  appName,
  appStoreUrl,
  basePath,
  formerAppName
} from '@/components/limpia-fotos/app-info'
import { AppPageLayout } from '@/components/limpia-fotos/AppPageLayout'
import styles from '@/components/limpia-fotos/limpia-fotos.module.css'

const features = [
  {
    title: 'El meme del grupo ya cumplió',
    text: 'Encuentra lo que llegó por WhatsApp, redes o descargas y ya no necesitas.'
  },
  {
    title: 'Primero lo que más pesa',
    text: 'Revisa tus videos del más pesado al más ligero y tus capturas de la más vieja a la más nueva.'
  },
  {
    title: 'Desliza y tacha',
    text: 'A la izquierda se va, a la derecha se queda. Nada se borra hasta que lo confirmas, y puedes recuperarlo por 30 días.'
  }
]

export default function LimpiaFotosPage() {
  return (
    <AppPageLayout
      title={`${appName} · Limpia las fotos de tu iPhone`}
      description='Tacha memes, capturas y videos pesados con un dedo y recupera espacio. Todo se revisa en tu iPhone.'
      path={basePath}
    >
      <section className={styles.hero}>
        <img
          src={`${basePath}/icon.png`}
          alt={`Ícono de ${appName}`}
          width={120}
          height={120}
        />
        <h1>Borrón y cuenta nueva</h1>
        <p className={styles.tagline}>
          Tacha los memes, las capturas y los videos que llenan tu iPhone. Tú
          decides con un dedo qué se va y qué se queda.
        </p>

        {appStoreUrl ? (
          <a className={styles.button} href={appStoreUrl}>
            Descárgala gratis en el App Store
          </a>
        ) : (
          <span className={styles.buttonDisabled}>
            Próximamente en el App Store
          </span>
        )}
      </section>

      <section className={styles.features}>
        {features.map((feature) => (
          <div key={feature.title} className={styles.card}>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        ))}
      </section>

      <div className={styles.callout}>
        <p>
          <strong>Tus fotos no salen de tu iPhone.</strong> Sin cuentas, sin
          servidores y sin anuncios. {appName} no recopila ningún dato.
        </p>
      </div>

      <p className={styles.muted}>
        Antes se llamaba {formerAppName}. Requiere iPhone con iOS 18 o
        posterior. ¿Dudas? Visita{' '}
        <Link href={`${basePath}/soporte`}>Soporte</Link> o lee la{' '}
        <Link href={`${basePath}/privacidad`}>Política de privacidad</Link>.
      </p>
    </AppPageLayout>
  )
}
