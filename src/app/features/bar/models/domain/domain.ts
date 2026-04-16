export interface IAccount {
  id: string;
  type: 'barra' | 'venta';
  name?: string;
  total: number;
  lastOrderTime: string;
  status: 'open' | 'close';
  products: IProduct[];
}

export interface IProduct {
  id: string;
  sku: string;
  category: string;
  name: string;
  price: number;
  isCanceled: boolean;
}
