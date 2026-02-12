import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonList, IonItem, IonLabel, IonNote, IonIcon
} from '@ionic/angular/standalone';
import { SubscriptionService } from '../../services/subscription.service';
import { addIcons } from 'ionicons';
import { notificationsOutline, alertCircleOutline, checkmarkCircleOutline } from 'ionicons/icons';

@Component({
    selector: 'app-notifications',
    standalone: true,
    imports: [
        CommonModule,
        IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
        IonList, IonItem, IonLabel, IonNote, IonIcon
    ],
    template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/home" color="dark"></ion-back-button>
        </ion-buttons>
        <ion-title color="dark">Notifications</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      
      <ion-list>
        @if (subService.upcomingPayments().length > 0) {
           <div class="ion-padding-start ion-padding-top">
             <ion-note>Upcoming Payments</ion-note>
           </div>
           @for (sub of subService.upcomingPayments(); track sub.id) {
             <ion-item>
               <ion-icon slot="start" name="alert-circle-outline" color="warning"></ion-icon>
               <ion-label>
                 <h3>Payment Due: {{ sub.name }}</h3>
                 <p>Due on {{ sub.dueDate | date }}</p>
               </ion-label>
               <ion-note slot="end">₹{{ sub.amount }}</ion-note>
             </ion-item>
           }
        } @else {
          <div class="empty-state">
             <ion-icon name="notifications-outline"></ion-icon>
             <p>No new notifications</p>
          </div>
        }
        
        <!-- Mock Past Notifications -->
        <div class="ion-padding-start ion-padding-top">
           <ion-note>Earlier</ion-note>
        </div>
        <ion-item>
           <ion-icon slot="start" name="checkmark-circle-outline" color="success"></ion-icon>
           <ion-label>
             <h3>Scholarship Application Received</h3>
             <p>SSP Post-Matric Scholarship</p>
           </ion-label>
           <ion-note slot="end">2d ago</ion-note>
        </ion-item>

      </ion-list>

    </ion-content>
  `,
    styles: [`
    ion-toolbar {
      --background: white;
    }
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 60vh;
      color: #999;
    }
    .empty-state ion-icon {
      font-size: 64px;
      margin-bottom: 20px;
    }
  `]
})
export class NotificationsPage {
    constructor(public subService: SubscriptionService) {
        addIcons({ notificationsOutline, alertCircleOutline, checkmarkCircleOutline });
    }
}
