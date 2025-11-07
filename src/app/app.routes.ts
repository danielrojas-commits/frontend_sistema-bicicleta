import { Routes } from '@angular/router';
import { Inicio } from './componentes/inicio/inicio';
import { Estudiante } from './componentes/estudiante/estudiante';
import { Bicicleta } from './componentes/bicicleta/bicicleta';
import { RegistrarEstudiante } from './componentes/registrar-estudiante/registrar-estudiante';
import { ListarEstudiantes } from './componentes/listar-estudiantes/listar-estudiantes';
import { ListarBicicletas } from './componentes/listar-bicicletas/listar-bicicletas';
import { ObtenerBicicleta } from './componentes/registrar-bicicleta/obtener-bicicleta';
import { ModificarPorId } from './componentes/modificar-por-id/modificar-por-id';

export const routes: Routes = [
    {
        path: '',
        component: Inicio
    },
    {
        path: 'estudiante',
        component: Estudiante
    },
    {
        path: 'registrar-estudiante',
        component: RegistrarEstudiante
    },
    {
        path: 'listar-estudiantes',
        component: ListarEstudiantes
    },
    {
        path: 'registrar',
        component: ObtenerBicicleta
    },
    {
        path: 'listar',
        component: ListarBicicletas
    },
  
    {
        path: 'bicicleta',
        component: Bicicleta
    },
    {
        path: 'modificar-por-id',
        component: ModificarPorId
    }
];
