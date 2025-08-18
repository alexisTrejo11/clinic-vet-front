import { Component } from '@angular/core';

@Component({
  selector: 'app-side-bar',
  imports: [],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css'
})
export class SideBarComponent {
  userRole: string = 'owner';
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

  setUserRole(role: string) {
    this.userRole = role;
  }


  getSideBarItems() {
    if (this.userRole === 'owner') {
      return this.sideBarItems.filter(item => item.name !== 'Payments');
    } else if (this.userRole === 'veterinarian') {
      return this.sideBarItems.filter(item => item.name !== 'My Pets');
    }
    return [];
  }

  onItemClick(itemName: string) {
    this.activeItem = itemName;
  }
}
