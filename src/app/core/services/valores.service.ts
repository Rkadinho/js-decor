import { computed, Injectable, signal } from '@angular/core';
import { ItemFesta } from '../models/itemFesta.model';

@Injectable({
  providedIn: 'root'
})
export class ValoresService {
  customOrderItems = signal<ItemFesta[]>([]);

  totalPrice = computed(() => {
    return this.customOrderItems().reduce((sum, item) => sum + item.price, 0);
  });

  addItem(item: ItemFesta) {
    this.customOrderItems.update(items => [...items, item]);
  }

  removeItem(itemId: string) {
    this.customOrderItems.update(items => items.filter(item => item.id !== itemId));
  }

  clear() {
    this.customOrderItems.set([]);
  }

}
