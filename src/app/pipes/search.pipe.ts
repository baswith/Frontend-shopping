import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(productInfo:any[],searchKey:string): any[] {
    let result:any=[]
    // if(!productInfo || searchKey){
    //   return productInfo
    // }
    result = productInfo.filter((item:any)=>item.title.toLowerCase().includes(searchKey.toLowerCase()))
    return result
  }

}
