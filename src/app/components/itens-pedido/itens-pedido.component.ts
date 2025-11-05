import { Component,Input } from '@angular/core';
import { CardItemPedidoComponent } from "../card-item-pedido/card-item-pedido.component";

interface Produto {
  id: number;
  user_id: number;
  categoria_id: number;
  nome: string;
  descricao: string;
  imagem: string;
  preco: string;
  ativo: boolean;
  pizza: boolean;
  
}

interface ItemPedido {
  id: number;
  quantidade: number;
  total: string;
  obrigatorios: string[];
  adicionais: string[];
  observacao: string | null;
  produto: Produto;
}


@Component({
  selector: 'app-itens-pedido',
  imports: [CardItemPedidoComponent],
  templateUrl: './itens-pedido.component.html',
  styleUrl: './itens-pedido.component.css'
})
export class ItensPedidoComponent {
  @Input() items_pedido: ItemPedido[] = [];

  get totalGeral(): number {
    return this.items_pedido.reduce((acc, item) => acc + parseFloat(item.total), 0);
  }

  // Formata o valor para o formato de moeda BRL
  formatCurrency(value: number): string {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

}
