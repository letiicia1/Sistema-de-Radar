import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http'; 
import { ActivatedRoute } from '@angular/router';
import { Equipamento } from './equipamento.model';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-equipamento-listar',
  templateUrl: './equipamento-listar.component.html',
  styleUrls: ['./equipamento-listar.component.css']
})
export class EquipamentoListarComponent implements OnInit {


  listaEquipamentos: Equipamento[] = [];
  filtroForm: FormGroup;
    mensagem: string = '';

  constructor(
    private fb: FormBuilder,
      private router: Router, 
      private http: HttpClient, 
      private route: ActivatedRoute,
      private cdr: ChangeDetectorRef
  ) {this.filtroForm = this.fb.group({
      codigo: [''],
      faixa: [''],
      status: ['todos'],
      integrador: ['']
});}

  ngOnInit(): void {
    
    this.filtroForm.valueChanges
      .pipe(
        debounceTime(500), 
        distinctUntilChanged() 
      )
      .subscribe(valores => {
        this.pesquisar(valores); 
      });
      
      
      this.pesquisar(this.filtroForm.value);
  }

  
pesquisar(filtros: any) {
    console.log('Tentando pesquisar com:', filtros);

    const token = localStorage.getItem('token');
    
    if (!token) return;

    let params = new HttpParams();

    
    if (filtros.codigo && filtros.codigo.trim() !== '') {
        params = params.set('codigo', filtros.codigo);
    }

   
    if (filtros.faixa && filtros.faixa.trim() !== '') {
        params = params.set('faixa', filtros.faixa);
    }
    
 
    if (filtros.integrador && filtros.integrador.trim() !== '') {
        params = params.set('integrador', filtros.integrador);
    }


    if (filtros.status && filtros.status !== 'todos') {
        const valorBoolean = filtros.status === 'ativo' ? 'true' : 'false';
        params = params.set('ativo', valorBoolean);
    }

    console.log('Params enviados ao backend:', params.toString());

   
    this.http.get<any[]>('http://localhost:3000/equipamentos', {
        headers: { 'Authorization': `Bearer ${token}` },
        params: params
    }).subscribe({
        next: (dados) => {
            this.listaEquipamentos = dados;
            console.log("Equipamentos encontrados:", this.listaEquipamentos.length);
        },
        error: (erro) => {
            console.error("Erro ao buscar:", erro);
        }
    });

        
}

limparFiltros() {
 
  this.filtroForm.setValue({
    codigo: '',
    faixa: '',
    integrador: '', 
    status: 'todos'
  });

  this.pesquisar(this.filtroForm.value);
}

 
  async excluir(id: number | undefined) {
    if (!id) return;

    const confirmacao = confirm('Tem certeza que deseja excluir este equipamento?');
    if (!confirmacao) return;

    const token = localStorage.getItem('token');

    try {
        const response = await fetch(`http://localhost:3000/equipamentos/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}` 
            }
        });

        if (response.ok) {
            this.mensagem = 'Equipamento excluído com sucesso!';
           
            this.listaEquipamentos = this.listaEquipamentos.filter(item => item.id !== id);
        } else {
            this.mensagem ='Erro ao excluir. Tente novamente.';
        }

    } catch (error) {
        console.error('Erro na exclusão:', error);
        this.mensagem ='Erro de conexão.';
    }
  }
 
}