import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelecionarBarbeiroPage } from './selecionar-barbeiro.page';

describe('SelecionarBarbeiroPage', () => {
  let component: SelecionarBarbeiroPage;
  let fixture: ComponentFixture<SelecionarBarbeiroPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SelecionarBarbeiroPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
