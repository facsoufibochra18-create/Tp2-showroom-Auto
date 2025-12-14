import { Component } from '@angular/core';

@Component({
  selector: 'app-head-bar',
  templateUrl: './head-bar.html',
  styleUrls: ['./head-bar.css']
})
export class HeadBar {
  scrollToCars() {
    const element = document.getElementById('cars-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}