import { Injectable, signal, computed } from '@angular/core';
import PouchDB from 'pouchdb';
import * as OTPAuth from 'otpauth';

export interface Transaction {
  _id: string;
  amount: number;
  type: 'DEBIT' | 'CREDIT';
  timestamp: string;
  synced: boolean;
  merchantId?: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class OfflineWalletService {
  private db: PouchDB.Database<Transaction>;
  private remoteCouch = 'http://localhost:5984/studpay_wallet'; // Replace with actual remote URL
  
  // Signals for state
  readonly balance = signal<number>(0);
  readonly transactions = signal<Transaction[]>([]);
  readonly syncStatus = signal<'ONLINE' | 'OFFLINE' | 'SYNCING'>('OFFLINE');

  constructor() {
    this.db = new PouchDB('studpay_wallet');
    this.initWallet();
    this.setupSync();
    
    // Initial balance calculation
    this.recalculateBalance();
  }

  private async initWallet() {
    // Load initial data
    this.fetchTransactions();
  }

  private async fetchTransactions() {
    try {
      const result = await this.db.allDocs({ include_docs: true, descending: true });
      const txs = result.rows.map(row => row.doc as Transaction);
      this.transactions.set(txs);
      this.recalculateBalance();
    } catch (err) {
      console.error('Error fetching transactions', err);
    }
  }

  private recalculateBalance() {
    const total = this.transactions().reduce((acc, tx) => {
      return tx.type === 'CREDIT' ? acc + tx.amount : acc - tx.amount;
    }, 0);
    this.balance.set(total);
  }

  // Generate TOTP for Offline Payment
  generateOfflineToken(secret: string): string {
    // In a real app, the secret would be securely stored/retrieved
    const totp = new OTPAuth.TOTP({
      issuer: 'STUD Pay',
      label: 'StudentWallet',
      algorithm: 'SHA1',
      digits: 6,
      period: 30, // 30 seconds validity
      secret: OTPAuth.Secret.fromUTF8(secret)
    });
    return totp.generate();
  }

  // Create a signed JWT-like token (Placeholder for actual crypto signing)
  generateSignedOfflineTransaction(amount: number): string {
    const payload = {
      amount,
      timestamp: new Date().toISOString(),
      nonce: Math.random().toString(36).substring(7)
    };
    // In production, sign this payload with a private key stored in secure storage
    return btoa(JSON.stringify(payload)); 
  }

  async addTransaction(amount: number, type: 'DEBIT' | 'CREDIT', description: string) {
    const tx: Transaction = {
      _id: new Date().toISOString(),
      amount,
      type,
      timestamp: new Date().toISOString(),
      synced: false,
      description
    };

    try {
      await this.db.put(tx);
      await this.fetchTransactions();
      return true;
    } catch (err) {
      console.error('Error adding transaction', err);
      return false;
    }
  }

  private setupSync() {
    this.db.sync(this.remoteCouch, {
      live: true,
      retry: true
    }).on('change', (info) => {
      this.syncStatus.set('SYNCING');
      this.fetchTransactions();
    }).on('paused', (err) => {
      this.syncStatus.set('ONLINE'); // Replication paused (e.g. user went offline)
    }).on('active', () => {
      this.syncStatus.set('SYNCING');
    }).on('denied', (err) => {
      console.error('Sync denied', err);
    }).on('complete', (info) => {
      this.syncStatus.set('ONLINE');
    }).on('error', (err) => {
      this.syncStatus.set('OFFLINE');
    });
  }
}
