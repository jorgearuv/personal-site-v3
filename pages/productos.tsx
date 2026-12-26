import Link from 'next/link'

import {
  appName,
  appStoreUrl,
  basePath,
  formerAppName,
  isRenameLive
} from '@/components/borron/app-info'
import { Footer } from '@/components/Footer'
import { PageHead } from '@/components/PageHead'
import styles from '@/components/productos/productos.module.css'
import * as config from '@/lib/config'

const site = {
  name: config.name,
  domain: config.domain,
  rootNotionPageId: config.rootNotionPageId,
  rootNotionSpaceId: config.rootNotionSpaceId,
  description: config.description
}

export default function ProductosPage() {
  return (
    <>
      <PageHead
        site={site}
        title={`Productos · ${config.author}`}
        description={`Aplicaciones que ${config.author} hace en su tiempo libre para experimentar: ${appName} y Sendavia.`}
        url={`https://${config.domain}/productos`}
        image={`https://${config.domain}/productos/sendavia-jamay.jpg`}
      />

      <div className={styles.page}>
        <header className={styles.header}>
          <Link href='/'>{config.name}</Link>
        </header>

        <main className={styles.main}>
          <h1>Productos</h1>
          <p className={styles.intro}>
            Estas son aplicaciones que he hecho en mi tiempo libre, como parte
            de mi experimentación. Me sirven para probar ideas y aprender
            haciendo, y las comparto por si también te sirven a ti.
          </p>

          <article className={styles.product}>
            <Link
              href={basePath}
              className={styles.borronCover}
              aria-label={`Conoce ${appName}`}
            >
              {['inicio', 'tachar', 'conservar'].map((screen) => (
                <img
                  key={screen}
                  src={`${basePath}/${screen}.jpg`}
                  alt=''
                  width={660}
                  height={1434}
                />
              ))}
            </Link>
            <div className={styles.body}>
              <div className={styles.title}>
                <img
                  src={`${basePath}/icon.png`}
                  alt=''
                  width={48}
                  height={48}
                />
                <h2>{appName}</h2>
                <span className={styles.status}>Disponible para iPhone</span>
              </div>
              <p>
                Limpia tu galería con un dedo. Encuentra memes, capturas y
                videos pesados, y tú decides qué se tacha y qué se queda. Todo
                se revisa en tu iPhone.
              </p>
              {!isRenameLive && (
                <p className={styles.muted}>
                  En el App Store todavía aparece como {formerAppName}.
                </p>
              )}
              <p className={styles.links}>
                <Link href={basePath}>Conoce {appName}</Link>
                {appStoreUrl && <a href={appStoreUrl}>Ver en el App Store</a>}
              </p>
            </div>
          </article>

          <article className={styles.product}>
            <img
              className={styles.cover}
              src='/productos/sendavia-jamay.jpg'
              alt='Ilustración de la parroquia de Jamay con el lema de Sendavia: Jamay, en cada historia'
              width={1024}
              height={500}
            />
            <div className={styles.body}>
              <div className={styles.title}>
                <img
                  src='/productos/sendavia.png'
                  alt=''
                  width={48}
                  height={48}
                />
                <h2>Sendavia</h2>
                <span className={styles.status}>
                  Próximamente para iPhone y Android
                </span>
              </div>
              <p>
                Una guía para descubrir Jamay, Jalisco, a través de sus lugares
                y sus historias. Reúne un mapa, una lista de lugares y
                audioguías en español e inglés que puedes escuchar a tu ritmo.
              </p>
            </div>
          </article>
        </main>

        <Footer />
      </div>
    </>
  )
}
