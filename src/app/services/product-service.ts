import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = 'https://localhost:7172/api/products'; // Replace with your .NET 8 API URL

  constructor(private http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getByReference(reference: string): Observable<any> {
    return this.http.get<Product>(
      `${this.apiUrl}/get-by-reference/${reference}`
    );
  }

  create(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  update(product: Product): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}`, product);
  }

  delete(reference: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}`, {
      body: { reference },
    });
  }

  search(query: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/search?query=${query}`);
  }

  getReorderList(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/reorder-list`);
  }

  getMinOrderStopList(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/min-order-stop`);
  }
}
