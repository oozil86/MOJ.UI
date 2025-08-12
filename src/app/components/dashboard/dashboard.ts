import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { Supplier } from '../../models/supplier';
import { ProductService } from '../../services/product-service';
import { SupplierService } from '../../services/supplier-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  reorderList: Product[] = [];
  minOrderStopList: Product[] = [];
  largestSupplier?: Supplier;

  constructor(
    private productService: ProductService,
    private supplierService: SupplierService
  ) {}

  ngOnInit(): void {
    this.productService
      .getReorderList()
      .subscribe((data) => (this.reorderList = data));
    this.productService
      .getMinOrderStopList()
      .subscribe((data) => (this.minOrderStopList = data));
    this.supplierService
      .getLargestSupplier()
      .subscribe((data) => (this.largestSupplier = data));
  }
}
