import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
  IonList, IonItem, IonLabel, IonAvatar, IonButton, IonIcon, IonToggle
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, moonOutline, logOutOutline, settingsOutline, helpCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonList, IonItem, IonLabel, IonAvatar, IonButton, IonIcon, IonToggle
  ],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/home" color="dark"></ion-back-button>
        </ion-buttons>
        <ion-title color="dark">Profile</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="ion-padding">
      
      <div class="profile-header">
        <ion-avatar class="profile-avatar">
          <img alt="Avatar" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
        </ion-avatar>
        <h2>Student Name</h2>
        <p>student&#64;university.edu</p>
        <ion-button shape="round" fill="outline" size="small">Edit Profile</ion-button>
      </div>

      <ion-list lines="full" class="settings-list">
        <ion-item>
          <ion-icon slot="start" name="person-outline"></ion-icon>
          <ion-label>Account Details</ion-label>
        </ion-item>
        
        <ion-item>
          <ion-icon slot="start" name="settings-outline"></ion-icon>
          <ion-label>Settings</ion-label>
        </ion-item>
        
        <ion-item>
          <ion-icon slot="start" name="moon-outline"></ion-icon>
          <ion-label>Dark Mode</ion-label>
          <ion-toggle slot="end"></ion-toggle>
        </ion-item>

        <ion-item>
          <ion-icon slot="start" name="help-circle-outline"></ion-icon>
          <ion-label>Help & Support</ion-label>
        </ion-item>

        <ion-item lines="none" (click)="logout()">
          <ion-icon slot="start" name="log-out-outline" color="danger"></ion-icon>
          <ion-label color="danger">Logout</ion-label>
        </ion-item>
      </ion-list>

    </ion-content>
  `,
  styles: [`
    ion-toolbar {
      --background: white;
    }

    .profile-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 30px 0;
      gap: 10px;
    }

    .profile-avatar {
      width: 100px;
      height: 100px;
    }

    .profile-header h2 {
      margin: 0;
      font-weight: 700;
      color: #333;
    }

    .profile-header p {
      margin: 0;
      color: #777;
    }

    .settings-list {
      margin-top: 20px;
      border-radius: 12px;
      overflow: hidden;
      background: white;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }
  `]
})
export class ProfilePage {
  constructor() {
    addIcons({ personOutline, moonOutline, logOutOutline, settingsOutline, helpCircleOutline });
  }

  logout() {
    // Implement logout logic
    alert('Logged out');
  }
}
