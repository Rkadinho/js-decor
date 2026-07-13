export interface ItemFesta {
  id: string;
  name: string;
  type: 'kit-pronto' | 'avulso';
  category: 'moveis' | 'paineis' | 'temas-completos' | 'iluminacao' | 'baloes';
  price: number;
  imageUrl: string;
  description: string;
}
