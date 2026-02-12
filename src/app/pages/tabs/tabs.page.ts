import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { homeOutline, schoolOutline, newspaperOutline, walletOutline } from 'ionicons/icons';

@Component({
    selector: 'app-tabs',
    standalone: true,
    imports: [CommonModule, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet],
    template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom" class="custom-tab-bar">
        <ion-tab-button tab="home" href="/tabs/home">
          <ion-icon name="wallet-outline"></ion-icon>
          <ion-label>Wallet</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="scholarships" href="/tabs/scholarships">
          <ion-icon name="school-outline"></ion-icon>
          <ion-label>Scholarships</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="news" href="/tabs/news">
          <ion-icon name="newspaper-outline"></ion-icon>
          <ion-label>News</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `,
    styles: [`
    .custom-tab-bar {
      --background: white;
      --color: #a0a0a0;
      --color-selected: #0c2d48;
      box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
      border-top-left-radius: 20px;
      border-top-right-radius: 20px;
      padding-bottom: 5px;
      height: 60px;
    }
    ion-tab-button {
      --ripple-color: #0c2d48;
    }
  `]
})
export class TabsPage {
    constructor() {
        addIcons({ homeOutline, schoolOutline, newspaperOutline, walletOutline });
    }
}
