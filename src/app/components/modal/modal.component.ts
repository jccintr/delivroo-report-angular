import { Component, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { ItensPedidoComponent } from "../itens-pedido/itens-pedido.component";

@Component({
  selector: 'app-modal',
  imports: [ItensPedidoComponent],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent {

  @Input() pedido: any = null; // Dados do pedido
  @Input() isOpen: boolean = false; // Controla a visibilidade do modal
  @Output() close = new EventEmitter<void>(); // Evento para fechar o modal

  ngOnChanges(changes: SimpleChanges) {
    // Adiciona ou remove a classe no-scroll no body
    if (changes['isOpen']) {
      if (this.isOpen) {
        console.log('changes if');
        document.body.classList.add('no-scroll');
       // document.documentElement.classList.add('no-scroll');
      } else {
        console.log('changes else');
        document.body.classList.remove('no-scroll');
       // document.documentElement.classList.add('no-scroll');
      }
    }
  }

  calculaTotalPedido(): number {
    return parseFloat(this.pedido.total) + parseFloat(this.pedido.taxa_entrega);
  }

  closeModal() {
    this.close.emit();
  }

}
