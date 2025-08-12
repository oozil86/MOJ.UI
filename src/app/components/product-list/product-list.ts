import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit {
  products: Product[] = [];
  reorderList: Product[] = [];
  minOrderStopList: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService
      .getAll()
      .subscribe((data) => (this.products = data.products));
  }

  deleteProduct(reference: string): void {
    if (confirm('Are you sure?')) {
      this.productService
        .delete(reference)
        .subscribe(() => this.loadProducts());
    }
  }

  loadStatistics(): void {
    this.productService
      .getReorderList()
      .subscribe((data) => (this.reorderList = data));
    this.productService
      .getMinOrderStopList()
      .subscribe((data) => (this.minOrderStopList = data));
  }
}
