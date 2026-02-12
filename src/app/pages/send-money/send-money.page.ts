import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonList, IonItem, IonLabel, IonAvatar, IonText, IonButton,
    IonIcon, IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, storefrontOutline, personOutline } from 'ionicons/icons';

@Component({
    selector: 'app-send-money',
    standalone: true,
    imports: [
        CommonModule, FormsModule,
        IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
        IonList, IonItem, IonLabel, IonAvatar, IonText, IonButton,
        IonIcon, IonGrid, IonRow, IonCol
    ],
    template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/home" color="dark"></ion-back-button>
        </ion-buttons>
        <ion-title color="dark">Send Money</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="ion-padding">
      
      <!-- Friends List -->
      <div class="section-title">
        <h3>Friends</h3>
        <ion-button fill="clear" size="small">View All</ion-button>
      </div>
      
      <div class="friends-scroll">
        <div class="friend-item add-friend">
          <div class="avatar-circle add">
            <span>+</span>
          </div>
          <span class="name">Add</span>
        </div>
        @for (friend of friends; track friend.id) {
          <div class="friend-item" [class.selected]="selectedFriend() === friend.id" (click)="selectedFriend.set(friend.id)">
            <ion-avatar class="avatar-circle">
              <img [src]="friend.img" />
            </ion-avatar>
            <span class="name">{{ friend.name }}</span>
          </div>
        }
      </div>

      <!-- Amount Display -->
      <div class="amount-container">
        <div class="currency-input">
          <span class="currency-symbol">₹</span>
          <input type="number" [(ngModel)]="amount" placeholder="0" class="native-input" />
        </div>
        <div class="currency-code">INR</div>
      </div>

      <!-- Payment Type -->
      <div class="section-title">
        <h3>Type of Payment</h3>
      </div>

      <ion-list lines="none" class="payment-types">
        <!-- Friends & Family -->
        <ion-item class="type-item" [class.selected]="paymentType() === 'FRIENDS'" (click)="paymentType.set('FRIENDS')">
          <div slot="start" class="type-icon">
            <ion-icon name="person-outline"></ion-icon>
          </div>
          <ion-label>
            <h3>Friends and Family</h3>
            <p>Personal payments. No fee.</p>
          </ion-label>
          @if (paymentType() === 'FRIENDS') {
            <ion-icon slot="end" name="checkmark-circle" color="success"></ion-icon>
          }
        </ion-item>

        <!-- Goods & Services -->
        <ion-item class="type-item" [class.selected]="paymentType() === 'GOODS'" (click)="paymentType.set('GOODS')">
          <div slot="start" class="type-icon">
            <ion-icon name="storefront-outline"></ion-icon>
          </div>
          <ion-label>
            <h3>Goods and Services</h3>
            <p>Covered by Buyer Protection.</p>
          </ion-label>
          @if (paymentType() === 'GOODS') {
            <ion-icon slot="end" name="checkmark-circle" color="success"></ion-icon>
          }
        </ion-item>
      </ion-list>

      <div class="footer-action">
        <ion-button expand="block" shape="round" class="send-btn" [disabled]="!amount || amount <= 0">
          Send Money
        </ion-button>
      </div>

    </ion-content>
  `,
    styles: [`
    ion-toolbar {
      --background: white;
    }

    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    
    .section-title h3 {
      font-size: 1.1em;
      font-weight: 700;
      color: #333;
      margin: 0;
    }

    /* Friends Scroll */
    .friends-scroll {
      display: flex;
      gap: 20px;
      overflow-x: auto;
      padding: 10px 5px;
      margin-bottom: 30px;
    }

    .friend-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      opacity: 0.6;
      transition: opacity 0.2s, transform 0.2s;
    }

    .friend-item.selected {
      opacity: 1;
      transform: scale(1.1);
    }
    
    .avatar-circle {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 2px solid transparent;
    }

    .friend-item.selected .avatar-circle {
      border-color: #0c2d48;
      box-shadow: 0 4px 10px rgba(12, 45, 72, 0.3);
    }

    .avatar-circle.add {
      background: #f0f0f0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: #666;
      border: 1px dashed #ccc;
    }

    .name {
      font-size: 0.8em;
      font-weight: 600;
      color: #333;
    }

    /* Amount Input */
    .amount-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: 20px 0 40px 0;
    }

    .currency-input {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .currency-symbol {
      font-size: 2.5em;
      font-weight: bold;
      color: #0c2d48;
      margin-right: 5px;
    }

    .native-input {
      border: none;
      background: transparent;
      font-size: 3.5em;
      font-weight: bold;
      color: #0c2d48;
      text-align: center;
      width: 200px;
      outline: none;
    }

    .currency-code {
      margin-top: -10px;
      font-weight: 600;
      color: #999;
    }

    /* Payment Types */
    .payment-types {
      background: transparent;
    }

    .type-item {
      --background: #f9f9f9;
      --border-radius: 12px;
      --padding-start: 15px;
      --inner-padding-end: 15px;
      margin-bottom: 10px;
      border: 1px solid transparent;
    }

    .type-item.selected {
      border-color: #0c2d48;
      --background: #fff;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    .type-icon {
      font-size: 24px;
      color: #0c2d48;
      margin-right: 15px;
    }

    .type-item h3 {
      font-weight: 700;
      color: #333;
      margin-bottom: 2px;
    }
    
    .type-item p {
      font-size: 0.8em;
      color: #666;
    }

    .send-btn {
      --background: #0c2d48;
      margin-top: 30px;
      font-weight: bold;
      height: 50px;
    }
  `]
})
export class SendMoneyPage {
    amount: number | null = null;
    selectedFriend = signal<string | null>(null);
    paymentType = signal<'FRIENDS' | 'GOODS'>('FRIENDS');

    friends = [
        { id: '1', name: 'Kendrik', img: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
        { id: '2', name: 'Sarah', img: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
        { id: '3', name: 'Michela', img: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
        { id: '4', name: 'John', img: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
        { id: '5', name: 'Doe', img: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    ];

    constructor() {
        addIcons({ checkmarkCircle, storefrontOutline, personOutline });
    }
}
