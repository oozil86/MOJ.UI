import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Supplier } from '../models/supplier';
import { reference } from '@popperjs/core';

@Injectable({
  providedIn: 'root',
})
export class SupplierService {
  private apiUrl = 'https://localhost:7172/api/suppliers';
  constructor(private http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getByReference(reference: string): Observable<any> {
    return this.http.get<Supplier>(
      `${this.apiUrl}/get-by-reference/${reference}`
    );
  }

  create(supplier: Supplier): Observable<Supplier> {
    return this.http.post<Supplier>(this.apiUrl, supplier);
  }

  update(supplier: Supplier): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}`, supplier);
  }

  delete(reference: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}`, {
      body: { reference },
    });
  }

  getLargestSupplier(): Observable<Supplier> {
    return this.http.get<Supplier>(`${this.apiUrl}/largest-supplier`);
  }
}
