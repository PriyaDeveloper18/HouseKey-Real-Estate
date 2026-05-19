import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PropertyService {
  properties = [
    {
      id: 1,
      title: 'Modern and quirky flat',
      published: '12 August, 2012',
      price: 50000,
      image:
        'https://housekey.themeseason.com/images/props/flat-1/1-medium.jpg',
    },
    {
      id: 2,
      title: 'Centrally located office',
      published: '12 September, 2013',
      price: 67000,
    },
    {
      id: 3,
      title: 'Comfortable family house',
      published: '12 May, 2011',
      price: 67000,
    },
    {
      id: 4,
      title: 'Spacious and warm flat',
      published: '12 October, 2016',
      price: 67000,
    },
    {
      id: 5,
      title: 'House with a pool',
      published: '20 November, 2017',
      price: 67000,
    },
  ];

  getPropertyById(id: number) {
    return this.properties.find((p) => p.id == id);
  }
}
