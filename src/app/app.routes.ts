import { Routes } from '@angular/router';
import { ListadoProductos } from './Features/listado-productos/listado-productos';
import { Detalle } from './Features/detalle/detalle';

export const routes: Routes = [
	{ path: '', component: ListadoProductos },
	{ path: 'detalle/:id', component: Detalle },
];
