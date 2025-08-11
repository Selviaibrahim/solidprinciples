export interface PaymentMethod {
  pay(amount: number): void;
}

export class CardPayment implements PaymentMethod {
  pay(amount: number) {
    console.log(`Paid $${amount} with card`);
  }
}

export class CashPayment implements PaymentMethod {
  pay(amount: number) {
    console.log(`Paid $${amount} with cash`);
  }
}
