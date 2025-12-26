import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class EquipamentoService {

  apiUrl = 'http://localhost:3000'; 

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

  getMunicipios() {
   
    return this.http.get<any[]>(`${this.apiUrl}/municipios`, this.getHeaders());
  }

  getIntegradores() {
    
    return this.http.get<any[]>(`${this.apiUrl}/integradores`, this.getHeaders());
  }
}