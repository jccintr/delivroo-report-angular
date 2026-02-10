import { Component,OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { ModalComponent } from "../modal/modal.component";

@Component({
  selector: 'app-pedidos',
  imports: [ModalComponent],
  templateUrl: './pedidos.component.html',
  styleUrl: './pedidos.component.css'
})
export class PedidosComponent implements OnInit {
  pedidos: any[] = [];
  totalGeral: number = 0;
  mes:number = 0;
  ano:number = 0;
  selectedPedido: any = null; 
  isModalOpen: boolean = false; 

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getPedidos().subscribe(data => {
      this.pedidos = data.slice().reverse();
      this.calcularTotal();
      this.extrairMesAno();
    });
  }

  /*
  calcularTotal() {
    this.totalGeral = this.pedidos.reduce((soma, pedido) => soma + pedido.total, 0);
  }
*/
  calcularTotal() {
    this.totalGeral = this.pedidos
      .filter(pedido => pedido.status_pedido.id !== 8) // Ignora pedidos cancelados
      .reduce((soma, pedido) => soma + pedido.total+parseFloat(pedido.taxa_entrega), 0);
  }

  extrairMesAno() {
    if (this.pedidos.length > 0) {
      // Pega o primeiro pedido (ou ajuste para outro critério)
      const primeiroPedido = this.pedidos[0];
     

      // Parseia a data no formato "DD/MM/YYYY HH:mm"
      const [data, hora] = primeiroPedido.data.split(' ');
      const [dia, mes, ano] = data.split('/').map(Number);
      this.mes = mes; 
      this.ano = ano; 
    }
  }

  getNomeMes(mes: number): string {
    const meses = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    return meses[mes - 1] || 'Mês Inválido';
  }

  formatMoney(value:number): string {
     return value.toFixed(2).replace('.', ',');
  }

  viewDetails(id: number) {
    this.selectedPedido = this.pedidos.find(pedido => pedido.id === id) || null;
    if (this.selectedPedido) {
      this.isModalOpen = true;
    } else {
      console.error(`Pedido com id ${id} não encontrado.`);
    }
  }

  calculaTotalPedido(pedido: any): string {
    return this.formatMoney(parseFloat(pedido.total) + parseFloat(pedido.taxa_entrega));
  }


  closeModal() {
    this.isModalOpen = false;
    this.selectedPedido = null;
  }

}
