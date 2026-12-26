import type * as React from 'react'
import { Bagel_Fat_One } from 'next/font/google'
import Link from 'next/link'

import { Footer } from '@/components/Footer'
import { PageHead } from '@/components/PageHead'
import * as config from '@/lib/config'

import { appName, basePath } from './app-info'
import styles from './borron.module.css'

const stickerFont = Bagel_Fat_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-sticker'
})

const site = {
  name: config.name,
  domain: config.domain,
  rootNotionPageId: config.rootNotionPageId,
  rootNotionSpaceId: config.rootNotionSpaceId,
  description: config.description
}

const navLinks = [
  { href: basePath, label: 'Inicio' },
  { href: `${basePath}/soporte`, label: 'Soporte' },
  { href: `${basePath}/privacidad`, label: 'Privacidad' }
]

export function AppPageLayout({
  title,
  description,
  path,
  children
}: {
  title: string
  description: string
  path: string
  children: React.ReactNode
}) {
  return (
    <>
      <PageHead
        site={site}
        title={title}
        description={description}
        url={`https://${config.domain}${path}`}
        image={`https://${config.domain}${basePath}/icon.png`}
      />

      <div className={`${styles.page} ${stickerFont.variable}`}>
        <header className={styles.header}>
          <Link href={basePath} className={styles.brand}>
            <img src={`${basePath}/icon.png`} alt='' width={28} height={28} />
            <span>{appName}</span>
          </Link>

          <nav className={styles.nav}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={link.href === path ? styles.active : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </header>

        <main className={styles.main}>{children}</main>

        <p className={styles.byline}>
          Una app de <Link href='/'>{config.author}</Link> ·{' '}
          <Link href='/products'>Más productos</Link> · Hecha en México 🇲🇽
        </p>

        <p className={styles.legal}>
          Apple, iPhone, iCloud y App Store son marcas de Apple Inc.,
          registradas en Estados Unidos y en otros países.
        </p>

        <Footer />
      </div>
    </>
  )
}
