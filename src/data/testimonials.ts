export type Testimonial = {
  /** O que o cliente disse, em uma ou duas frases. */
  quote: string
  /** Nome como o cliente autorizou aparecer, por exemplo "Maria S.". */
  name: string
  /** Cidade ou comunidade do cliente. */
  city: string
}

/**
 * Depoimentos reais de clientes, com autorização de cada um.
 * Enquanto a lista estiver vazia, a seção não aparece no site.
 *
 * Para adicionar, copie o modelo abaixo para dentro dos colchetes:
 *   { quote: 'Frase do cliente.', name: 'Nome S.', city: 'Itabela' },
 */
export const testimonials: Testimonial[] = []
