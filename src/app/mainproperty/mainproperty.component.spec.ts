import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainpropertyComponent } from './mainproperty.component';

describe('MainpropertyComponent', () => {
  let component: MainpropertyComponent;
  let fixture: ComponentFixture<MainpropertyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainpropertyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainpropertyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
