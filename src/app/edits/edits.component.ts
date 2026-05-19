import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';

import { ActivatedRoute } from '@angular/router';
import { PropertyService } from '../property.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edits',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './edits.component.html',
  styleUrl: './edits.component.css',
})
export class EditsComponent {
  propertyForm!: FormGroup;
  propertyId!: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private propertyService: PropertyService,
    private router: Router
  ) {}

  ngOnInit() {
    this.propertyForm = this.fb.group({
      title: [''],
      published: [''],
      price: [''],
    });

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.propertyId = Number(idParam);

      const property = this.propertyService.getPropertyById(this.propertyId);

      if (property) {
        this.propertyForm.patchValue(property);
      }
    }
  }
  next() {
    console.log('submitproperty');
    // this.router.navigate(['/edit']);
    this.router.navigate(['/address']);
  }
}
