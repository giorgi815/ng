import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { products } from '../model/model';

@Component({
  selector: 'app-menu',
  imports: [FormsModule, CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {

  
  prodictObject : products = new products

  productArr : products[] = []


  save(){
    this.productArr.push(this.prodictObject)
    console.log(this.productArr)
    this.prodictObject = new products
  }

}
