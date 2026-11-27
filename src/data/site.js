/**
 * Conteúdo do site da Ruiz Tech 3D.
 *
 * Para trocar as fotos dos anúncios (galeria), basta substituir o valor de
 * `image` em cada item de `showcaseItems` por outra URL ou por um arquivo
 * colocado em `public/` (ex.: "/minha-foto.jpg").
 */

const instagram =
  'https://www.instagram.com/ruizimpressao3d?bqrl=MXFhbGhnbWZtc2RpNg=='

const photo = (id, width = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`

export const site = {
  name: 'Ruiz Tech 3D',
  tagline: 'Serviço de impressão 3D personalizada',
  subtitle: 'Sua imaginação pode se tornar realidade',
  instagram,
  /** Link aberto pelos botões "Solicitar orçamento técnico" e "Entre em contato". */
  contactLink: instagram,
}

/** Galeria de exemplos (estilo Webmotors): somente imagem + nome. */
export const showcaseItems = [
  {
    id: 'chaveiros',
    label: 'Chaveiros personalizados',
    image: photo(35101964),
    alt: 'Chaveiros coloridos com personagens pintados à mão',
  },
  {
    id: 'chaveiro-time',
    label: 'Chaveiro de time',
    image: photo(13926006),
    alt: 'Chaveiro de time em close, com escudo em alto-relevo',
  },
  {
    id: 'caneca-time',
    label: 'Caneca de time em alto-relevo',
    image: photo(4466240),
    alt: 'Canecas com relevo e acabamento artesanal sobre mesa de mármore',
  },
  {
    id: 'caneca',
    label: 'Caneca personalizada',
    image: photo(4830752),
    alt: 'Caneca de cerâmica personalizada vista de cima',
  },
  {
    id: 'sensorial',
    label: 'Brinquedo sensorial articulado',
    image: photo(11477550),
    alt: 'Brinquedo sensorial articulado colorido nas mãos',
  },
  {
    id: 'sensorial-2',
    label: 'Brinquedo sensorial',
    image: photo(1330638),
    alt: 'Brinquedo sensorial giratório amarelo sobre fundo azul',
  },
]

/** Faixa animada de fotos entre a entrada e a galeria. */
export const stripImages = [
  { id: 's1', image: photo(31137405, 700), alt: 'Impressora 3D imprimindo uma peça' },
  { id: 's2', image: photo(15862154, 700), alt: 'Chaveiro em formato de peixe dourado' },
  { id: 's3', image: photo(8617550, 700), alt: 'Brinquedo sensorial colorido' },
  { id: 's4', image: photo(30720501, 700), alt: 'Impressão 3D em close com iluminação neon' },
  { id: 's5', image: photo(8148534, 700), alt: 'Brinquedo sensorial sobre papéis coloridos' },
  { id: 's6', image: photo(20326699, 700), alt: 'Peça impressa em 3D recém-saída da impressora' },
]

export const steps = [
  {
    number: '01',
    title: 'Envie sua ideia',
    text: 'Mande uma referência, um nome ou um desenho. A gente entende exatamente o que você quer criar.',
  },
  {
    number: '02',
    title: 'Modelagem sob medida',
    text: 'Transformamos a sua ideia em um modelo 3D pronto para ser impresso, com todos os detalhes.',
  },
  {
    number: '03',
    title: 'Produção e entrega',
    text: 'Imprimimos, finalizamos e entregamos a peça pronta para usar, presentear ou vender.',
  },
]

export const quoteItems = [
  'Chaveiros personalizados',
  'Canecas de time em alto-relevo',
  'Brinquedos sensoriais articulados',
  'Peças sob medida para o seu projeto',
]
