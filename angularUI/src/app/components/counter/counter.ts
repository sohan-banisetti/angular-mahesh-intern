import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: false,
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
pages : number = 1;
prev(){
  if (this.pages > 0) {
    this.pages--;
  }
}
next() {
  this.pages++;
}
}
