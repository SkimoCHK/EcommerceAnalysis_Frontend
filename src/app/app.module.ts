import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SupervisedAnalysisComponent } from './components/supervised-analysis/supervised-analysis.component';
import { ClusteringComponent } from './components/clustering/clustering.component';
import { PredictionComponent } from './components/prediction/prediction.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'supervised', component: SupervisedAnalysisComponent },
  { path: 'clustering', component: ClusteringComponent },
  { path: 'prediction', component: PredictionComponent },
];

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    SupervisedAnalysisComponent,
    ClusteringComponent,
    PredictionComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
