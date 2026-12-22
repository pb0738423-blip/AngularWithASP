import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-weather',
  standalone: false,
  styleUrl: './weather.css',
  templateUrl: './weather.html',
})
export class Weather implements OnInit {

  public forecasts = signal<WeatherForecast[]>([]);

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getForecasts();
  }

  getForecasts() {
    this.http.get<WeatherForecast[]>('/weatherforecast').subscribe({
      next: (result) => {
        console.log('API Response:', result);
        this.forecasts.set(result);
      },
      error: (error) => {
        console.error('API Error:', error);
      }
    });
  }

  protected readonly title = signal('angularwithasp.client');
    avgTemp(): number {
    const data = this.forecasts();
    if (data.length === 0) return 0;
    const total = data.reduce((sum, f) => sum + f.temperatureC, 0);
    return Math.round((total / data.length) * 10) / 10;
  }

  bgColor(): string {
    const avg = this.avgTemp();
    if (avg < 0) return '#90caf9';
    if (avg < 15) return '#bbdefb';
    if (avg < 25) return '#c8e6c9';
    if (avg < 35) return '#ffe0b2';
    return '#ffcdd2';
  }
}
