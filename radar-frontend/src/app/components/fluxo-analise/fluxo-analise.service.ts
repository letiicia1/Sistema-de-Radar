import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AnaliseFluxo {
  equipamentoId: number;
  quantidade_fluxos: number;
  equipamento?: {
    codigo: string;
    local: string;
  };
}


@Injectable({
  providedIn: 'root'
})
export class FluxoAnaliseService {
  private apiUrl = 'http://localhost:3000/fluxos/analise';

  constructor(private http: HttpClient) { }

  private getHeaders() {
      const token = localStorage.getItem('token');
      if (!token) {
          return {}; 
      }
      return {
        headers: new HttpHeaders({
          'Authorization': `Bearer ${token}`
        })
      };
    }

  buscarAnalise(dataInicio?: string, dataFim?: string): Observable<AnaliseFluxo[]> {
    let params = new HttpParams();

    if (dataInicio && dataFim) {
      params = params.set('dataInicio', dataInicio);
      params = params.set('dataFim', dataFim);
    }
    const options = {
      params: params,
      ...this.getHeaders()
    };

    return this.http.get<AnaliseFluxo[]>(this.apiUrl,  options);
  }
}
