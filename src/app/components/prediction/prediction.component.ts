import { Component } from '@angular/core';
import { CustomerAnalysisService } from '../../services/customer-analysis.service';
import {
  CustomerProfile,
  SpendingPrediction,
} from '../../models/customer.model';

@Component({
  selector: 'app-prediction',
  templateUrl: './prediction.component.html',
  styleUrls: ['./prediction.component.css'],
})
export class PredictionComponent {
  customerProfile: CustomerProfile = {
    age: 30,
    purchaseFrequency: 10,
    monthsAsCustomer: 6,
  };

  prediction: SpendingPrediction | null = null;
  loading = false;

  constructor(private analysisService: CustomerAnalysisService) {}


  

  predictSpending(): void {
    this.loading = true;
    this.analysisService.predictSpending(this.customerProfile).subscribe({
      next: (prediction) => {
        this.prediction = prediction;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error predicting spending:', error);
        this.loading = false;
      },
    });
  }

  getSegmentColor(segment: string): string {
    const colors: { [key: string]: string } = {
      VIP: '#FF6B6B',
      Frecuente: '#4ECDC4',
      Ocasional: '#45B7D1',
      Nuevo: '#96CEB4',
    };
    return colors[segment] || '#gray';
  }

  // ...existing code...
setExample(age: number, purchaseFrequency: number, monthsAsCustomer: number): void {
  this.customerProfile = { age, purchaseFrequency, monthsAsCustomer };
  this.prediction = null; // Limpia el resultado anterior si lo deseas
}
// ...existing code...
  

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  }
}
