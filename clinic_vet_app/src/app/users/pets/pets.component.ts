import { Component, input } from '@angular/core';
import { UserHeaderComponent } from "../header/header.component";
import { Pet } from './pet.model';

@Component({
  selector: 'app-pets',
  imports: [UserHeaderComponent],
  templateUrl: './pets.component.html',
  styleUrl: './pets.component.css'
})
export class PetsComponent {
  isModalOpen = false;

  userPets: Pet[] = [
    {
      id: 1,
      name: 'Buddy',
      species: 'Dog',
      breed: 'Golden Retriever',
      age: 3,
      weight: 30,
      ownerId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      imageUrl: 'https://example.com/buddy.jpg'
    },
    {
      id: 2,
      name: 'Mittens',
      species: 'Cat',
      breed: 'Siamese',
      age: 2,
      weight: 8,
      ownerId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      imageUrl: 'https://example.com/mittens.jpg'
    }
  ];



  toggleModal() {
    this.isModalOpen = !this.isModalOpen;
  }
}
