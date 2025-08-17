import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services: ServicesModel[] = [
    {
      id: 1,
      icon: '🐾',
      title: 'Veterinary Consultation',
      description: 'Expert veterinary consultations for your pets.'
    },
    {
      id: 2,
      icon: '💉',
      title: 'Vaccination',
      description: 'Comprehensive vaccination services to keep your pets healthy.'
    },
    {
      id: 3,
      icon: '🏥',
      title: 'Surgery',
      description: 'Safe and professional surgical procedures for your pets.'
    },
    {
      id: 4,
      icon: '🩺',
      title: 'Dental Care',
      description: 'Complete dental care services for your pets\' oral health.'
    },
    {
      id: 5,
      icon: '🐶',
      title: 'Grooming',
      description: 'Professional grooming services to keep your pets looking their best.'
    },
    {
      id: 6,
      icon: '🐱',
      title: 'Pet Boarding',
      description: 'Safe and comfortable boarding services for your pets.'
    },
    {
      id: 7,
      icon: '🧪',
      title: 'Laboratory Tests',
      description: 'Accurate laboratory tests for diagnosing pet health issues.'
    }
  ];

  get clinicServices(): ServicesModel[] {
    return this.services;
  }
}


interface ServicesModel {
  id: number;
  icon: string;
  title: string;
  description: string;
}