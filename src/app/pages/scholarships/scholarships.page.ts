import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle } from '@ionic/angular/standalone';
import { ScholarshipEngineComponent } from '../../components/scholarship-engine/scholarship-engine.component';

@Component({
    selector: 'app-scholarships',
    standalone: true,
    imports: [
        CommonModule,
        IonContent, IonHeader, IonToolbar, IonTitle,
        ScholarshipEngineComponent
    ],
    template: `
    <ion-header [translucent]="true">
      <ion-toolbar color="primary">
        <ion-title>Scholarships</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Scholarships</ion-title>
        </ion-toolbar>
      </ion-header>

      <app-scholarship-engine></app-scholarship-engine>
    </ion-content>
  `,
    styles: [`
    ion-toolbar {
      --background: #0c2d48;
      --color: white;
    }
  `]
})
export class ScholarshipsPage { }
