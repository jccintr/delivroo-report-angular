import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-item-pedido',
  imports: [],
  templateUrl: './card-item-pedido.component.html',
  styleUrl: './card-item-pedido.component.css'
})
export class CardItemPedidoComponent {

  @Input() item: any|null = null;

}
