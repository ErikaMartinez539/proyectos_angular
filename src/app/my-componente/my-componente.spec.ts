import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyComponente } from './my-componente';

describe('MyComponente', () => {
  let component: MyComponente;
  let fixture: ComponentFixture<MyComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(MyComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
