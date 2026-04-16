import { Component, inject } from '@angular/core';
import { BarAccountsService } from '../../state/bar-accounts.service';
import { CardAccountSummary } from '../../components/card-account-summary/card-account-summary';

@Component({
  selector: 'app-page-bar-close-accounts',
  imports: [CardAccountSummary],
  templateUrl: './page-bar-close-accounts.html',
  standalone: true,
})
export default class PageBarCloseAccounts {
  protected readonly barAccountsService = inject(BarAccountsService);
}
