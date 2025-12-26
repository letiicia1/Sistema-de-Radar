import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipamentoListarComponent } from './equipamento-listar.component';

describe('EquipamentoListarComponent', () => {
  let component: EquipamentoListarComponent;
  let fixture: ComponentFixture<EquipamentoListarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EquipamentoListarComponent]
    });
    fixture = TestBed.createComponent(EquipamentoListarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
