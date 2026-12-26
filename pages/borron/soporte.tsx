import Link from 'next/link'

import {
  appName,
  basePath,
  formerAppName,
  isRenameLive,
  supportEmail,
  supportMailto
} from '@/components/borron/app-info'
import { AppPageLayout } from '@/components/borron/AppPageLayout'
import styles from '@/components/borron/borron.module.css'

export default function BorronSupportPage() {
  return (
    <AppPageLayout
      title={`Soporte · ${appName}`}
      description={`Ayuda y contacto para ${appName}, antes ${formerAppName}.`}
      path={`${basePath}/soporte`}
    >
      <h1>Soporte</h1>
      <p>
        ¿Tienes un problema, una duda o una idea para {appName}? Escríbeme y te
        respondo personalmente.
      </p>

      <div className={styles.callout}>
        <p>
          <strong>Correo:</strong> <a href={supportMailto}>{supportEmail}</a>
        </p>
        <p className={styles.muted}>
          Respondo en un máximo de 48 horas hábiles. Si es un error, incluye el
          modelo de tu iPhone y tu versión de iOS (Ajustes → General →
          Información).
        </p>
      </div>

      <a className={styles.button} href={supportMailto}>
        Escribir a soporte
      </a>

      <h2>Preguntas frecuentes</h2>
      <div className={styles.faq}>
        <details>
          <summary>¿Qué pasó con {formerAppName}?</summary>
          <p>
            Ahora se llama {appName}. Es la misma app con otro nombre y otro
            diseño. Llega como una actualización normal, sin descargar nada
            aparte.
          </p>
          {!isRenameLive && (
            <p>
              La actualización todavía no sale. Mientras tanto, en tu iPhone y
              en Ajustes la app se sigue llamando {formerAppName}.
            </p>
          )}
        </details>

        <details>
          <summary>¿Cómo recupero una foto que borré por error?</summary>
          <p>
            Todo lo que borras con {appName} va a la papelera de Fotos y se
            puede recuperar durante 30 días:
          </p>
          <ol>
            <li>Abre la app Fotos.</li>
            <li>
              Entra a <strong>Eliminados recientemente</strong> (en la sección
              Utilidades).
            </li>
            <li>
              Selecciona la foto y toca <strong>Recuperar</strong>.
            </li>
          </ol>
        </details>

        <details>
          <summary>Taché una foto por error, ¿ya se borró?</summary>
          <p>
            No. Al tacharla solo queda marcada. Toca la flecha de{' '}
            <strong>Deshacer</strong> para regresar a la anterior. Se borra
            hasta que tocas <strong>Borrar</strong> y confirmas en el aviso de
            iOS.
          </p>
        </details>

        <details>
          <summary>¿Mis fotos salen de mi teléfono?</summary>
          <p>
            No. {appName} revisa tu galería directamente en tu iPhone. No hay
            cuentas ni servidores, y la app no envía tus fotos ni ningún otro
            dato a ninguna parte.
          </p>
        </details>

        <details>
          <summary>¿Por qué la app pide acceso a mis fotos?</summary>
          <p>
            Lo necesita para encontrar memes, capturas y videos pesados, y para
            borrar lo que tú elijas. iOS siempre te pide confirmar antes de
            borrar.
          </p>
        </details>

        <details>
          <summary>No aparecen todas mis fotos</summary>
          <p>Hay dos razones comunes:</p>
          <ul>
            <li>
              <strong>Le diste acceso solo a algunas fotos.</strong> Ve a{' '}
              <strong>Ajustes → Apps → {appName} → Fotos</strong> y elige{' '}
              <strong>Acceso completo</strong>.
            </li>
            <li>
              <strong>Ya las habías conservado.</strong> Lo que conservas no
              vuelve a aparecer. Más abajo explico cómo volver a verlo.
            </li>
          </ul>
        </details>

        <details>
          <summary>
            ¿Cómo sabe la app qué es un meme o una foto recibida?
          </summary>
          <p>
            Busca imágenes que no parecen tomadas con una cámara. Las que llegan
            por WhatsApp o se descargan casi nunca traen la ubicación ni la
            marca de la cámara. Puede equivocarse con algunas, por eso nada se
            borra sin que tú lo decidas.
          </p>
        </details>

        <details>
          <summary>Conservé una foto por error, ¿cómo la vuelvo a ver?</summary>
          <p>
            Si acabas de conservarla, toca la flecha de{' '}
            <strong>Deshacer</strong>. Si ya saliste, baja hasta el final de la
            pantalla de inicio y toca <strong>Revisar todo otra vez</strong>.
            Volverás a ver todo lo que habías conservado, no solo esa foto. No
            se borra nada.
          </p>
          {!isRenameLive && (
            <p>
              Si tu app todavía se llama {formerAppName}, toca el menú{' '}
              <strong>⋯</strong> del inicio y elige{' '}
              <strong>Volver a mostrar las que conservé</strong>.
            </p>
          )}
        </details>

        <details>
          <summary>Borré fotos pero mi iPhone sigue igual de lleno</summary>
          <p>
            El espacio se libera por completo cuando las fotos salen de{' '}
            <strong>Eliminados recientemente</strong>: después de 30 días, o
            antes si las borras desde ahí. Si usas iCloud con “Optimizar
            almacenamiento”, el tamaño que muestra la app es el del archivo
            original.
          </p>
        </details>

        <details>
          <summary>¿Qué necesito para usar {appName}?</summary>
          <p>Un iPhone con iOS 18 o posterior.</p>
        </details>
      </div>

      <p className={styles.muted}>
        Consulta también la{' '}
        <Link href={`${basePath}/privacidad`}>Política de privacidad</Link>.
      </p>
    </AppPageLayout>
  )
}
