import { Component, OnInit } from '@angular/core';
import { CustomerAnalysisService } from '../../services/customer-analysis.service';
import { DashboardData,Customer } from '../../models/customer.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  dashboardData: DashboardData | null = null;
  customers: Customer[] = [];
  loading = true;

  constructor(private analysisService: CustomerAnalysisService) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.loadCustomers();
  }

  

  loadDashboardData(): void {
    this.analysisService.getDashboardData().subscribe({
      next: (data) => {
        this.dashboardData = data;
        this.loading = false;
        console.log('Dashboard data loaded:', this.dashboardData);
      },
      error: (error) => {
        console.error('Error loading dashboard data:', error);
        this.loading = false;
      },
    });
  }

  loadCustomers(): void {
    this.analysisService.getCustomers().subscribe({
      next: (customers) => {
        this.customers = customers.slice(0, 10); // Solo primeros 10 para mostrar
      },
      error: (error) => console.error('Error loading customers:', error),
    });
  }

  getSegmentColor(segment: string): string {
    const colors: { [key: string]: string } = {
      VIP: '#FF6B6B',
      Frecuentes: '#4ECDC4',
      Ocasionales: '#45B7D1',
      Nuevos: '#96CEB4',
    };
    return colors[segment] || '#gray';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  }


// ...existing code...
getMaxMonthlyValue(): number {
  if (!this.dashboardData || !this.dashboardData.monthlyTrends) return 1;
  const values = Object.values(this.dashboardData.monthlyTrends);
  return values.length ? Math.max(...values) : 1;
}
// ...existing code...

}
