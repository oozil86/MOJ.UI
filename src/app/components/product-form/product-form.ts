import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Supplier } from '../../models/supplier';
import { ProductService } from '../../services/product-service';
import { SupplierService } from '../../services/supplier-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-form',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule, // <-- add here
    FormsModule,
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm implements OnInit {
  form!: FormGroup;
  suppliers: Supplier[] = [];
  reference?: string | null;
  product: Product = {
    name: undefined,
    reference: undefined,
    quantity: undefined,
    productUnit: 'Kilo',
    reorderLevel: undefined,
    supplierReference: undefined,
    unitPrice: undefined,
    unitsInStock: undefined,
    unitsOnOrder: undefined,
  };

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private supplierService: SupplierService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      productUnit: ['', Validators.required],
      reorderLevel: [0, Validators.required],
      supplierReference: ['', Validators.required],
      unitPrice: [0, Validators.required],
      unitsInStock: [0, Validators.required],
      unitsOnOrder: [0, Validators.required],
      quantity: [0, Validators.required],
    });

    this.reference = this.route.snapshot.paramMap.get('id');
    if (this.reference) {
      this.productService
        .getByReference(this.reference)
        .subscribe((p) => (this.product = p.product));
    }

    this.supplierService
      .getAll()
      .subscribe((data) => (this.suppliers = data.suppliers));
  }

  save(): void {
    if (this.form.invalid) return;

    if (this.reference) {
      this.productService
        .update(this.product)
        .subscribe(() => this.router.navigate(['/products']));
    } else {
      this.productService
        .create(this.product)
        .subscribe(() => this.router.navigate(['/products']));
    }
  }
}
