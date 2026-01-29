import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';
import { CommonModule } from '@angular/common';
CommonModule
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {


  users:any=[]
constructor(private api:Apiservice){}

ngOnInit():void{
  this.getProducts()
}

getProducts(){
  this.api.getProductsAPI().subscribe({
    next:(res:any)=>{
      console.log(res);
      this.users=res.users
    },
    error:(err:any)=>{
      console.log("error in fetching "+err);
      
    }
  })
}




}
