import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Neonplus } from './neonplus';

describe('Neonplus', () => {
  let component: Neonplus;
  let fixture: ComponentFixture<Neonplus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Neonplus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Neonplus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
