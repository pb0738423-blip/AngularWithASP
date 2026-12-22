import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Customer {
  customerName: string;
  phone: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  lastOrder: string;
}

@Component({
  selector: 'app-customers',
  standalone: false,
  styleUrl: './customers.css',
  templateUrl: './customers.html',
})
export class Customers implements OnInit {
  public customers = signal<Customer[]>([]);
  public loading = signal(true);
  public error = signal('');

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Customer[]>('/api/customers').subscribe({
      next: (data) => {
        this.customers.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Customers load nahi hue.');
        this.loading.set(false);
      }
    });
  }
}
