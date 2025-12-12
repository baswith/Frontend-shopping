import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { ActivatedRoute } from '@angular/router';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-view-product',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './view-product.component.html',
  styleUrl: './view-product.component.css'
})
export class ViewProductComponent {

  productInfo: any = []
  productId: string = ''

  constructor(private api: ApiService, private ar: ActivatedRoute) { }

  ngOnInit() {
    this.ar.params.subscribe((res: any) => {
      console.log(res);
      this.productId = res.id
      console.log(this.productId);
    })
    this.viewSingleProduct()

  }

  viewSingleProduct() {
    this.api.viewProductAPI(this.productId).subscribe((res: any) => {
      this.productInfo=res
      console.log(this.productInfo);
      

    })
  }





}
