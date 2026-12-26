import Link from 'next/link'

import {
  appName,
  basePath,
  formerAppName,
  supportEmail,
  supportMailto
} from '@/components/borron/app-info'
import { AppPageLayout } from '@/components/borron/AppPageLayout'
import styles from '@/components/borron/borron.module.css'
import * as config from '@/lib/config'

// Pon la fecha del día en que se publique.
const lastUpdated = '25 de diciembre de 2026'

export default function BorronPrivacyPage() {
  return (
    <AppPageLayout
      title={`Política de privacidad · ${appName}`}
      description={`Cómo ${appName} trata tu información: no recopila ningún dato.`}
      path={`${basePath}/privacidad`}
    >
      <h1>Política de privacidad</h1>
      <p className={styles.muted}>Última actualización: {lastUpdated}</p>

      <div className={styles.callout}>
        <p>
          <strong>En resumen:</strong> {appName} no recopila, guarda en
          servidores ni comparte ningún dato personal. Tus fotos nunca salen de
          tu iPhone por causa de la app.
        </p>
      </div>

      <p>
        Esta política explica cómo la app {appName} (“la app”), antes llamada{' '}
        {formerAppName} y desarrollada por {config.author}, trata tu
        información.
      </p>

      <h2>Responsable y contacto</h2>
      <p>
        El responsable de la app es {config.author}, desarrollador independiente
        en México. Para cualquier duda de privacidad, escribe a{' '}
        <a href={supportMailto}>{supportEmail}</a>.
      </p>

      <h2>Información que recopilamos</h2>
      <p>
        Ninguna. La app no tiene cuentas de usuario, no usa servidores propios,
        no incluye publicidad ni herramientas de analítica o rastreo, y no
        integra servicios de terceros que recopilen datos.
      </p>

      <h2>Acceso a tus fotos</h2>
      <p>
        La app pide acceso a tu galería únicamente para mostrarte tus fotos y
        videos, clasificarlos (por ejemplo, capturas de pantalla o videos
        pesados) y borrar los que tú elijas. Todo este análisis ocurre en tu
        iPhone.
      </p>
      <ul>
        <li>La app no sube, copia ni envía tus fotos a ninguna parte.</li>
        <li>
          Antes de borrar, iOS siempre te pide confirmación, y lo borrado queda
          30 días en “Eliminados recientemente”.
        </li>
        <li>
          Si tus fotos o videos están guardados en iCloud, iOS puede
          descargarlos desde iCloud para mostrártelos. Esa conexión ocurre entre
          tu iPhone y Apple, según la política de privacidad de Apple.
        </li>
        <li>
          Puedes cambiar o retirar el permiso en cualquier momento en Ajustes →
          Apps → {appName} → Fotos.
        </li>
      </ul>

      <h2>Información guardada en tu dispositivo</h2>
      <p>
        Para funcionar, la app guarda solo en tu iPhone: la lista de fotos que
        decidiste conservar (para no volver a mostrártelas) y el total de
        espacio que has liberado. La app no envía esta información a ninguna
        parte, y se elimina de tu iPhone al borrar la app. Si haces copias de
        seguridad de tu iPhone, Apple puede incluirla en ellas.
      </p>

      <h2>Con quién compartimos datos</h2>
      <p>
        Con nadie. La app no envía datos a su desarrollador ni a terceros, y no
        los vende.
      </p>

      <h2>Cómo se protege tu información</h2>
      <p>
        Tus fotos se quedan en la app Fotos y lo poco que guarda {appName} vive
        en el espacio privado que iOS da a cada app. Como nada se envía a un
        servidor, no existe una copia tuya fuera de tu iPhone y de los respaldos
        que hagas con Apple.
      </p>

      <h2>Cuánto se conserva y cómo borrarlo</h2>
      <p>
        La lista de fotos conservadas y el total liberado se quedan en tu iPhone
        mientras tengas la app. Puedes borrar la lista desde la app, o eliminar
        todo al desinstalarla. No hay cuentas ni datos en servidores que
        solicitar o borrar.
      </p>

      <h2>Si escribes a soporte</h2>
      <p>
        Recibo tu correo y lo que decidas contarme, y lo uso solo para
        responderte. Puedes pedirme que borre la conversación.
      </p>

      <h2>Compras</h2>
      <p>
        Si en el futuro la app ofrece compras dentro de la app, Apple las
        procesa. No recibimos tus datos de pago.
      </p>

      <h2>Menores de edad</h2>
      <p>
        La app no recopila datos de ninguna persona, incluidos menores de edad.
      </p>

      <h2>Cambios a esta política</h2>
      <p>
        Si esta política cambia, publicaremos la nueva versión en esta página
        con su fecha de actualización.
      </p>

      <h2>Contacto</h2>
      <p>
        Si tienes preguntas sobre esta política o sobre tus datos, escribe a{' '}
        <a href={supportMailto}>{supportEmail}</a> o visita{' '}
        <Link href={`${basePath}/soporte`}>Soporte</Link>.
      </p>

      <p className={styles.muted}>
        Esta política aplica a la app {appName}. El sitio web {config.domain}{' '}
        usa herramientas de analítica web para contar visitas.
      </p>
    </AppPageLayout>
  )
}
