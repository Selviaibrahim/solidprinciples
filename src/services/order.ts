import { MenuItem } from "../models/MenuItem.js";

export class Order {
  public items: MenuItem[] = [];

  addItem(item: MenuItem) {
    this.items.push(item);
  }

  getTotal(): number {
    return this.items.reduce((sum, it) => sum + it.price, 0);
  }

  listItems(): string[] {
    return this.items.map(it => it.name);
  }

  clear() {
    this.items = [];
  }
}
