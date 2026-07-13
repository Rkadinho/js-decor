import { ItemFesta } from "../models/itemFesta.model";

export const MOCK_ITENS_FESTA: ItemFesta[] = [
  {
    id: 'k1',
    name: 'Combo Premium Astronauta',
    type: 'kit-pronto',
    category: 'temas-completos',
    price: 350.00,
    imageUrl: 'assets/mock/kit-astronauta.jpg',
    description: 'Painel redondo romano, trio de cilindros com capas, 5 bonecos de feltro e tapete estelar.'
  },
  {
    id: 'k2',
    name: 'Combo Pocket Dinossauros',
    type: 'kit-pronto',
    category: 'temas-completos',
    price: 180.00,
    imageUrl: 'assets/mock/kit-dino.jpg',
    description: 'Mini mesa decorativa, 3 displays de mesa, 1 painel de tecido e 2 boleiras.'
  },
  {
    id: 'a1',
    name: 'Mesa Cilindro G (Unidade)',
    type: 'avulso',
    category: 'moveis',
    price: 40.00,
    imageUrl: 'assets/mock/cilindro.jpg',
    description: 'Mesa cilíndrica de MDF cru ou branca.'
  },
  {
    id: 'a2',
    name: 'Refletor LED RGB Neon',
    type: 'avulso',
    category: 'iluminacao',
    price: 25.00,
    imageUrl: 'assets/mock/led.jpg',
    description: 'Iluminação cênica com controle remoto de cores.'
  },
  {
    id: 'a3',
    name: 'Arco de Balões Desconstruído (Metro)',
    type: 'avulso',
    category: 'baloes',
    price: 60.00,
    imageUrl: 'assets/mock/baloes.jpg',
    description: 'Arco de balões premium montado no local (valor por metro).'
  }
];
