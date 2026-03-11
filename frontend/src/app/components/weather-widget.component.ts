import { Component, OnInit } from '@angular/core';
import { WeatherService, Weather } from '../services/weather.service';

@Component({
  selector: 'app-weather-widget',
  template: `
    <div class="weather-widget">
      <h3>Weather Dashboard</h3>
      <div class="search-form">
        <input 
          [(ngModel)]="cityName" 
          placeholder="Enter city name" 
          (keyup.enter)="searchWeather()"
        />
        <button (click)="searchWeather()" class="btn btn-primary">
          Search
        </button>
      </div>

      <div *ngIf="weather" class="weather-info">
        <h4>{{ weather.city }}, {{ weather.country }}</h4>
        <div class="weather-main">
          <p class="temperature">{{ weather.temperature }}°C</p>
          <p class="description">{{ weather.description }}</p>
        </div>
        <div class="weather-details">
          <p><strong>Humidity:</strong> {{ weather.humidity }}%</p>
          <p><strong>Wind Speed:</strong> {{ weather.windSpeed }} m/s</p>
        </div>
      </div>

      <div *ngIf="error" class="error-message">
        {{ error }}
      </div>

      <p *ngIf="!weather && !error">Enter a city name to see weather</p>
    </div>
  `,
  styles: [`
    :host { --primary: #667eea; --secondary: #764ba2; --accent: #f093fb; }
    
    .weather-widget {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.25);
      transition: all 0.3s ease;
      animation: slideUp 0.6s ease-out;
    }
    
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .weather-widget:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 35px rgba(102, 126, 234, 0.35);
    }
    
    .weather-widget h3 {
      margin: 0 0 20px 0;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: -0.3px;
    }
    
    .search-form {
      display: flex;
      gap: 10px;
      margin: 20px 0;
    }
    
    .search-form input {
      flex: 1;
      padding: 12px 16px;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      background: rgba(255, 255, 255, 0.95);
      transition: all 0.3s ease;
    }
    
    .search-form input:focus {
      outline: none;
      background: white;
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
    }
    
    .search-form input::placeholder {
      color: #999;
    }
    
    .btn {
      padding: 12px 24px;
      background: rgba(255, 255, 255, 0.95);
      color: var(--primary);
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }
    
    .btn:hover {
      background: white;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    }
    
    .weather-info {
      margin-top: 25px;
      animation: fadeIn 0.5s ease-out;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .weather-info h4 {
      margin: 0 0 20px 0;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.3px;
    }
    
    .weather-main {
      text-align: center;
      margin: 20px 0;
      padding: 20px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      backdrop-filter: blur(10px);
    }
    
    .temperature {
      font-size: 48px;
      font-weight: 800;
      margin: 0;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    }
    
    .description {
      font-size: 18px;
      text-transform: capitalize;
      margin: 10px 0 0 0;
      opacity: 0.95;
    }
    
    .weather-details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-top: 20px;
    }
    
    .weather-details p {
      margin: 0;
      padding: 15px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      font-weight: 500;
      text-align: center;
    }
    
    .weather-details strong {
      display: block;
      font-size: 12px;
      opacity: 0.8;
      margin-bottom: 5px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .error-message {
      color: #ffcccc;
      padding: 15px;
      background: rgba(255, 0, 0, 0.15);
      border-radius: 8px;
      border-left: 4px solid rgba(255, 255, 255, 0.5);
      animation: slideIn 0.3s ease-out;
      font-weight: 500;
    }
    
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-20px); }
      to { opacity: 1; transform: translateX(0); }
    }
  `]
})
export class WeatherWidgetComponent implements OnInit {
  weather: Weather | null = null;
  cityName = '';
  error = '';

  constructor(private weatherService: WeatherService) { }

  ngOnInit(): void {
    // Load default city on init
    this.cityName = 'London';
    this.searchWeather();
  }

  searchWeather(): void {
    if (!this.cityName) {
      this.error = 'Please enter a city name';
      return;
    }

    this.weatherService.getWeather(this.cityName).subscribe({
      next: (response: any) => {
        this.weather = response.data;
        this.error = '';
      },
      error: (error) => {
        this.error = error.error?.message || 'City not found';
        this.weather = null;
      }
    });
  }
}
