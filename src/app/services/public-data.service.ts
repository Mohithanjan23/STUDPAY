import { Injectable, signal } from '@angular/core';

// --- Interfaces ---
export interface NewsItem {
    title: string;
    source: string;
    url: string;
    date: string;
}

// --- Service ---
@Injectable({
    providedIn: 'root'
})
export class PublicDataService {
    // Signals for state management
    readonly newsUpdates = signal<NewsItem[]>([]);
    readonly isLoading = signal<boolean>(false);
    readonly error = signal<string | null>(null);

    // TODO: Replace these with your actual API Setu credentials and endpoints
    private readonly API_SETU_CLIENT_ID = 'YOUR_CLIENT_ID_HERE';
    private readonly API_SETU_API_KEY = 'YOUR_API_KEY_HERE';

    // Example standard API Setu endpoint structures
    private readonly NEWS_API_URL = 'https://apisetu.gov.in/api/v1/financial-news';
    private readonly SCHEME_API_URL = 'https://apisetu.gov.in/api/v1/scholarships';

    constructor() {
        // Initial fetch is now triggered by the component to manage lifecycle better,
        // but can remain here if global auto-initialization is preferred.
        this.fetchNews();
    }

    // Helper to generate required headers for API Setu
    private get headers() {
        return {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-APISETU-CLIENTID': this.API_SETU_CLIENT_ID,
            'X-APISETU-APIKEY': this.API_SETU_API_KEY
        };
    }

    async fetchNews() {
        this.isLoading.set(true);
        this.error.set(null);

        try {
            const response = await fetch(this.NEWS_API_URL, {
                method: 'GET',
                headers: this.headers
            });

            if (!response.ok) {
                throw new Error(`API returned status: ${response.status}`);
            }

            const data = await response.json();

            // Map the API Setu response to our internal NewsItem structure
            // Note: Adjust the mapping fields based on the exact API Setu JSON schema
            const mappedNews: NewsItem[] = data.items ? data.items.map((item: any) => ({
                title: item.title || 'Untitled Update',
                source: item.department || 'Govt. Source',
                url: item.link || '#',
                date: item.publishedDate || new Date().toISOString()
            })) : [];

            this.newsUpdates.set(mappedNews);

        } catch (err: any) {
            console.error('Failed to fetch news from API Setu', err);
            this.error.set('Failed to load real data. Displaying fallback data instead.');

            // Fallback for demonstration purposes if credentials aren't set up yet
            this.setFallbackData();
        } finally {
            this.isLoading.set(false);
        }
    }

    async fetchSchemeDetails(schemeId: string) {
        try {
            const response = await fetch(`${this.SCHEME_API_URL}/${schemeId}`, {
                method: 'GET',
                headers: this.headers
            });

            if (!response.ok) throw new Error('Failed to fetch scheme details');

            return await response.json();
        } catch (err) {
            console.error(`Error fetching scheme ${schemeId}:`, err);
            return null;
        }
    }

    // Temporary fallback method to show UI when API keys are not provided
    private setFallbackData() {
        this.newsUpdates.set([
            {
                title: 'New SSP Scholarship Deadline Extended',
                source: 'Karnataka Govt',
                url: 'https://ssp.karnataka.gov.in',
                date: new Date().toISOString()
            },
            {
                title: 'Education Loan Interest Subsidy Announced',
                source: 'Ministry of Education',
                url: 'https://vidyalakshmi.co.in',
                date: new Date().toISOString()
            }
        ]);
    }
}