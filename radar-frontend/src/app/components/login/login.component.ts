import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm!: FormGroup;

  constructor(private router: Router, private fb: FormBuilder) 
  {
    this.loginForm = this.fb.group({
      login: ['', Validators.required], 
      senha: ['', Validators.required]  
    });
  }
  

  get f( )
  {
    return this.loginForm.controls;
  }

  async verificarLogin() {

    if (this.loginForm.invalid) {
      return;
    }

    const dados = this.loginForm.value;
    try {
      const response = await fetch('http://localhost:3000/login', { 
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        
        body: JSON.stringify({
            login: dados.login,  
            senha: dados.senha
        })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        this.router.navigate(['/equipamentos-listar']);
      } else {
        alert("Erro: " + data.error);
      }

    } catch (error) {
      console.error('Erro de conexão', error);
      alert('Erro ao conectar com o servidor');
    }
  }
}