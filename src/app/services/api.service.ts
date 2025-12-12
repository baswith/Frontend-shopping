import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  ServerURL="https://backend-server-wp9l.onrender.com"

  constructor(private http:HttpClient) { }

  loginAPI(body:any){
    return this.http.post(`${this.ServerURL}/login`,body)
  }

  registerAPI(body:any){
    return this.http.post(`${this.ServerURL}/register`,body)
  }

  viewAllProductsAPI(){
    return this.http.get('https://dummyjson.com/products')
  }

  viewProductAPI(id:string){
    return this.http.get(`https://dummyjson.com/products/${id}`)
  }
}
