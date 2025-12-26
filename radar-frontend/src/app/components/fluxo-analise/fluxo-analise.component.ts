import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms'; // Importe FormBuilder e FormGroup
import { FluxoAnaliseService, AnaliseFluxo } from './fluxo-analise.service';

@Component({
  selector: 'app-fluxo-analise', 
  templateUrl: './fluxo-analise.component.html', 
  styleUrls: ['./fluxo-analise.component.css'] 
})
export class FluxoAnaliseComponent implements OnInit {

  
  filtroForm: FormGroup;
  
  relatorio: AnaliseFluxo[] = [];
  mensagem: string = '';

  constructor(
    private analiseService: FluxoAnaliseService,
    private fb: FormBuilder 
  ) {
    
    this.filtroForm = this.fb.group({
      dataInicio: [''], 
      dataFim: ['']     
    });
  }

  ngOnInit() {
    this.gerarRelatorio();
  }

  gerarRelatorio() {
   
    const { dataInicio, dataFim } = this.filtroForm.value;

    this.analiseService.buscarAnalise(dataInicio, dataFim).subscribe({
      next: (dados) => {
        this.relatorio = dados;
        this.mensagem = this.relatorio.length === 0 ? 'Nenhum dado encontrado.' : '';
      },
      error: (erro) => {
        console.error('Erro:', erro);
        this.mensagem = 'Erro ao carregar análise.';
      }
    });
  }

  limparFiltros() {
    this.filtroForm.reset(); 
    this.gerarRelatorio(); 
  }
}