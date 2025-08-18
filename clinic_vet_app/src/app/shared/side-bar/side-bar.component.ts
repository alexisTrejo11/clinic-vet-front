import { Component, input } from '@angular/core';
import { UserRole } from '../../users/dashboard/user.model';

@Component({
  selector: 'app-side-bar',
  imports: [],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css'
})
export class SideBarComponent {
  userRole = input.required<UserRole>();
  activeItem: string;

  sideBarItems = [
    { name: 'Dashboard', icon: '🏠', route: '/dashboard' },
    { name: 'My Pets', icon: '🐕', route: '/pets' },
    { name: 'Appointments', icon: '📅', route: '/appointments' },
    { name: 'Medical History', icon: '📋', route: '/medicalHistory' },
    { name: 'Payments', icon: '💵', route: '/payments' }

  ];

  constructor() {
    this.activeItem = this.sideBarItems[0].name;
  }


  getSideBarItems() {
    if (this.userRole().toString() === 'Owner') {
      return this.sideBarItems.filter(item => item.name !== 'Payments');
    } else if (this.userRole().toString() === 'Veterinarian') {
      return this.sideBarItems.filter(item => item.name !== 'My Pets');
    }
    return [];
  }

  onItemClick(itemName: string) {
    this.activeItem = itemName;
  }
}
