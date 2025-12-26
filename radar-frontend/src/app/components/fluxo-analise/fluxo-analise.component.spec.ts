import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FluxoAnaliseComponent } from './fluxo-analise.component';

describe('FluxoAnaliseComponent', () => {
  let component: FluxoAnaliseComponent;
  let fixture: ComponentFixture<FluxoAnaliseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FluxoAnaliseComponent]
    });
    fixture = TestBed.createComponent(FluxoAnaliseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
