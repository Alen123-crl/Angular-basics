import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landingpage',
  imports: [],
  templateUrl: './landingpage.html',
  styleUrl: './landingpage.css',
})
export class Landingpage {

todo:any=[
  {
      "id": 1,
      "todo": "Do something nice for someone you care about",
      "completed": false,
      "userId": 152
    },
    {
      "id": 2,
      "todo": "Memorize a poem",
      "completed": true,
      "userId": 13
    },
    {
      "id": 3,
      "todo": "Watch a classic movie",
      "completed": true,
      "userId": 68
    },
    {
      "id": 4,
      "todo": "Watch a documentary",
      "completed": false,
      "userId": 84
    },
    {
      "id": 5,
      "todo": "Invest in cryptocurrency",
      "completed": false,
      "userId": 163
    }
]



isStatus:boolean=true

//dependancy injection -constructor(access specifier var:classname
constructor(private route:Router){}



//string interpolation
 dataBinding:string="angular basics"
 version:number=20

 //property binding(ts->html)
 imgUrl:string="https://upload.wikimedia.org/wikipedia/commons/6/67/Angular_gradient_logo.png"
//event binding


btnclick(){

this.route.navigateByUrl('/login')
}
getDetails(event:any){
  console.log(event.target.value);
  
}
getName(name:any){
  console.log(name.value);
}

}


