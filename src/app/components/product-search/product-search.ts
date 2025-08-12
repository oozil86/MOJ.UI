import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-search.html',
  styleUrl: './product-search.scss',
})
export class ProductSearch {
  query = '';
  results: Product[] = [];
  searched = false;

  constructor(private productService: ProductService) {}

  search(): void {
    if (!this.query.trim()) return;
    this.productService.search(this.query).subscribe((data) => {
      this.results = data;
      this.searched = true;
    });
  }
}
