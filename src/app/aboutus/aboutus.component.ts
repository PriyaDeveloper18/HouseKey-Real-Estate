import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-aboutus',
  imports: [RouterLink, CommonModule, FormsModule,RouterModule],
  templateUrl: './aboutus.component.html',
  styleUrl: './aboutus.component.css',
})
export class AboutusComponent {
  constructor(private router: Router) { }
  contact = {
    name: '',
    email: '',
    phone: '',
    message: '',
  };

  onSubmit() {
    console.log(this.contact);

    alert('Form Submitted Successfully!');

    // reset
    this.contact = {
      name: '',
      email: '',
      phone: '',
      message: '',

    };
  }
  newsletterEmail = '';

  feedback = {
    email: '',
    message: '',
  };

  subscribe() {
    alert('Subscribed: ' + this.newsletterEmail);
    this.newsletterEmail = '';
  }

  submitFeedback() {
    console.log(this.feedback);
    alert('Feedback Submitted!');

    this.feedback = {
      email: '',
      message: '',
    };
  }
  submit() {
    this.router.navigate(['/subproperty']);
  }
}
