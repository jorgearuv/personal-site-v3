import Link from 'next/link'

import {
  appName,
  appStoreUrl,
  basePath,
  formerAppName,
  isRenameLive,
  supportEmail,
  supportMailto
} from '@/components/borron/app-info'
import { AppPageLayout } from '@/components/borron/AppPageLayout'
import styles from '@/components/borron/borron.module.css'
import * as config from '@/lib/config'

const screens = [
  {
    file: 'inicio.jpg',
    alt: 'Inicio de Borrón con el espacio que puedes recuperar y las categorías: memes, capturas y videos'
  },
  {
    file: 'tachar.jpg',
    alt: 'Un meme tachado con marcador azul al deslizarlo a la izquierda'
  },
  {
    file: 'videos.jpg',
    alt: 'Un video pesado con su tamaño y el botón para reproducirlo'
  }
]

const steps = [
  {
    title: '1. Lo que sobra se tacha',
    text: 'Desliza la foto a la izquierda y verás cómo se tacha con marcador. Todavía no se borra nada, solo queda marcada.',
    file: 'tachar.jpg',
    alt: 'Un meme de buenos días tachado con marcador azul'
  },
  {
    title: '2. Lo bueno se queda',
    text: 'Desliza a la derecha para conservarla. La app la recuerda y no te la vuelve a preguntar. Si te equivocas, toca Deshacer.',
    file: 'conservar.jpg',
    alt: 'Un meme de un gato encerrado en un círculo negro porque se queda'
  },
  {
    title: '3. Borras todo junto',
    text: 'Al final ves cuántas marcaste y cuánto espacio ocupan. Tú confirmas, y lo borrado se puede recuperar durante 30 días.',
    file: 'resumen.jpg',
    alt: 'Resumen con tres fotos y videos marcados y el botón para borrarlos'
  }
]

const finds = [
  {
    title: 'Memes y fotos recibidas',
    text: 'Lo que llegó por WhatsApp, redes o descargas y ya cumplió.'
  },
  {
    title: 'Capturas de pantalla',
    text: 'De la más vieja a la más nueva, porque las viejas casi nunca hacen falta.'
  },
  {
    title: 'Videos pesados',
    text: 'Primero el que más espacio ocupa. Puedes verlo antes de decidir.'
  },
  {
    title: 'Un año a la vez',
    text: 'Elige un año y ponlo en orden, sin enfrentarte a toda la galería.'
  }
]

export default function BorronPage() {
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

        {!isRenameLive && (
          <p className={styles.note}>
            {appName} es el nuevo nombre de {formerAppName}. En el App Store
            todavía la verás con el nombre y el diseño anteriores. Las imágenes
            de esta página son de la próxima versión.
          </p>
        )}
      </section>

      <section className={styles.screens} aria-label='Pantallas de la app'>
        {screens.map((screen) => (
          <img
            key={screen.file}
            className={styles.screen}
            src={`${basePath}/${screen.file}`}
            alt={screen.alt}
            width={660}
            height={1434}
          />
        ))}
      </section>

      <h2>¿Qué es {appName}?</h2>
      <p>
        Es una app para limpiar la galería de tu iPhone sin revisarla completa.
        Junta lo que más suele estorbar y te lo muestra de una en una, para que
        decidas rápido.
      </p>

      <h2>Qué encuentra</h2>
      <section className={styles.features}>
        {finds.map((find) => (
          <div key={find.title} className={styles.card}>
            <h3>{find.title}</h3>
            <p>{find.text}</p>
          </div>
        ))}
      </section>

      <h2>Cómo funciona</h2>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <li key={step.title} className={styles.step}>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <img
              className={styles.screen}
              src={`${basePath}/${step.file}`}
              alt={step.alt}
              width={660}
              height={1434}
              loading='lazy'
            />
          </li>
        ))}
      </ol>

      <h2>Tus fotos no salen de tu iPhone</h2>
      <div className={styles.callout}>
        <p>
          La app revisa tu galería en tu propio teléfono. No tiene cuentas,
          servidores ni anuncios, y no recopila ningún dato. Solo borra lo que
          tú confirmas.
        </p>
        <p>
          <Link href={`${basePath}/privacidad`}>
            Lee la política de privacidad
          </Link>
        </p>
      </div>

      <h2>Información de la app</h2>
      <dl className={styles.facts}>
        <dt>Desarrollador</dt>
        <dd>{config.author}</dd>
        <dt>Precio</dt>
        <dd>Gratis</dd>
        <dt>Disponible en</dt>
        <dd>App Store de México</dd>
        <dt>Requiere</dt>
        <dd>iPhone con iOS 18 o posterior</dd>
        <dt>Idioma</dt>
        <dd>Español</dd>
        <dt>Datos recopilados</dt>
        <dd>Ninguno</dd>
        <dt>Contacto</dt>
        <dd>
          <a href={supportMailto}>{supportEmail}</a>
        </dd>
        <dt>Ayuda</dt>
        <dd>
          <Link href={`${basePath}/soporte`}>Soporte y preguntas</Link>
        </dd>
      </dl>

      <p className={styles.note}>
        Las fotos que aparecen en las pantallas son dibujos de ejemplo.
      </p>
    </AppPageLayout>
  )
}
