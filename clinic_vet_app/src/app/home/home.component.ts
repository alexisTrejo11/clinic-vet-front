import { Component } from '@angular/core';
import { HeaderComponent } from "../shared/header/header.component";
import { FooterComponent } from "../shared/footer/footer.component";
import { HeroComponent } from './hero/hero.component';
import { ServicesComponent } from "./services/services.component";
import { LocalizationComponent } from "./localization/localization.component";


@Component({
  selector: 'app-home',
  imports: [HeaderComponent, FooterComponent, HeroComponent, ServicesComponent, LocalizationComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
