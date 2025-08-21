export interface Customer {
  id: number;
  name: string;
  age: number;
  monthsAsCustomer: number;
  purchaseFrequency: number;
  totalSpent: number;
  lastPurchaseDate: string;
  preferredCategory: string;
}

export interface CustomerCluster {
  id: number;
  name: string;
  description: string;
  customers: Customer[];
}

export interface SupervisedAnalysisResult {
  totalCustomers: number;
  averageSpending: number;
  spendingPredictionModel: string;
  accuracy: number;
  rmse: number;
  r2Score: number;
  featureImportance: { [key: string]: number };
  predictionRules: string[];
}

export interface UnsupervisedAnalysisResult {
  clusteringAlgorithm: string;
  numberOfClusters: number;
  clusters: CustomerCluster[];
  clusterInsights: string[];
  recommendedActions: { [key: string]: string };
}

export interface DashboardData {
  totalRevenue: number;
  totalCustomers: number;
  averageOrderValue: number;
  customersBySegment: { [key: string]: number };
  revenueBySegment: { [key: string]: number };
  monthlyTrends: { [key: string]: number };
  ageDistribution: { [key: string]: number };
}

export interface CustomerProfile {
  age: number;
  purchaseFrequency: number;
  monthsAsCustomer: number;
}

export interface SpendingPrediction {
  predictedSpending: number;
  confidence: number;
  segment: string;
  recommendations: string[];
}
