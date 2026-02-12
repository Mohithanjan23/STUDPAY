import { Injectable, signal, computed } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { interval, map, timer } from 'rxjs';

export interface Subscription {
    id: string;
    name: string; // Spotify, Hostel, Gym
    amount: number;
    dueDate: string; // ISO String
    frequency: 'MONTHLY' | 'YEARLY';
}

@Injectable({
    providedIn: 'root'
})
export class SubscriptionService {
    readonly subscriptions = signal<Subscription[]>([]);

    // Computed: upcoming payments in next 3 days
    readonly upcomingPayments = computed(() => {
        const list = this.subscriptions();
        const now = new Date();
        const next3Days = new Date();
        next3Days.setDate(now.getDate() + 3);

        return list.filter(sub => {
            const dueDate = new Date(sub.dueDate);
            return dueDate >= now && dueDate <= next3Days;
        });
    });

    constructor() {
        this.initNotifications();

        // Simulate initial data load
        this.addSubscription({
            id: 'sub_spotify',
            name: 'Spotify Premium',
            amount: 119,
            dueDate: this.calculateNextDueDate(2), // Due in 2 days
            frequency: 'MONTHLY'
        });

        // Check for due dates every hour
        interval(3600000).subscribe(() => this.checkAndNotify());
    }

    calculateNextDueDate(daysFromNow: number): string {
        const date = new Date();
        date.setDate(date.getDate() + daysFromNow);
        return date.toISOString();
    }

    addSubscription(sub: Subscription) {
        this.subscriptions.update(subs => [...subs, sub]);
        this.scheduleNotification(sub);
    }

    async initNotifications() {
        try {
            let perm = await LocalNotifications.checkPermissions();
            if (perm.display === 'prompt') {
                perm = await LocalNotifications.requestPermissions();
            }
            if (perm.display !== 'granted') {
                console.warn('Notification permissions not granted');
            }
        } catch (e) {
            console.error('LocalNotifications error', e);
        }
    }

    async scheduleNotification(sub: Subscription) {
        const dueDate = new Date(sub.dueDate);
        // Schedule 48 hours before
        const notifyTime = new Date(dueDate.getTime() - (48 * 60 * 60 * 1000));

        // If notification time is in the past, don't schedule (or schedule immediately if desired logic)
        if (notifyTime.getTime() <= Date.now()) {
            console.log('Notification time passed for', sub.name);
            return;
        }

        try {
            await LocalNotifications.schedule({
                notifications: [
                    {
                        title: 'Upcoming Bill Alert',
                        body: `Your ${sub.name} payment of ₹${sub.amount} is due in 48 hours.`,
                        id: Math.floor(Math.random() * 100000), // Better ID management in prod
                        schedule: { at: notifyTime },
                        sound: 'beep.wav',
                        attachments: [],
                        actionTypeId: '',
                        extra: null
                    }
                ]
            });
            console.log(`Scheduled notification for ${sub.name} at ${notifyTime}`);
        } catch (e) {
            console.error('Error scheduling notification', e);
        }
    }

    checkAndNotify() {
        // Poll logic if we don't trust exact scheduling schedules
        // This is a backup for when the app is running in foreground
    }
}
