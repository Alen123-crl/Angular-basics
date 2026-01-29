import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  baseUrl:string="https://dummyjson.com/users"
  constructor(private http:HttpClient){}
  getProductsAPI(){
    return this.http.get(this.baseUrl)
  }
}
