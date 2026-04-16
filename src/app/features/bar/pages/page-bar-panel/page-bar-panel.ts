import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SearchAccountFilter } from '../../components/search-account-filter/search-account-filter';

@Component({
  selector: 'app-page-bar-panel',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, SearchAccountFilter],
  templateUrl: './page-bar-panel.html',
  standalone: true,
})
export default class PageBarPanel {}
