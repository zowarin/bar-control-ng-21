import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IAccount, IProduct } from '../models/domain/domain';

const products: IProduct[] = [
  {
    id: '1',
    sku: 'OLD',
    category: 'cocteles',
    name: 'Old Fashioned',
    price: 10,
    isCanceled: false,  
  },
  {
    id: '2',
    sku: 'NEGRONI',
    category: 'cocteles',
    name: 'Negroni',
    price: 10,
    isCanceled: false, 
  },
  {
    id: '3',
    sku: 'CORONA',
    category: 'Cervezas',
    name: 'Corona',
    price: 10,
    isCanceled: false,
  },
  {
    id: '4',
    sku: 'VINO',
    category: 'Vinos',
    name: 'Vino',
    price: 10,
    isCanceled: false,
  },
  {
    id: '5',
    sku: 'VINO',
    category: 'Vinos',
    name: 'Vino',
    price: 10,
    isCanceled: false,
  },
  {
    id: '6',
    sku: 'VINO',
    category: 'Vinos',
    name: 'Vino',
    price: 10,
    isCanceled: false,
  },
  {
    id: '7',
    sku: 'VINO',
    category: 'Vinos',
    name: 'Vino',
    price: 10,
    isCanceled: false,
  },
];

@Injectable({
  providedIn: 'root',
})
export class BarService {
  getCloseAccounts(): Observable<IAccount[]> {
    return of([
      {
        id: '1',
        type: 'barra',
        name: 'Ricardo Alarcón',
        total: 42.5,
        status: 'close',
        lastOrderTime: '10:00 AM',
        products,
      },
      {
        id: '2',
        type: 'barra',
        name: 'Cliente Frecuente',
        total: 28.0,
        status: 'close',
        lastOrderTime: '10:00 AM',
        products,
      },
      {
        id: '3',
        type: 'barra',
        name: 'Elena Martínez',
        total: 19.5,
        status: 'close',
        lastOrderTime: '10:00 AM',
        products,
      },
    ]);
  }
  getOpenAccounts(): Observable<IAccount[]> {
    return of([
      {
        id: '1',
        type: 'barra',
        name: 'Ricardo Alarcón',
        total: 42.5,
        status: 'open',
        lastOrderTime: '10:00 AM',
        products,
      },
      {
        id: '2',
        type: 'barra',
        name: 'Cliente Frecuente',
        total: 28.0,
        status: 'open',
        lastOrderTime: '10:00 AM',
        products,
      },
      {
        id: '3',
        type: 'barra',
        name: 'Elena Martínez',
        total: 19.5,
        status: 'open',
        lastOrderTime: '10:00 AM',
        products,
      },
    ]);
  }
}
