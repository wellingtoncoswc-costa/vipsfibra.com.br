export const CONTACTS = {
  whatsapp: '5573982297576',
  phone0800: '08001010202',
  phone0800Display: '0800 101 0202',
  email: 'contato@vipsfibra.com.br',
  address: {
    street: 'Rua Santos Dumont, 110',
    district: 'Centro, Itabela/BA',
  },
  instagram: 'https://www.instagram.com/vips.fibra/',
} as const

export function waLink(message: string): string {
  return `https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(message)}`
}

export const WA_MESSAGES = {
  assinar: "Olá! Gostaria de assinar um plano Vip's Fibra.",
  conhecerPlanos: "Olá! Gostaria de conhecer os planos Vip's Fibra.",
  infoGeral: "Olá! Gostaria de mais informações sobre os planos Vip's Fibra.",
  cobertura: "Olá! Quero verificar se minha rua/bairro tem cobertura da Vip's Fibra.",
  rural: "Olá! Tenho interesse na internet rural da Vip's Fibra. Pode me dar mais informações?",
  apps: "Olá! Quero saber mais sobre os apps e serviços disponíveis no meu plano Vip's Fibra.",
  movel: "Olá! Gostaria de conhecer os planos de celular da Vip's Móvel.",
  atendimento: "Olá! Preciso de ajuda com minha assinatura Vip's Fibra.",
} as const
