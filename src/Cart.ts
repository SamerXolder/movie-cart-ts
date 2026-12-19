import { Product } from './Product';

export class Cart {
  private items: Product[] = [];

  add(item: Product): void {
    this.items.push(item);
  }

  getList(): Product[] {
    return [...this.items];
  }

  getTotalPrice(): number {
    return this.items.reduce((sum: number, item: Product) => sum + item.price, 0);
  }

  getTotalPriceWithDiscount(discount: number): number {
    return this.getTotalPrice() * (1 - discount / 100);
  }

  remove(id: number): void {
    this.items = this.items.filter((item: Product) => item.id !== id);
  }
}