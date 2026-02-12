import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonCard, IonCardContent, IonInput, IonButton, IonIcon, IonLabel
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { shareSocialOutline, copyOutline } from 'ionicons/icons';

@Component({
    selector: 'app-request',
    standalone: true,
    imports: [
        CommonModule, FormsModule,
        IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
        IonCard, IonCardContent, IonInput, IonButton, IonIcon, IonLabel
    ],
    template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/home" color="dark"></ion-back-button>
        </ion-buttons>
        <ion-title color="dark">Request Payment</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="ion-padding">
      
      <div class="qr-container">
        <div class="qr-card">
          <!-- Placeholder QR Code -->
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=studpay://request?user=student123" alt="QR Code" />
          
          <h3>student&#64;studpay</h3>
          <p>Scan to pay</p>
        </div>
      </div>

      <ion-card class="amount-card">
        <ion-card-content>
          <ion-input 
            label="Set Amount (Optional)" 
            label-placement="floating" 
            placeholder="₹0"
            type="number"
            class="amount-input">
          </ion-input>
        </ion-card-content>
      </ion-card>

      <div class="action-buttons">
        <ion-button expand="block" shape="round" color="primary" class="action-btn">
          <ion-icon slot="start" name="share-social-outline"></ion-icon>
          Share Payment Link
        </ion-button>
        
        <ion-button expand="block" shape="round" fill="outline" class="action-btn">
          <ion-icon slot="start" name="copy-outline"></ion-icon>
          Copy ID
        </ion-button>
      </div>

    </ion-content>
  `,
    styles: [`
    ion-toolbar { --background: white; }

    .qr-container {
      display: flex;
      justify-content: center;
      margin-top: 30px;
      margin-bottom: 30px;
    }

    .qr-card {
      background: white;
      padding: 30px;
      border-radius: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      text-align: center;
    }

    .qr-card img {
      width: 200px;
      height: 200px;
      border-radius: 10px;
    }

    .qr-card h3 {
      font-weight: 700;
      color: #333;
      margin-top: 20px;
      margin-bottom: 5px;
    }

    .qr-card p {
      color: #777;
      margin: 0;
    }

    .amount-card {
      margin-bottom: 30px;
      --background: white;
      box-shadow: none;
      border: 1px solid #eee;
    }

    .action-btn {
      margin-bottom: 15px;
      height: 50px;
    }
  `]
})
export class RequestPage {
    constructor() {
        addIcons({ shareSocialOutline, copyOutline });
    }
}
