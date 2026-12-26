export const appName = 'Borrón'
export const formerAppName = 'Limpia Fotos'
export const supportEmail = 'soporte@jorgearuv.dev'
export const basePath = '/borron'

// The App Store still shows the former name until version 2.0 is out. Set this
// to true that day to drop the notes about the previous version.
export const isRenameLive = false

export const appStoreUrl: string | null =
  'https://apps.apple.com/mx/app/id6822496454'

export const supportMailto = `mailto:${supportEmail}?subject=${encodeURIComponent(
  `Soporte ${appName}`
)}`
