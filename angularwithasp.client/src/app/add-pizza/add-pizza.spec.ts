import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddPizza } from './add-pizza';

describe('AddPizza', () => {
  let component: AddPizza;
  let fixture: ComponentFixture<AddPizza>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddPizza],
    }).compileComponents();

    fixture = TestBed.createComponent(AddPizza);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
