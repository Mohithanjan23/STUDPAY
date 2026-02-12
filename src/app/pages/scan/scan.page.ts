import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonButton, IonIcon, IonFab, IonFabButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { flashOutline, closeOutline, qrCodeOutline } from 'ionicons/icons';
import { OfflineWalletService } from '../../services/offline-wallet.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-scan',
    standalone: true,
    imports: [
        CommonModule,
        IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
        IonButton, IonIcon, IonFab, IonFabButton
    ],
    template: `
    <ion-content [fullscreen]="true">
      <div class="camera-preview">
        <!-- Mock Camera Feed -->
        <div class="camera-overlay">
          <div class="scan-frame">
            <div class="corner top-left"></div>
            <div class="corner top-right"></div>
            <div class="corner bottom-left"></div>
            <div class="corner bottom-right"></div>
          </div>
          <p class="scan-text">Align QR code within frame</p>
        </div>

        <ion-fab vertical="bottom" horizontal="center" slot="fixed">
          <ion-fab-button (click)="simulateScan()" color="light">
            <ion-icon name="qr-code-outline"></ion-icon>
          </ion-fab-button>
        </ion-fab>

        <ion-buttons slot="fixed" class="close-btn">
          <ion-button (click)="close()" color="light">
            <ion-icon name="close-outline" size="large"></ion-icon>
          </ion-button>
        </ion-buttons>
      </div>
    </ion-content>
  `,
    styles: [`
    .camera-preview {
      width: 100%;
      height: 100%;
      background: #000;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .camera-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.3);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      z-index: 10;
    }

    .scan-frame {
      width: 250px;
      height: 250px;
      position: relative;
    }

    .corner {
      position: absolute;
      width: 40px;
      height: 40px;
      border: 4px solid #fff;
    }

    .top-left { top: 0; left: 0; border-right: none; border-bottom: none; }
    .top-right { top: 0; right: 0; border-left: none; border-bottom: none; }
    .bottom-left { bottom: 0; left: 0; border-right: none; border-top: none; }
    .bottom-right { bottom: 0; right: 0; border-left: none; border-top: none; }

    .scan-text {
      color: white;
      margin-top: 20px;
      font-size: 1.1em;
      opacity: 0.8;
    }

    .close-btn {
      top: 20px;
      right: 20px;
      z-index: 20;
    }
  `]
})
export class ScanPage {
    constructor(
        private router: Router,
        private wallet: OfflineWalletService
    ) {
        addIcons({ flashOutline, closeOutline, qrCodeOutline });
    }

    close() {
        this.router.navigate(['/tabs/home']);
    }

    async simulateScan() {
        // Simulate detecting a QR code
        const mockMerchant = { id: 'mer_123', name: 'Campus Cafe', amount: 150 };
        const confirm = await window.confirm(`Pay ₹${mockMerchant.amount} to ${mockMerchant.name}?`);

        if (confirm) {
            const success = await this.wallet.addTransaction(mockMerchant.amount, 'DEBIT', `Payment to ${mockMerchant.name}`);
            if (success) {
                alert('Payment Successful!');
                this.router.navigate(['/tabs/home']);
            } else {
                alert('Payment Failed');
            }
        }
    }
}
