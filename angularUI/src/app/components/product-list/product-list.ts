import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  products = ["laptop", "mobile", "console",];
  @Output() product = new EventEmitter<string[]>();
  // sendproduct() {
  // }
  ngOnInit(){
    // this.sendproduct();
    this.product.emit(this.products);
  }

  msg : string= "";
  catchmsg(msg : string){

    this.msg = msg;
  }
}
