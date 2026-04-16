import { Component, inject } from '@angular/core';
import { BarAccountsService } from '../../state/bar-accounts.service';
import { JsonPipe } from '@angular/common';
import { DrinksMenu } from '../../../drinks-menu/components/drinks-menu/drinks-menu';
import { CardAccountSummary } from '../../components/card-account-summary/card-account-summary';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-page-detail-account-panel',
  imports: [JsonPipe, DrinksMenu, CardAccountSummary, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './page-detail-account-panel.html',
  standalone: true,
  host: {
    class: 'block w-full overflow-hidden',
  },
})
export default class PageDetailAccountPanel {
  protected readonly barAccountsService = inject(BarAccountsService);
}
