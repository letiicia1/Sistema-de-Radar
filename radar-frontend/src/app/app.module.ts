import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { EquipamentoListarComponent } from './components/equipamento-listar/equipamento-listar.component';
import { EquipamentoFormComponent } from './components/equipamento-form/equipamento-form.component';
import { FluxoPesquisaComponent } from './components/fluxo-pesquisa/fluxo-pesquisa.component';
import { FluxoAnaliseComponent } from './components/fluxo-analise/fluxo-analise.component';
import { ReactiveFormsModule } from '@angular/forms';


import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },
  { path: 'equipamentos-listar', component: EquipamentoListarComponent },
  { path: 'equipamentos-listar/editar/:id', component: EquipamentoFormComponent }, 
  { path: 'equipamentos-listar/novo', component: EquipamentoFormComponent },
  { path: 'equipamentos-atualizar/:id', component: EquipamentoFormComponent },
  { path: 'fluxos/pesquisa', component: FluxoPesquisaComponent },
  { path: 'fluxos/analise', component: FluxoAnaliseComponent }
  
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    EquipamentoListarComponent,
    EquipamentoFormComponent,
    FluxoPesquisaComponent,
    FluxoAnaliseComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule, 
    FormsModule,
    RouterModule.forRoot(routes),
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
