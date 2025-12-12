import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ProductsComponent } from './products/products.component';
import { ViewProductComponent } from './view-product/view-product.component';
import { RegisterComponent } from './register/register.component';
import { HomePageComponent } from './home-page/home-page.component';

export const routes: Routes = [
    { path: "", component: HomePageComponent, title: "Shopping Website" },
    { path: "login", component: LoginComponent, title: "Login" },
    { path: "all-products", component: ProductsComponent, title: "All Products" },
    { path: "view-products/:id", component: ViewProductComponent, title: "Produtcs" },
    { path: 'register', component: RegisterComponent, title: "Register" },

    { path: "**", component: HomePageComponent }
];
