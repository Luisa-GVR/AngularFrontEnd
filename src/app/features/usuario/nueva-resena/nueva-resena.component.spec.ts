import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevaResenaComponent } from './nueva-resena.component';

describe('NuevaResenaComponent', () => {
  let component: NuevaResenaComponent;
  let fixture: ComponentFixture<NuevaResenaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevaResenaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuevaResenaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
