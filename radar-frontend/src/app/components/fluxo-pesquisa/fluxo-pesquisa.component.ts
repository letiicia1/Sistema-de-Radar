import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FluxoPesquisaService, Fluxo } from './fluxo-pesquisa.service';

@Component({
  selector: 'app-fluxo-pesquisa',
  templateUrl: './fluxo-pesquisa.component.html',
  styleUrls: ['./fluxo-pesquisa.component.css']
})
export class FluxoPesquisaComponent {

  filtroForm: FormGroup;
  resultados: Fluxo[] = [];
  mensagem: string = '';

  constructor(
    private pesquisaService: FluxoPesquisaService,
    private fb: FormBuilder
  ) {
    // Cria o formulário com campos vazios
    this.filtroForm = this.fb.group({
      dataInicio: [''],
      dataFim: [''],
      horaInicio: [''],
      horaFim: [''],
      codigo: [''],
      faixa: [''],
      placa: ['']
    });
  }

  aoPesquisar() {
    // Validação: Pelo menos um filtro deve ser informado 
    if (!this.validarSeTemFiltro()) {
      this.mensagem = 'Por favor, preencha pelo menos um filtro.';
      return;
    }

    this.mensagem = 'Pesquisando...';
    this.resultados = []; // Limpa a tabela anterior

    this.pesquisaService.pesquisar(this.filtroForm.value).subscribe({
      next: (dados) => {
        this.resultados = dados;
        if (this.resultados.length === 0) {
          this.mensagem = 'Nenhum registro encontrado.';
        } else {
          this.mensagem = '';
        }
      },
      error: (erro) => {
        console.error(erro);
        this.mensagem = 'Erro ao buscar fluxos. Verifique sua conexão.';
      }
    });
  }

  // Função auxiliar para verificar se o usuário digitou algo
  validarSeTemFiltro(): boolean {
    const valores = this.filtroForm.value;
    // Retorna true se pelo menos um campo tiver valor
    return Object.values(valores).some(v => v !== null && v !== '');
  }

  limpar() {
    this.filtroForm.reset();
    this.resultados = [];
    this.mensagem = '';
  }
}