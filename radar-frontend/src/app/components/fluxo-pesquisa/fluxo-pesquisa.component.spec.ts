import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FluxoPesquisaComponent } from './fluxo-pesquisa.component';

describe('LoginComponent', () => {
  let component: FluxoPesquisaComponent;
  let fixture: ComponentFixture<FluxoPesquisaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FluxoPesquisaComponent]
    });
    fixture = TestBed.createComponent(FluxoPesquisaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
