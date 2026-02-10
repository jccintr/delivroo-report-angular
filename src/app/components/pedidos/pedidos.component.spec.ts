import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedidosComponent } from './pedidos.component';
import { provideHttpClientTesting } from '@angular/common/http/testing';  
import { provideHttpClient } from '@angular/common/http';


describe('PedidosComponent', () => {
  let component: PedidosComponent;
  let fixture: ComponentFixture<PedidosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PedidosComponent],
       providers: [
        provideHttpClient(),  // HttpClient base (obrigatório!)
        provideHttpClientTesting()  //  Mock para testes HTTP
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PedidosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
