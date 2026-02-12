import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent,
  IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote, IonAvatar,
  IonGrid, IonRow, IonCol, IonBadge
} from '@ionic/angular/standalone';
import { OfflineWalletService } from '../../services/offline-wallet.service';
import { SubscriptionService } from '../../services/subscription.service';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { arrowUpOutline, arrowDownOutline, qrCodeOutline, notificationsOutline, personCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent,
    IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote, IonAvatar,
    IonGrid, IonRow, IonCol, IonBadge
  ],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar class="home-toolbar">
        <ion-title>Hi, Student</ion-title>
        <ion-button slot="end" fill="clear" color="light" routerLink="/notifications">
          <ion-icon name="notifications-outline"></ion-icon>
            @if (subService.upcomingPayments().length > 0) {
              <ion-badge color="danger" class="notify-badge">{{ subService.upcomingPayments().length }}</ion-badge>
            }
        </ion-button>
        <ion-avatar slot="end" class="user-avatar" routerLink="/profile">
          <img src="https://ionicframework.com/docs/img/demos/avatar.svg" />
        </ion-avatar>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="home-content">
      
      <!-- Balance Card -->
      <div class="balance-container">
        <ion-label class="balance-label">Total Balance</ion-label>
        <div class="balance-amount">₹{{ wallet.balance() }}</div>
        
        <div class="action-buttons">
          <div class="action-btn" routerLink="/scan">
            <div class="icon-circle">
              <ion-icon name="qr-code-outline"></ion-icon>
            </div>
            <span>Pay Offline</span>
          </div>
          <div class="action-btn" routerLink="/send-money">
            <div class="icon-circle">
              <ion-icon name="arrow-up-outline"></ion-icon>
            </div>
            <span>Send</span>
          </div>
          <div class="action-btn" routerLink="/request">
            <div class="icon-circle">
              <ion-icon name="arrow-down-outline"></ion-icon>
            </div>
            <span>Request</span>
          </div>
        </div>
      </div>

      <!-- Content Radius Wrapper -->
      <div class="content-sheet">
        
        <!-- Recent Transactions -->
        <div class="section-header">
          <h3>Recent Transactions</h3>
          <ion-button fill="clear" size="small">View All</ion-button>
        </div>

        <ion-list lines="none">
          @for (tx of wallet.transactions().slice(0, 5); track tx._id) {
            <ion-item class="transaction-item">
              <div slot="start" class="tx-icon" [class.debit]="tx.type === 'DEBIT'">
                <ion-icon [name]="tx.type === 'DEBIT' ? 'arrow-up-outline' : 'arrow-down-outline'"></ion-icon>
              </div>
              <ion-label>
                <h2>{{ tx.description }}</h2>
                <p>{{ tx.timestamp | date:'shortTime' }} • {{ tx.timestamp | date:'mediumDate' }}</p>
              </ion-label>
              <ion-note slot="end" [color]="tx.type === 'DEBIT' ? 'dark' : 'success'" class="tx-amount">
                {{ tx.type === 'DEBIT' ? '-' : '+' }}₹{{ tx.amount }}
              </ion-note>
            </ion-item>
          }
        </ion-list>

        <!-- Subscriptions -->
        @if (subService.upcomingPayments().length > 0) {
          <div class="section-header">
            <h3>Upcoming Payments</h3>
          </div>
          <div class="horizontal-scroll">
            @for (sub of subService.upcomingPayments(); track sub.id) {
              <ion-card class="sub-card">
                <ion-card-content>
                  <div class="sub-icon">⚠️</div>
                  <h4>{{ sub.name }}</h4>
                  <p>Due: {{ sub.dueDate | date:'MM/dd' }}</p>
                  <div class="sub-amount">₹{{ sub.amount }}</div>
                </ion-card-content>
              </ion-card>
            }
          </div>
        }
      </div>

    </ion-content>
  `,
  styles: [`
    .home-toolbar {
      --background: #0c2d48;
      --color: white;
      padding-top: 10px;
    }

    .user-avatar {
      margin-right: 15px;
      width: 35px;
      height: 35px;
      border: 2px solid rgba(255,255,255,0.2);
    }
    
    .notify-badge {
      position: absolute;
      top: 5px;
      right: 5px;
      font-size: 8px;
    }

    .home-content {
      --background: #0c2d48;
    }

    .balance-container {
      background: #0c2d48;
      color: white;
      padding: 20px;
      text-align: center;
      padding-bottom: 40px;
    }

    .balance-label {
      font-size: 0.9em;
      opacity: 0.8;
    }

    .balance-amount {
      font-size: 2.8em;
      font-weight: 700;
      margin: 10px 0 25px 0;
    }

    .action-buttons {
      display: flex;
      justify-content: space-around;
      max-width: 350px;
      margin: 0 auto;
    }

    .action-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }

    .icon-circle {
      width: 50px;
      height: 50px;
      background: rgba(255,255,255,0.15);
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      backdrop-filter: blur(5px);
    }

    .action-btn span {
      font-size: 0.8em;
      font-weight: 500;
    }

    /* White Sheet Content */
    .content-sheet {
      background: #f4f6f8;
      border-top-left-radius: 30px;
      border-top-right-radius: 30px;
      min-height: 500px;
      padding: 25px 20px;
      margin-top: -20px; /* Overlap effect */
      position: relative;
      z-index: 10;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      margin-top: 20px;
    }

    .section-header h3 {
      font-size: 1.1em;
      font-weight: 700;
      color: #333;
      margin: 0;
    }

    .transaction-item {
      --padding-start: 0;
      --inner-padding-end: 0;
      --background: transparent;
      margin-bottom: 10px;
    }

    .tx-icon {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: #e8f5e9;
      color: #2e7d32;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 15px;
    }

    .tx-icon.debit {
      background: #ffebee;
      color: #c62828;
    }

    .tx-amount {
      font-weight: 700;
      font-size: 1em;
    }

    /* Horizontal Scroll for Subs */
    .horizontal-scroll {
      display: flex;
      gap: 15px;
      overflow-x: auto;
      padding-bottom: 15px;
    }

    .sub-card {
      min-width: 140px;
      margin: 0;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      border-radius: 15px;
      background: white;
    }

    .sub-amount {
      font-weight: bold;
      color: #0c2d48;
      font-size: 1.2em;
      margin-top: 5px;
    }
  `]
})
export class HomePage {
  constructor(
    public wallet: OfflineWalletService,
    public subService: SubscriptionService
  ) {
    addIcons({ arrowUpOutline, arrowDownOutline, qrCodeOutline, notificationsOutline, personCircleOutline });
  }
}
