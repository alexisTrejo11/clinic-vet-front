import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services = [
    {
      title: 'Consultas',
      description: 'Exámenes generales y diagnósticos precisos',
      icon: 'assets/icons/stethoscope.svg'
    },
    {
      title: 'Vacunación',
      description: 'Programas completos de vacunación',
      icon: 'assets/icons/syringe.svg'
    },
    {
      title: 'Cirugía',
      description: 'Procedimientos quirúrgicos avanzados',
      icon: 'assets/icons/scalpel.svg'
    },
    {
      title: 'Urgencias',
      description: 'Atención inmediata 24/7',
      icon: 'assets/icons/emergency.svg'
    },
    {
    title: 'Estetica',
    description: 'Servicio de estetica completo sin necesida de cita',
    icon: 'assets/icons/estetica.svg'
    }
  ];



}
