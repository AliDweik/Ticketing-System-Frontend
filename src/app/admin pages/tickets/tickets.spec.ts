import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketsAdmin } from './tickets';

describe('TicketsAdmin', () => {
  let component: TicketsAdmin;
  let fixture: ComponentFixture<TicketsAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketsAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
