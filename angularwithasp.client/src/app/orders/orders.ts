import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface OrderItem {
  id: number;
  pizzaId: number;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  subTotal: number;
  discount: number;
  total: number;
  createdAt: string;
  items: OrderItem[];
}

@Component({
  selector: 'app-orders',
  standalone: false,
  styleUrl: './orders.css',
  templateUrl: './orders.html',
})
export class Orders implements OnInit {
  public orders = signal<Order[]>([]);
  public loading = signal(true);
  public error = signal('');

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Order[]>('/api/orders').subscribe({
      next: (data) => {
        this.orders.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Orders load nahi hue.');
        this.loading.set(false);
      }
    });
  }
}
