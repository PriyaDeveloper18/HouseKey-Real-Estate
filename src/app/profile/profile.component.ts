import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  NgForm,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  details = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required]),
    currentPassword: new FormControl('', Validators.required),
    newPassword: new FormControl('', Validators.required),
    confirmPassword: new FormControl('', Validators.required),
  });
  passwordForm = new FormGroup({
    currentPassword: new FormControl('', Validators.required),
    newPassword: new FormControl('', Validators.required),
    confirmPassword: new FormControl('', Validators.required),
  });
  name = '';
  email = '';
  phone = '';
  userPasswords = {
    current: '789654',
    new: '2222222',
    confirm: '2222222',
  };

  btnclear(form: NgForm) {
    if (form.valid) {
      console.log('Form Data:', form.value);

      form.resetForm();

      alert('Form Submitted and Cleared!');
    }
  }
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
}
