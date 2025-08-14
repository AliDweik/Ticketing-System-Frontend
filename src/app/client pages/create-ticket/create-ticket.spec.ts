import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTicketClient } from './create-ticket';

describe('CreateTicketClient', () => {
  let component: CreateTicketClient;
  let fixture: ComponentFixture<CreateTicketClient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTicketClient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateTicketClient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
