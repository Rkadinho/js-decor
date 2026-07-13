import { Temas } from "../models/temas.model";

export const MOCK_TEMAS_HUB: Temas[] = [
  {
    id: 'infantil',
    title: 'Infantil',
    description: 'Kits completos com os personagens favoritos dos pequenos.',
    imageUrl: 'assets/infantil.jpg',
    routeParam: 'infantil'
  },
  {
    id: 'casamento',
    title: 'Casamentos & Noivados',
    description: 'Decorações minimalistas e sofisticadas para o seu grande dia.',
    imageUrl: 'assets/casamento.jpg',
    routeParam: 'casamento-noivado'
  },
  {
    id: 'cha-revelacao',
    title: 'Chá Revelação',
    description: 'Cenários mágicos e delicados para descobrir o novo amor da família.',
    imageUrl: 'assets/cha-revelacao.jpg',
    routeParam: 'cha-revelacao'
  },
  {
    id: 'aniversario',
    title: 'Aniversário',
    description: 'Painéis modernos, balões desconstruídos e balcões premium.',
    imageUrl: 'assets/aniversario.jpg',
    routeParam: 'aniversario'
  },
  {
    id: 'monte-sua-festa',
    title: 'Monte sua Própria Decoração',
    description: 'Escolha móveis e itens avulsos do seu jeito e monte seu orçamento.',
    imageUrl: 'assets/infantil2.jpg',
    isCustomFlow: true
  }
];
