import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http'; 
import { EquipamentoService } from './equipamento.service';

@Component({
  selector: 'app-equipamento-form',
  templateUrl: './equipamento-form.component.html',
  styleUrls: ['./equipamento-form.component.css']
})
export class EquipamentoFormComponent implements OnInit {

  formulario!: FormGroup;
  ehEdicao = false;
  idUrl: string | null = null;
  mensagem: string = '';
  
  listaMunicipios: any[] = [];
  listaIntegradores: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient,      
    private service: EquipamentoService 
  ) { }

  ngOnInit(): void {

    const token = localStorage.getItem('token');
    
    if (!token) return;

    this.criarFormulario();


    this.carregarListasApoio();

   
    this.idUrl = this.route.snapshot.paramMap.get('id');
    
    if (this.idUrl) {
      this.ehEdicao = true;
     
      this.carregarDadosEquipamento(this.idUrl);
    }
  }

  criarFormulario() {
    this.formulario = this.fb.group({
      codigo: ['', Validators.required],
      ativo: [true],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      local: ['', Validators.required],
      velocidadeLimite: [0],
      tipo: ['', Validators.required],
      faixa: ['', Validators.required],
      lacre: ['', Validators.required],
      dataAfericao: ['', Validators.required],
      numeroInmetro: ['', Validators.required],
      dataRegistroInmetro: ['', Validators.required],
      integradorId: [null, Validators.required],
      municipioId: [null, Validators.required]
    });
  }


  carregarDadosEquipamento(id: string | number) {
    const token = localStorage.getItem('token');
    
    this.http.get<any>(`http://localhost:3000/equipamentos/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).subscribe({
      next: (dados) => {
       
        if (dados.dataAfericao) {
          dados.dataAfericao = dados.dataAfericao.split('T')[0];
        }
        if (dados.dataRegistroInmetro) {
          dados.dataRegistroInmetro = dados.dataRegistroInmetro.split('T')[0];
        }

       
        this.formulario.patchValue(dados);
      },
      error: (erro) => {
        console.error('Erro ao buscar:', erro);
        this.mensagem = 'Erro ao carregar dados do equipamento.';
        this.router.navigate(['/equipamentos-listar']);
      }
    });
  }

 
  salvar() {
    if (this.formulario.invalid) {
    this.formulario.markAllAsTouched();
   
    this.mensagem = "Preencha todos os campos obrigatórios!";
    return; 
  }

    const dadosDoForm = this.formulario.value;

    if (this.ehEdicao && this.idUrl) {
      this.atualizar(this.idUrl, dadosDoForm);
    } else {
      this.cadastrar(dadosDoForm);
    }
  }


  cadastrar(dados: any) {
    const token = localStorage.getItem('token');

    this.http.post('http://localhost:3000/equipamentos', dados, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).subscribe({
      next: () => {
        this.mensagem = 'Equipamento cadastrado com sucesso!';
        this.router.navigate(['/equipamentos-listar']);
      },
      error: (erro) => {
        console.error(erro);
        this.mensagem = 'Erro ao cadastrar.';
      }
    });
  }

  get f () 
  {
    return this.formulario.controls;
  }
  
  atualizar(id: string | number, dados: any) {
    const token = localStorage.getItem('token');

    this.http.put(`http://localhost:3000/equipamentos/${id}`, dados, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).subscribe({
      next: () => {
        this.mensagem = 'Equipamento atualizado com sucesso!';
        this.router.navigate(['/equipamentos-listar']);
      },
      error: (erro) => {
        console.error(erro);
        this.mensagem = 'Erro ao atualizar.';
      }
    });
  }
cancelar(): void {
    
    this.router.navigate(['/equipamentos-listar']);
  }

carregarListasApoio() {
    
    this.service.getMunicipios().subscribe((d: any) => {
        this.listaMunicipios = d;
    });

    this.service.getIntegradores().subscribe((d: any) => {
        this.listaIntegradores = d;
    });
  }
}