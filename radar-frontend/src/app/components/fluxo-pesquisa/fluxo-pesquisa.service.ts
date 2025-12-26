import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Fluxo {
  id: number;
  data: string;
  hora: string;
  placa: string;
  velMed: number;
  equipamento?: {
    codigo: string;
    local: string;
    faixa: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class FluxoPesquisaService {

 
  private apiUrl = 'http://localhost:3000/fluxos/pesquisar'; 

  constructor(private http: HttpClient) { }

  private getHeaders() {
    const token = localStorage.getItem('token');
    if (!token) return {}; 
    
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  pesquisar(filtros: any): Observable<Fluxo[]> {
    let params = new HttpParams();

    
    Object.keys(filtros).forEach(key => {
      if (filtros[key]) {
        params = params.set(key, filtros[key]);
      }
    });

    
    const options = {
      params: params,
      ...this.getHeaders()
    };

    return this.http.get<Fluxo[]>(this.apiUrl, options);
  }
}