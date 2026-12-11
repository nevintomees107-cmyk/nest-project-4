import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Aboutus } from './aboutus/aboutus';
import { Products} from './products/products';
import { Singlepage } from './singlepage/singlepage';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'aboutus',component:Aboutus},
    {path:'products',component:Products},
    {path:'product/:id',component:Singlepage}
];
