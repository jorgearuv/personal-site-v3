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
import styles from '@/components/products/products.module.css'
import * as config from '@/lib/config'

const site = {
  name: config.name,
  domain: config.domain,
  rootNotionPageId: config.rootNotionPageId,
  rootNotionSpaceId: config.rootNotionSpaceId,
  description: config.description
}

export default function ProductsPage() {
  return (
    <>
      <PageHead
        site={site}
        title={`Products · ${config.author}`}
        description={`Apps ${config.author} builds in spare time as experiments: ${appName} and Sendavia.`}
        url={`https://${config.domain}/products`}
        image={`https://${config.domain}/products/sendavia-jamay.jpg`}
      />

      <div className={styles.page}>
        <header className={styles.header}>
          <Link href='/'>{config.name}</Link>
        </header>

        <main className={styles.main}>
          <h1>Products</h1>
          <p className={styles.intro}>
            These are apps I’ve built in my spare time as experiments. They help
            me try out ideas and learn by doing, and I share them in case
            they’re useful to you too.
          </p>

          <article className={styles.product}>
            <Link
              href={basePath}
              className={styles.borronCover}
              aria-label={`About ${appName}`}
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
                <span className={styles.status}>Available for iPhone</span>
              </div>
              <p>
                Clean up your photo library with one finger. It finds memes,
                screenshots and large videos, and you decide what gets scribbled
                out and what stays. Everything happens on your iPhone. The app
                is in Spanish and available in Mexico.
              </p>
              {!isRenameLive && (
                <p className={styles.muted}>
                  It still appears as {formerAppName} on the App Store.
                </p>
              )}
              <p className={styles.links}>
                <Link href={basePath}>About {appName} (in Spanish)</Link>
                {appStoreUrl && <a href={appStoreUrl}>View on the App Store</a>}
              </p>
            </div>
          </article>

          <article className={styles.product}>
            <img
              className={styles.cover}
              src='/products/sendavia-jamay.jpg'
              alt='Illustration of the parish church in Jamay, Mexico, with the Sendavia name'
              width={1024}
              height={500}
            />
            <div className={styles.body}>
              <div className={styles.title}>
                <img
                  src='/products/sendavia.png'
                  alt=''
                  width={48}
                  height={48}
                />
                <h2>Sendavia</h2>
                <span className={styles.status}>
                  Coming soon to iPhone and Android
                </span>
              </div>
              <p>
                A guide to discovering Jamay, a town in Jalisco, Mexico, through
                its places and stories. It brings together a map, a list of
                places and audio guides in English and Spanish that you can
                listen to at your own pace.
              </p>
            </div>
          </article>
        </main>

        <Footer />
      </div>
    </>
  )
}
