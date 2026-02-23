import { Component, inject } from '@angular/core';
import { ProductosService } from '../../services/CRUDProductos/productos-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-listado-productos',
  imports: [CommonModule, RouterModule],
  templateUrl: './listado-productos.html',
  styleUrl: './listado-productos.css',
})
export class ListadoProductos {
  private servicio = inject(ProductosService);

  productos = toSignal(
    this.servicio.ObtenerProductos().pipe(
      catchError((e) => {
        console.log(e);
        return of([]);
      })
    ),
    { initialValue: [] }
  );
}
