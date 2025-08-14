import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketsSupports } from './tickets';

describe('TicketsSupports', () => {
  let component: TicketsSupports;
  let fixture: ComponentFixture<TicketsSupports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsSupports]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketsSupports);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
