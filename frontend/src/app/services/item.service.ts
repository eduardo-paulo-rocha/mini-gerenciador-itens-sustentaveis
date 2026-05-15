import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';

@Injectable({ providedIn: 'root' })
export class ItemService {
  private readonly apiUrl = '/api/itens';

  constructor(private http: HttpClient) {}

  listar(): Observable<Item[]> {
    return this.http.get<Item[]>(this.apiUrl);
  }

  salvar(item: Item): Observable<Item> {
    return this.http.post<Item>(this.apiUrl, item);
  }
}
