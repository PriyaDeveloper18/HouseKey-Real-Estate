import { Component } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-submitproperty',
  imports: [RouterLink,RouterModule],
  templateUrl: './submitproperty.component.html',
  styleUrl: './submitproperty.component.css'
})
export class SubmitpropertyComponent {
  constructor(private router: Router) { }
  submit() {
    this.router.navigate(['/subproperty'])
  }
}
