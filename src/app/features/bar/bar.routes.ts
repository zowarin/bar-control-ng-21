import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { BarAccountsService } from './state/bar-accounts.service';

export default [
  {
    path: '',
    loadComponent: () => import('./pages/page-bar-panel/page-bar-panel'),
    children: [
      {
        path: 'open-accounts',
        loadComponent: () => import('./pages/page-bar-open-accounts/page-bar-open-accounts'),
        resolve: {
          list: () => inject(BarAccountsService).getOpenAccounts(),
        },
        children: [
          {
            path: ':id',
            loadComponent: () =>
              import('./pages/page-detail-account-panel/page-detail-account-panel'),
            resolve: {
              account: (route: ActivatedRouteSnapshot) =>
                inject(BarAccountsService).onSelectOpenAccount(route.paramMap.get('id')!),
            },
            children: [
              {
                path: 'summary',
                loadComponent: () => import('./pages/page-detail-account-summary/page-detail-account-summary'),
              },
              {
                path: 'order',
                loadComponent: () => import('./pages/page-detail-account-order/page-detail-account-order'),
              },
              {
                path: '',
                redirectTo: 'summary',
                pathMatch: 'full',
              },
            ],
          },
        ],
      },
      {
        path: 'close-accounts',
        loadComponent: () => import('./pages/page-bar-close-accounts/page-bar-close-accounts'),
        resolve: {
          list: () => inject(BarAccountsService).getCloseAccounts(),
        },
      },
      {
        path: '',
        redirectTo: 'open-accounts',
        pathMatch: 'full',
      },
    ],
  },
] as Routes;
