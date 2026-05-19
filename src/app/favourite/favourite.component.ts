import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-favourite',
  imports: [FormsModule, RouterLink,FormsModule,CommonModule],
  templateUrl: './favourite.component.html',
  styleUrl: './favourite.component.css',
})
export class FavouriteComponent   {
  isVisible: boolean = true;
  userData = {
    email: '',
    profession: '',
  };

 

  handleEnterSite() {
    if (this.userData.email && this.userData.profession) {
      console.log('User Data:', this.userData);

      // Save to localStorage
      localStorage.setItem('hasVisited', 'true');
      localStorage.setItem('userEmail', this.userData.email);

      // Hide Modal
      this.isVisible = false;
    }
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
  showForm = false; // By default popup dikhega

  ngOnInit() {
    // Check karo ki kya user ne details pehle di hain?
    const userStored = localStorage.getItem('site_user_info');
    if (userStored) {
      this.showForm = true; // Agar info hai, toh popup mat dikhao
    }
    const hasVisited = localStorage.getItem('hasVisited');
    if (hasVisited === 'true') {
      this.isVisible = false;
    }
  }

  submitDetails(formData: any) {
    // LocalStorage mein save karo
    localStorage.setItem('site_user_info', JSON.stringify(formData));

    // Popup ko band kar do
    this.showForm = true;

    console.log('User Registered:', formData);
  }
}
