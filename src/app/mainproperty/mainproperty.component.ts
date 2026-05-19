import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-mainproperty',
  imports: [RouterLink, FormsModule, CommonModule,RouterModule],
  templateUrl: './mainproperty.component.html',
  styleUrl: './mainproperty.component.css'
})
export class MainpropertyComponent {
  private formspreeUrl = 'https://formspree.io/f/xvzbbwpq';
  constructor(private router: Router, private http: HttpClient) { }
  Property = {
    property: "",
    location: "",
    email: "",
    price: "",
    air:"",
    Barbeque:"",
    Dryer:"",
    Microwave:"",

  }
  submitted() {
    this.http.post(this.formspreeUrl, this.Property).subscribe({
      next: (response) => {
        alert('Form Submitted Successfully! Client ko mail bhej di gayi hai.');
        //  Reset form
        this.Property = {
          property: "",
          location: "",
          email: "",
          price: "",
          air:"",
          Barbeque:"",
          Dryer:"",
          Microwave:""
        };
      },
      error: (error) => {
        alert('Oops! Email bhejne mein dikkat aayi.');
        console.error(error);
      }
    });
  }
  submit() {
    this.router.navigate(['/subproperty'])
  }
  fav() {
    alert('Add to favorite 👍');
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
//  private formspreeUrl = 'https://formspree.io/f/mwvnnqzj';



