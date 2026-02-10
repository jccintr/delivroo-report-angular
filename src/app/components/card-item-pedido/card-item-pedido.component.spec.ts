import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardItemPedidoComponent } from './card-item-pedido.component';

describe('CardItemPedidoComponent', () => {
  let component: CardItemPedidoComponent;
  let fixture: ComponentFixture<CardItemPedidoComponent>;



  const mockProduto = {
  id: 1,
  user_id: 1,
  categoria_id: 1,
  nome: "Big Taste",
  descricao: "Dois hamburgueres, alface, molho especial",
  imagem: "https://imagem.com",
  preco: '10.99',
  ativo: true,
  pizza: false,
  };

  const mockItemPedido = {
  id: 1,
  quantidade: 1,
  total: '10',
  obrigatorios: [],
  adicionais: [],
  observacao: null,
  produto: mockProduto,
  }


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardItemPedidoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardItemPedidoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    component.item = mockItemPedido;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });
});
