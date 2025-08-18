import { Component } from '@angular/core';
import { UserHeaderComponent } from "../header/header.component";
import { FooterComponent } from "../../shared/footer/footer.component";
import { SideBarComponent } from "../../shared/side-bar/side-bar.component";
import { User, UserRole } from './user.model';
import { PetsComponent } from "../pets/pets.component";
import { AppointmentsComponent } from "../appointments/appointments.component";

@Component({
  selector: 'app-dashboard',
  imports: [UserHeaderComponent, FooterComponent, SideBarComponent, PetsComponent, AppointmentsComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  currentUser: User = {
    id: 1,
    firstName: 'Alice',
    lastName: 'Doe',
    email: 'email@test.com',
    phone: '+1234567890',
    role: UserRole.OWNER
  };


  userHomeData = [
    { label: "Total Pets", value: 3 },
    { label: "Total Visits This Year", value: 10 },
    { label: "Upcoming Appointments", value: 2 },
    { label: "Pending Payments", value: 1 },
    { label: "Current Pet Treatments", value: 1 },
  ];

  upcomingAppointments = [
    {
      "id": 1,
      "date": "2023-10-01:10:00",
      "details": "Bella - Routine Checkup with Dr. Martinez",
      "status": "confirmed",
    },
    {
      "id": 2,
      "date": "2023-10-05:14:30",
      "details": "Max - Vaccination Appointment with Dr. Smith",
      "status": "pending",
    },
    {
      "id": 3,
      "date": "2023-10-10:09:00",
      "details": "Charlie - Dental Cleaning with Dr. Johnson",
      "status": "completed",
    }
  ];
}
