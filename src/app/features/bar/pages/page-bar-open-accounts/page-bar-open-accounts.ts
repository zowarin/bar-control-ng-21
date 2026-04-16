import { Component, inject } from '@angular/core';
import { BarAccountsService } from '../../state/bar-accounts.service';
import { CardAccountSummary } from '../../components/card-account-summary/card-account-summary';
import { RouterOutlet } from '@angular/router';
import { DrawerComponent } from '../../../../layout/components/drawer/drawer.component';

@Component({
  selector: 'app-page-bar-open-accounts',
  imports: [CardAccountSummary, RouterOutlet, DrawerComponent],
  templateUrl: './page-bar-open-accounts.html',
  standalone: true,
})
export default class PageBarOpenAccounts {
  protected readonly barAccountsService = inject(BarAccountsService);
}
