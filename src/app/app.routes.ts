import { Routes } from '@angular/router';
import { ProductSearch } from './components/product-search/product-search';
import { SupplierList } from './components/supplier-list/supplier-list';
import { ProductForm } from './components/product-form/product-form';
import { Dashboard } from './components/dashboard/dashboard';
import { SupplierForm } from './components/supplier-form/supplier-form';
import { ProductList } from './components/product-list/product-list';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'products', component: ProductList },
  { path: 'products/new', component: ProductForm },
  { path: 'products/:id', component: ProductForm },
  { path: 'search', component: ProductSearch },
  { path: 'suppliers', component: SupplierList },
  { path: 'suppliers/new', component: SupplierForm },
  { path: 'suppliers/:id', component: SupplierForm },
];
