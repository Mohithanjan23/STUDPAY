import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonList, IonItem, IonSelect, IonSelectOption, IonInput,
  IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonLabel, IonNote, IonIcon, IonListHeader
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';

interface Scholarship {
  id: string;
  name: string;
  provider: string; // state, central, private
  eligibility: {
    caste: string[];
    minIncome?: number;
    minCGPA?: number;
    domicile?: string;
  };
  deadline: string;
}

@Component({
  selector: 'app-scholarship-engine',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonList, IonItem, IonSelect, IonSelectOption, IonInput,
    IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonLabel, IonNote, IonIcon, IonListHeader
  ],
  template: `
    <div class="scholarship-container">
      <ion-list>
        <ion-item>
          <ion-select label="Caste" label-placement="floating" [(ngModel)]="userCaste" (ionChange)="updateMatches()">
            <ion-select-option value="GM">General Merit</ion-select-option>
            <ion-select-option value="OBC">OBC</ion-select-option>
            <ion-select-option value="SC">SC</ion-select-option>
            <ion-select-option value="ST">ST</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item>
          <ion-input 
            label="Annual Income (₹)" 
            label-placement="floating" 
            type="number" 
            [(ngModel)]="userIncome" 
            (ionInput)="updateMatches()" 
            placeholder="e.g. 250000">
          </ion-input>
        </ion-item>

        <ion-item>
          <ion-input 
            label="CGPA" 
            label-placement="floating" 
            type="number" 
            [(ngModel)]="userCGPA" 
            (ionInput)="updateMatches()" 
            step="0.1" 
            placeholder="e.g. 8.5">
          </ion-input>
        </ion-item>
      </ion-list>

      <div class="results ion-padding-top">
        <ion-list-header>
          <ion-label>Matches ({{ matchedScholarships().length }})</ion-label>
        </ion-list-header>

        @for (scheme of matchedScholarships(); track scheme.id) {
          <ion-card>
            <ion-card-header>
              <ion-card-title>{{ scheme.name }}</ion-card-title>
              <ion-note>{{ scheme.provider }}</ion-note>
            </ion-card-header>
            <ion-card-content>
              <p><strong>Deadline:</strong> {{ scheme.deadline | date }}</p>
              <ion-button expand="block" fill="outline" size="small" class="ion-margin-top">
                Apply Now
              </ion-button>
            </ion-card-content>
          </ion-card>
        } @empty {
          <ion-item lines="none">
            <ion-label color="medium" class="ion-text-center">
              <p>No matching scholarships found based on your profile.</p>
            </ion-label>
          </ion-item>
        }
      </div>
    </div>
  `,
  styles: [`
    .scholarship-container { }
  `]
})
export class ScholarshipEngineComponent {
  // User Profile Signals
  userCaste = signal<string>('GM');
  userIncome = signal<number | null>(null);
  userCGPA = signal<number | null>(null);

  // Simulated Database (In real app, fetch from JSON/Service)
  private scholarshipDB = signal<Scholarship[]>([
    {
      id: 'ssp-01',
      name: 'SSP Post-Matric Scholarship',
      provider: 'Karnataka State',
      eligibility: { caste: ['SC', 'ST', 'OBC'], domicile: 'Karnataka', minIncome: 250000 },
      deadline: '2024-12-31'
    },
    {
      id: 'nsp-01',
      name: 'Central Sector Scheme of Scholarship',
      provider: 'Central Govt',
      eligibility: { caste: ['GM', 'OBC', 'SC', 'ST'], minCGPA: 8.0, minIncome: 800000 },
      deadline: '2024-11-30'
    },
    {
      id: 'vidyasiri',
      name: 'Vidyasiri (Food & Accommodation)',
      provider: 'Karnataka State',
      eligibility: { caste: ['OBC'], domicile: 'Karnataka', minIncome: 250000 },
      deadline: '2024-10-15'
    }
  ]);

  constructor() {
    addIcons({ checkmarkCircleOutline, closeCircleOutline });
  }

  // Computed Signal for Matching
  matchedScholarships = computed(() => {
    const caste = this.userCaste();
    // Only filter if input is provided properly, otherwise assume 0/high income is not restrictive yet or handle detailed logic
    // Default income to high if null so we don't accidentally match low-income schemes? 
    // Actually, usually low income is the requirement. If user hasn't entered income, maybe show all or none?
    // Let's assume default is High Income (user is rich) -> matches nothing that requires low income.
    const income = this.userIncome() === null ? 99999999 : this.userIncome()!;
    const cgpa = this.userCGPA() || 0;

    return this.scholarshipDB().filter(scheme => {
      const casteMatch = scheme.eligibility.caste.includes(caste);
      const incomeMatch = scheme.eligibility.minIncome ? income <= scheme.eligibility.minIncome : true;
      const cgpaMatch = scheme.eligibility.minCGPA ? cgpa >= scheme.eligibility.minCGPA : true;

      return casteMatch && incomeMatch && cgpaMatch;
    });
  });

  updateMatches() {
    // Signals update automatically
    // Force cycle for ionic input if needed, but Signals usually handle it.
  }
}

