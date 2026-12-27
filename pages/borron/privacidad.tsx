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
const lastUpdated = '26 de diciembre de 2026'

const privacyMailto = `mailto:${supportEmail}?subject=${encodeURIComponent(
  `Privacidad ${appName}`
)}`

export default function BorronPrivacyPage() {
  return (
    <AppPageLayout
      title={`Política de privacidad · ${appName}`}
      description={`Cómo ${appName} trata tu información: tus fotos no salen de tu iPhone y compartir errores y datos de uso es opcional.`}
      path={`${basePath}/privacidad`}
    >
      <h1>Política de privacidad</h1>
      <p className={styles.muted}>Última actualización: {lastUpdated}</p>

      <div className={styles.callout}>
        <p>
          <strong>En resumen:</strong> Tus fotos nunca salen de tu iPhone por
          causa de la app. {appName} solo envía reportes de errores y datos de
          uso si tú aceptas, y puedes cambiar de opinión cuando quieras.
        </p>
      </div>

      <p>
        Esta política explica cómo la app {appName} (“la app”), antes llamada{' '}
        {formerAppName} y desarrollada por {config.author}, con domicilio en C.
        Nicolás Bravo 935, San Carlos, 44460 Guadalajara, Jalisco, México, trata
        tu información. {config.author} es el responsable de tus datos.
      </p>

      <h2>Información que recopilamos</h2>
      <p>
        Hasta la versión 2.0, la app no recopila nada. Desde la versión 2.1, la
        primera vez que la abres te pregunta si quieres compartir reportes de
        errores y datos de uso. Si no aceptas, tampoco recopila nada. La app
        funciona igual en los dos casos.
      </p>
      <p>Si aceptas, se envía lo siguiente:</p>
      <ul>
        <li>
          <strong>Reportes de errores.</strong> Qué falló y en qué parte del
          código, los pasos que diste en la app antes del error, y cuándo abres
          y cierras la app. Sirven para encontrar y corregir fallas.
        </li>
        <li>
          <strong>Datos de uso.</strong> Cuándo abres la app, si diste acceso a
          tus fotos, cuánto tardó la revisión inicial, qué tipo de categoría
          revisas, si terminas la revisión y si confirmas el borrado. También
          cuántas fotos hay en tu galería, cuánto pesan, cuántas borras, cuánto
          espacio liberas en cada limpieza y cuánto llevas liberado en total.
          Esas cantidades se envían solo como un rango, por ejemplo “menos de
          5,000” o “de 1 a 5 GB”. Se incluye el país de tu cuenta de App Store,
          que no es tu ubicación. Sirven para saber qué mejorar y decidir qué
          funciones ofrecer, incluidas las de pago.
        </li>
        <li>
          <strong>Datos técnicos, con los dos anteriores.</strong> Modelo del
          iPhone, versión de iOS y de la app, idioma y región configurados,
          tamaño de pantalla, tipo de conexión, estado del iPhone (como batería
          y memoria) y un identificador al azar que crea cada servicio para tu
          instalación. No es tu nombre, tu correo ni tu Apple ID.
        </li>
      </ul>
      <p>
        La app nunca envía tus fotos o videos, sus nombres, fechas, ubicación o
        identificadores, ni qué año elegiste revisar. No tiene cuentas de
        usuario ni publicidad, y no te rastrea en otras apps o sitios.
      </p>

      <h2>Quién procesa esos datos</h2>
      <p>
        Dos servicios los guardan y procesan por encargo nuestro. No los
        vendemos ni los compartimos con nadie más.
      </p>
      <ul>
        <li>
          <strong>Sentry</strong> recibe los reportes de errores y los conserva
          30 días.{' '}
          <a href='https://sentry.io/privacy/'>
            Política de privacidad de Sentry
          </a>
          .
        </li>
        <li>
          <strong>PostHog</strong> recibe los datos de uso y los conserva hasta
          2 años.{' '}
          <a href='https://posthog.com/privacy'>
            Política de privacidad de PostHog
          </a>
          .
        </li>
      </ul>
      <p>
        Sus servidores están en Estados Unidos. Al recibir cualquier conexión
        pueden ver tu dirección IP. Los dos están configurados para no guardarla
        ni calcular tu ubicación con ella.
      </p>

      <h2>Cómo cambiar de opinión y ejercer tus derechos</h2>
      <ul>
        <li>
          En la app, abre <strong>Más opciones</strong> y apaga{' '}
          <strong>Reportes de errores</strong>, <strong>Datos de uso</strong> o
          ambos. Desde ese momento dejan de recopilarse. Lo que ya se había
          recopilado puede terminar de enviarse.
        </li>
        <li>
          Para acceder a tus datos, corregirlos, cancelarlos u oponerte a su uso
          (derechos ARCO), escribe a <a href={privacyMailto}>{supportEmail}</a>.
          Respondemos en un máximo de 20 días hábiles. Como no sabemos quién
          eres, quizá te pidamos datos para ubicar tu instalación, como el
          modelo de tu iPhone y cuándo usaste la app.
        </li>
      </ul>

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
        Para funcionar, la app guarda en tu iPhone la lista de fotos que
        decidiste conservar (para no volver a mostrártelas) y el total de
        espacio que has liberado. También guarda un índice de tus fotos y
        videos, con el identificador, el tipo, las fechas y el tamaño de cada
        uno (para no revisarlos todos cada vez que abres la app), y tu respuesta
        sobre compartir datos. La lista y el índice no se envían a ninguna
        parte. El total solo se envía si aceptas compartir datos de uso, y como
        un rango. Todo se elimina de tu iPhone al borrar la app. Si haces copias
        de seguridad de tu iPhone, Apple puede incluirlo en ellas, excepto el
        índice.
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
        La app no pregunta tu edad ni está dirigida a menores. Si eres menor de
        edad, pide a tu mamá, papá o tutor que decida contigo si compartir
        reportes de errores y datos de uso.
      </p>

      <h2>Cambios a esta política</h2>
      <p>
        Si esta política cambia, publicaremos la nueva versión en esta página
        con su fecha de actualización. Si vamos a recopilar algo nuevo, la app
        te lo preguntará antes.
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
