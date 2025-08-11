// Base class for any menu item
export class MenuItem {
  public name: string;
  public price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

export class Burger extends MenuItem {
  constructor() {
    super("Burger", 50); // name, price
  }
}

export class Pizza extends MenuItem {
  constructor() {
    super("Pizza", 80);
  }
}

export class Salad extends MenuItem {
  constructor() {
    super("Salad", 30);
  }
}
