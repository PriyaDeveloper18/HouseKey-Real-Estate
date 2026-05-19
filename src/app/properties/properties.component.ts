import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-properties',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './properties.component.html',
  styleUrl: './properties.component.css',
})
export class PropertiesComponent {
  constructor(private router: Router) {}
  editProperty(id: number) {
    console.log('Clicked ID:', id);
    this.router.navigate(['/edit', id]);
  }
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
}
