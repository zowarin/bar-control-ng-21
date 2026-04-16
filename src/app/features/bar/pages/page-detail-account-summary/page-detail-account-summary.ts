import { Component, inject } from '@angular/core';
import { BarAccountsService } from '../../state/bar-accounts.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-page-detail-account-summary',
  imports: [CurrencyPipe],
  templateUrl: './page-detail-account-summary.html',
  standalone: true,
})
export default class PageDetailAccountSummary {
  protected readonly barAccountsService = inject(BarAccountsService);
}
