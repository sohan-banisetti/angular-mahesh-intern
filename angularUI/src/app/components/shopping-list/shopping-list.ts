import { Component, Output, EventEmitter, } from '@angular/core';

@Component({
  selector: 'app-shopping-list',
  standalone: false,
  templateUrl: './shopping-list.html',
  styleUrl: './shopping-list.scss',
})
export class ShoppingList {

  value :string[]= [];
  catchProduct(value : string[]){
    this.value = value;
  }


  @Output() msg = new EventEmitter<string>();
  meassage(val:string) {
    this.msg.emit("want to delete" + val);
  }


}
