import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccueilComponent } from './accueil/accueil.component';
import { VolsComponent } from './vols/vols.component';
import { HotelsComponent } from './hotels/hotels.component';
import { ActivitiesComponent } from './activities/activities.component';

const routes: Routes = [
  { path: '', component: AccueilComponent },
  { path: 'vols', component: VolsComponent },
  { path: 'hotels', component: HotelsComponent },
  { path: 'activities', component: ActivitiesComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
