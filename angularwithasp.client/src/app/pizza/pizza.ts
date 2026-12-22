import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface PizzaItem {
  id: number;
  name: string;
  description: string;
  price: number;
  size: string;
  category: string;
  stock: number;
  isAvailable: boolean;
}

interface CartItem {
  pizza: PizzaItem;
  quantity: number;
}

@Component({
  selector: 'app-pizza',
  standalone: false,
  styleUrl: './pizza.css',
  templateUrl: './pizza.html',
})
export class Pizza implements OnInit {
  public pizzas = signal<PizzaItem[]>([]);
  public loading = signal(true);
  public error = signal('');
  public cart = signal<CartItem[]>([]);
  public message = signal('');

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadPizzas();
  }

  loadPizzas(): void {
    this.loading.set(true);
    this.http.get<PizzaItem[]>('/api/pizzas').subscribe({
      next: (data) => {
        this.pizzas.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Pizza load nahi hue. Backend chal raha hai?');
        this.loading.set(false);
      }
    });
  }

  addToCart(pizza: PizzaItem): void {
    this.message.set('');
    const items = [...this.cart()];
    const found = items.find(i => i.pizza.id === pizza.id);
    if (found) {
      found.quantity++;
    } else {
      items.push({ pizza: pizza, quantity: 1 });
    }
    this.cart.set(items);
  }
    getQty(pizza: PizzaItem): number {
    const found = this.cart().find(i => i.pizza.id === pizza.id);
    return found ? found.quantity : 0;
  }

  removeFromCart(pizza: PizzaItem): void {
    const items = [...this.cart()];
    const found = items.find(i => i.pizza.id === pizza.id);
    if (!found) return;
    found.quantity--;
    if (found.quantity <= 0) {
      this.cart.set(items.filter(i => i.pizza.id !== pizza.id));
    } else {
      this.cart.set(items);
    }
  }

  cartTotal(): number {
    return this.cart().reduce((sum, i) => sum + i.pizza.price * i.quantity, 0);
  }

  placeOrder(name: string, phone: string, address: string): void {
    if (this.cart().length === 0) {
      this.message.set('Please Put a Pizza into cart.');
      return;
    }
    if (!name || !phone || !address) {
      this.message.set('Name, phone and address all three are required.');
      return;
    }

    const order = {
      customerName: name,
      phone: phone,
      address: address,
      items: this.cart().map(i => ({ pizzaId: i.pizza.id, quantity: i.quantity }))
    };

    this.http.post('/api/orders', order).subscribe({
      next: () => {
        this.message.set('Order placed successfully! Kindly check your order status on the Orders page.');
        this.cart.set([]);
        this.loadPizzas();
      },
      error: (err) => {
        console.error(err);
        this.message.set('Order not successful.  visit Console .');
      }
    });
  }
}
