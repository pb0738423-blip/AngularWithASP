import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface LowStockItem {
  name: string;
  stock: number;
  price: number;
}

interface DashboardData {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  lowStockCount: number;
  lowStockItems: LowStockItem[];
}

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  data = signal<DashboardData | null>(null);
  loading = signal(true);
  error = signal('');

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading.set(true);
    this.http.get<DashboardData>('/api/dashboard').subscribe({
      next: (result) => {
        this.data.set(result);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Dashboard load nahi hua. Console dekho.');
        this.loading.set(false);
      }
    });
  }
}
