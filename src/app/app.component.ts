import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PedidosComponent } from "./components/pedidos/pedidos.component";
import { HeaderComponent } from "./components/header/header.component";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PedidosComponent, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent  {
  title = 'Delivroo';
 

  

 
}
