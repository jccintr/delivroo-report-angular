import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private readonly apiUrl = '/assets/data/pedidos_02_2026.json';

  //constructor(private http: HttpClient) {} // injeta o hhtp no compomente pelo construtor
 http = inject(HttpClient);  // pode-se injetar o hhtp desta forma
  getPedidos(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
