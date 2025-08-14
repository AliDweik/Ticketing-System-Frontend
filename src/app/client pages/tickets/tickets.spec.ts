import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketsClient } from './tickets';

describe('TicketsClient', () => {
  let component: TicketsClient;
  let fixture: ComponentFixture<TicketsClient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsClient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketsClient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
