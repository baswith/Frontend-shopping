import { Component } from '@angular/core';
import { Route, Router, RouterLink } from "@angular/router";
import { ApiService } from '../services/api.service';
import { FormsModule } from "@angular/forms";
import { SearchPipe } from '../pipes/search.pipe';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, SearchPipe, HeaderComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  productInfo:any=[]

  searchKey:string=""

  constructor(private api: ApiService , private router:Router) { }

  ngOnInit() {
    this.api.viewAllProductsAPI().subscribe((res: any) => {
      this.productInfo=res.products
      console.log(this.productInfo);

    })
  }

  viewProduct(id:string){
     this.router.navigateByUrl(`/view-products/${id}`)
    

  }
  
  

}
