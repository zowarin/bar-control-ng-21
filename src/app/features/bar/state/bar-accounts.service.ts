import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { IAccount } from '../models/domain/domain';
import { BarService } from '../services/bar.service';

@Injectable({
  providedIn: 'root',
})
export class BarAccountsService {
  private readonly barService = inject(BarService);
  private readonly _closeAccounts = signal<IAccount[]>([]);
  public closeAccounts = computed(() => this._closeAccounts());
  private readonly _openAccounts = signal<IAccount[]>([]);
  public openAccounts = computed(() => this._openAccounts());
  private readonly _selectedAccount = signal<IAccount | undefined>(undefined);
  public selectedAccount = computed(() => this._selectedAccount());

  getCloseAccounts(): Observable<IAccount[]> {
    return this.barService
      .getCloseAccounts()
      .pipe(tap((accounts) => this._closeAccounts.set(accounts)));
  }

  getOpenAccounts(): Observable<IAccount[]> {
    return this.barService
      .getOpenAccounts()
      .pipe(tap((accounts) => this._openAccounts.set(accounts)));
  }

  onSelectOpenAccount(id: string): Observable<IAccount | undefined> {
    const account = this._openAccounts().find((acc) => acc.id === id);
    this._selectedAccount.set(account);
    return of(account);
  }

  onSelectCloseAccount(id: string): Observable<IAccount | undefined> {
    const account = this._closeAccounts().find((acc) => acc.id === id); // todo ir a la base de datos por el dato
    this._selectedAccount.set(account);
    return of(account);
  }
}
