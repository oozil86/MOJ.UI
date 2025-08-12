import { Component, OnInit } from '@angular/core';
import { Supplier } from '../../models/supplier';
import { SupplierService } from '../../services/supplier-service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';

@Component({
  selector: 'app-supplier-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './supplier-list.html',
  styleUrl: './supplier-list.scss',
})
export class SupplierList implements OnInit {
  suppliers: any = [];
  largestSupplier?: Supplier;

  constructor(private supplierService: SupplierService) {}

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.supplierService.getAll().subscribe(
      (data) => {
        this.suppliers = data.suppliers;
      },
      (error) => {}
    );
  }

  deleteSupplier(reference: string): void {
    if (confirm('Are you sure?')) {
      this.supplierService
        .delete(reference)
        .subscribe(() => this.loadSuppliers());
    }
  }
}
