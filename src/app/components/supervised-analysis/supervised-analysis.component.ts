import { Component, OnInit } from '@angular/core';
import { CustomerAnalysisService } from '../../services/customer-analysis.service';
import { SupervisedAnalysisResult } from '../../models/customer.model';

@Component({
  selector: 'app-supervised-analysis',
  templateUrl: './supervised-analyisis.component.html',
  styleUrls: ['./supervised-analyisis.component.css'],
})
export class SupervisedAnalysisComponent implements OnInit {
  analysisResult: SupervisedAnalysisResult | null = null;
  loading = true;

  constructor(private analysisService: CustomerAnalysisService) {}

  ngOnInit(): void {
    this.loadAnalysis();
  }

  loadAnalysis(): void {
    this.analysisService.getSupervisedAnalysis().subscribe({
      next: (result) => {
        this.analysisResult = result;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading supervised analysis:', error);
        this.loading = false;
      },
    });
  }

  // ...existing code...
  formatCurrency(value: number): string {
    return (
      value?.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' }) ??
      ''
    );
  }
  // ...existing code...

  getFeatureKeys(): string[] {
    return this.analysisResult
      ? Object.keys(this.analysisResult.featureImportance)
      : [];
  }

  getFeatureImportancePercentage(feature: string): number {
    return this.analysisResult
      ? Math.round(this.analysisResult.featureImportance[feature] * 100)
      : 0;
  }
}
