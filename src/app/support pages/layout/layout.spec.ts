import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutSupport } from './layout';

describe('LayoutSupport', () => {
  let component: LayoutSupport;
  let fixture: ComponentFixture<LayoutSupport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutSupport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutSupport);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
