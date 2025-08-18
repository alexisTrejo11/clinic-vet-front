import { Component } from '@angular/core';
import { UserHeaderComponent } from "../header/header.component";
import { FooterComponent } from "../../shared/footer/footer.component";
import { SideBarComponent } from "../../shared/side-bar/side-bar.component";

@Component({
  selector: 'app-owner',
  imports: [UserHeaderComponent, FooterComponent, SideBarComponent],
  templateUrl: './owner.component.html',
  styleUrl: './owner.component.css'
})
export class OwnerComponent {

}
