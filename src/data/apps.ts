export type FeaturedApp = { name: string; icon: string; rounded: boolean }

export const featuredApps: FeaturedApp[] = [
  { name: 'Disney+', icon: '/apps/disney.png', rounded: true },
  { name: 'Max', icon: '/apps/max.png', rounded: true },
  { name: 'Globoplay', icon: '/apps/globoplay.png', rounded: true },
  { name: 'Apple TV+', icon: '/apps/appletv.png', rounded: false },
  { name: 'Kaspersky', icon: '/apps/kaspersky.png', rounded: true },
  { name: 'PlayKids', icon: '/apps/playkids.png', rounded: false },
]

export const appCategories: string[] = [
  '🎬 Streaming',
  '🎵 Música',
  '👶 Infantil',
  '📚 Leitura',
  '❤️ Saúde',
  '🎮 Games',
  '🛡️ Segurança',
  '🌐 Lifestyle',
]
