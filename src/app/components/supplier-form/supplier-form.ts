import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SupplierService } from '../../services/supplier-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Supplier } from '../../models/supplier';

@Component({
  selector: 'app-supplier-form',
  imports: [CommonModule, FormsModule, FormsModule, ReactiveFormsModule],
  templateUrl: './supplier-form.html',
  styleUrl: './supplier-form.scss',
})
export class SupplierForm implements OnInit {
  form!: FormGroup;
  reference?: string | null;
  supplier: Supplier = {
    name: undefined,
    reference: undefined,
  };

  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
    });

    this.reference = this.route.snapshot.paramMap.get('id');
    if (this.reference) {
      this.supplierService.getByReference(this.reference).subscribe((s) => {
        this.supplier = s.supplier;
      });
    }
  }

  save(): void {
    if (this.form.invalid) return;

    if (this.reference) {
      this.supplierService
        .update(this.supplier)
        .subscribe(() => this.router.navigate(['/suppliers']));
    } else {
      this.supplierService
        .create(this.supplier)
        .subscribe(() => this.router.navigate(['/suppliers']));
    }
  }
}
