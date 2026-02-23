import { Component, inject } from '@angular/core';
import { ProductosService } from '../../services/CRUDProductos/productos-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-detalle',
  imports: [CommonModule, RouterModule],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class Detalle {
  private servicio = inject(ProductosService);
  private route = inject(ActivatedRoute);

  producto = toSignal(
    this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) => {
        if (Number.isNaN(id)) {
          return of(null);
        }
        return this.servicio.ObtenerProductoPorId(id).pipe(
          catchError((e) => {
            console.log(e);
            return of(null);
          })
        );
      })
    ),
    { initialValue: null }
  );
}
