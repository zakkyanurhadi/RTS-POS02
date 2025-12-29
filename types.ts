
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number | 'infinite';
  image?: string;
  category: string;
}

export interface Transaction {
  id: string;
  time: string;
  date: string;
  amount: number;
  status: 'Lunas' | 'Pending' | 'Gagal';
  method: 'QRIS' | 'Tunai' | 'Kartu';
}

export enum Tab {
  Home = 'Home',
  Produk = 'Produk',
  Kasir = 'Kasir',
  Ringkasan = 'Ringkasan',
  Saya = 'Saya'
}
