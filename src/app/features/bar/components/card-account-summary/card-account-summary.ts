import { Component, Input } from '@angular/core';
import { IAccount } from '../../models/domain/domain';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-account-summary',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './card-account-summary.html',
  standalone: true,
})
export class CardAccountSummary {
  @Input({ required: true }) account!: IAccount;
}
