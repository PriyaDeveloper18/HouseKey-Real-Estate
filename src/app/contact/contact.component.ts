import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';
@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule, RouterLink,RouterModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  constructor(private router: Router, private http: HttpClient) { }
  private formspreeUrl = 'https://formspree.io/f/mwvnnqzj';
  contact = {
    name: '',
    email: '',
    phone: '',
    message: '',
  };

  onSubmit() {
    this.http.post(this.formspreeUrl, this.contact).subscribe({
      next: (response) => {
        alert('Form Submitted Successfully! Client ko mail bhej di gayi hai.');

        // Reset form
        this.contact = {
          name: '',
          email: '',
          phone: '',
          message: '',
        };
      },
      error: (error) => {
        alert('Oops! Email bhejne mein dikkat aayi.');
        console.error(error);
      }
    });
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
