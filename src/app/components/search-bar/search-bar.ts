import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { Auto } from '../../interfaces/auto';
import { CurrencyPipe, NgIf, NgFor, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-search-bar',
  imports: [CurrencyPipe, NgIf, NgFor, SlicePipe, FormsModule], 
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBar implements OnInit {
  @Input() autos: Auto[] = [];
  @Output() onSelectAuto = new EventEmitter<Auto>();
  
  selectedAutos: Auto[] = [];
  searchTerm: string = '';
  activeFilters: string[] = [];
  uniqueBrands: string[] = [];
  
  ngOnInit() {
    this.selectedAutos = [...this.autos];
    this.uniqueBrands = [...new Set(this.autos.map(auto => auto.brand))].sort();
  }
  
  search() {
    if (this.searchTerm.trim() === '') {
      this.selectedAutos = [...this.autos];
      return;
    }
    
    this.selectedAutos = this.autos.filter(auto =>
      auto.brand.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      auto.model.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
  
  filterByPrice(range: string) {
    this.updateFilter('price', range);
    this.applyFilters();
  }
  
  filterByPower(range: string) {
    this.updateFilter('power', range);
    this.applyFilters();
  }
  
  filterByBrand(brand: string) {
    this.updateFilter('brand', brand);
    this.applyFilters();
  }
  
  private updateFilter(type: string, value: string) {
    if (value === 'all') {
      this.activeFilters = this.activeFilters.filter(f => !f.startsWith(type));
    } else {
      const existing = this.activeFilters.findIndex(f => f.startsWith(type));
      if (existing > -1) {
        this.activeFilters[existing] = `${type}:${value}`;
      } else {
        this.activeFilters.push(`${type}:${value}`);
      }
    }
  }
  
  private applyFilters() {
    let filtered = [...this.autos];

    // Appliquer la recherche textuelle d'abord
    if (this.searchTerm.trim() !== '') {
      filtered = filtered.filter(auto =>
        auto.brand.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        auto.model.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    
    this.activeFilters.forEach(filter => {
      const [type, value] = filter.split(':');
      
      switch(type) {
        case 'price':
          filtered = this.filterPrice(filtered, value);
          break;
        case 'power':
          filtered = this.filterPower(filtered, value);
          break;
        case 'brand':
          if (value !== 'all') {
            filtered = filtered.filter(auto => auto.brand === value);
          }
          break;
      }
    });
    
    this.selectedAutos = filtered;
  }
  
  private filterPrice(cars: Auto[], range: string): Auto[] {
    switch(range) {
      case 'low': return cars.filter(car => car.price < 200);
      case 'medium': return cars.filter(car => car.price >= 200 && car.price <= 350);
      case 'high': return cars.filter(car => car.price > 350);
      default: return cars;
    }
  }
  
  private filterPower(cars: Auto[], range: string): Auto[] {
    switch(range) {
      case 'low': return cars.filter(car => car.power < 10);
      case 'medium': return cars.filter(car => car.power >= 10 && car.power <= 15);
      case 'high': return cars.filter(car => car.power > 15);
      default: return cars;
    }
  }
  
  clearFilters() {
    this.activeFilters = [];
    this.searchTerm = '';
    this.selectedAutos = [...this.autos];
  }
  
  showDetails(auto: Auto) {
    this.onSelectAuto.emit(auto);
    // Scroll to details section
    setTimeout(() => {
      const element = document.getElementById('car-details');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }
  
  contactAboutCar(auto: Auto) {
    alert(`Contact us about the ${auto.brand} ${auto.model}!\nPrice: ${auto.price} TND\nCall: +216 XX XXX XXX`);
  }
}