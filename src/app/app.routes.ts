import { Routes } from '@angular/router';
import { TabsPage } from './pages/tabs/tabs.page';

export const routes: Routes = [
    {
        path: 'tabs',
        component: TabsPage,
        children: [
            {
                path: 'home',
                loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage)
            },
            {
                path: 'scholarships',
                loadComponent: () => import('./pages/scholarships/scholarships.page').then(m => m.ScholarshipsPage)
            },
            {
                path: 'news',
                loadComponent: () => import('./pages/news/news.page').then(m => m.NewsPage)
            },
            {
                path: '',
                redirectTo: '/tabs/home',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: 'send-money',
        loadComponent: () => import('./pages/send-money/send-money.page').then(m => m.SendMoneyPage)
    },
    {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage)
    },
    {
        path: 'notifications',
        loadComponent: () => import('./pages/notifications/notifications.page').then(m => m.NotificationsPage)
    },
    {
        path: 'scan',
        loadComponent: () => import('./pages/scan/scan.page').then(m => m.ScanPage)
    },
    {
        path: 'request',
        loadComponent: () => import('./pages/request/request.page').then(m => m.RequestPage)
    },
    {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full'
    }
];
