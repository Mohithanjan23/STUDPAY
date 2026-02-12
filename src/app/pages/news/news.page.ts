import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonList, IonItem,
    IonLabel, IonThumbnail, IonImg, IonSkeletonText
} from '@ionic/angular/standalone';
import { PublicDataService } from '../../services/public-data.service';

@Component({
    selector: 'app-news',
    standalone: true,
    imports: [
        CommonModule,
        IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonList, IonItem,
        IonLabel, IonThumbnail, IonImg, IonSkeletonText
    ],
    template: `
    <ion-header [translucent]="true">
      <ion-toolbar color="primary">
        <ion-title>Campus News</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Campus News</ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-list lines="full">
        @if (publicData.isLoading()) {
          @for (i of [1,2,3]; track i) {
            <ion-item>
              <ion-thumbnail slot="start">
                <ion-skeleton-text animated style="width: 100%"></ion-skeleton-text>
              </ion-thumbnail>
              <ion-label>
                <h3><ion-skeleton-text animated style="width: 80%"></ion-skeleton-text></h3>
                <p><ion-skeleton-text animated style="width: 60%"></ion-skeleton-text></p>
              </ion-label>
            </ion-item>
          }
        } @else {
          @for (news of publicData.newsUpdates(); track news.url) {
            <ion-item [href]="news.url" target="_blank" detail="true">
              <ion-thumbnail slot="start" class="news-thumb">
                <div class="placeholder-img">{{ news.source.charAt(0) }}</div>
              </ion-thumbnail>
              <ion-label>
                <h3 class="news-title">{{ news.title }}</h3>
                <p class="news-meta">{{ news.source }} • {{ news.date | date:'mediumDate' }}</p>
              </ion-label>
            </ion-item>
          }
        }
      </ion-list>
    </ion-content>
  `,
    styles: [`
    ion-toolbar {
      --background: #0c2d48;
      --color: white;
    }
    
    .news-thumb {
      --border-radius: 8px;
    }

    .placeholder-img {
      width: 100%;
      height: 100%;
      background: #e0e0e0;
      color: #757575;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 1.5em;
    }

    .news-title {
      font-weight: 600;
      font-size: 1em;
    }
    
    .news-meta {
      font-size: 0.85em;
      color: #666;
    }
  `]
})
export class NewsPage {
    constructor(public publicData: PublicDataService) { }
}
