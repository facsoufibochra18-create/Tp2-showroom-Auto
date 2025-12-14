import { Component, OnInit } from '@angular/core'; // <-- Ajoutez OnInit ici
import { RouterOutlet } from '@angular/router';
import { HeadBar } from './components/head-bar/head-bar';
import { SearchBar } from "./components/search-bar/search-bar";
import { Auto } from './interfaces/auto';
import { CommonModule } from '@angular/common';
import { Car } from './services/car'; // <-- Changez ceci si votre fichier s'appelle car.ts

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeadBar, SearchBar, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit { // <-- Maintenant OnInit est reconnu
  //initialiser un obj sans etre obligé d'initialiser les proprietés une à une 
  selectedAuto: Auto | null = null; 
  autoList: Auto[] = [];
  
  constructor(private car: Car) {}
  
  ngOnInit() {
    // Récupérez les voitures du service
    this.autoList = this.car.getAllCars();
  }

  selectAuto(auto: Auto) {
    this.selectedAuto = auto;
  }

  closeDetails() {
    this.selectedAuto = null;
  }
}