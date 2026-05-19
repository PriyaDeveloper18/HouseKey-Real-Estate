import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink, FormsModule, CommonModule,RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent    {
  constructor(private router:Router){}
  propertystatus = '';
  propertytype = '';
  fav() {
    alert('Add to favorite 👍');
  }
  clearbtn(form: any) {
    console.log('FORM SUBMITTED');
    console.log(this.propertystatus, this.propertytype);

    form.reset();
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
  submit(){
    this.router.navigate(['/subproperty'])
  }
 
}