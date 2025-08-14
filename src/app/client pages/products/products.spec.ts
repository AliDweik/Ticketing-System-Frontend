import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsClient } from './products';

describe('ProductsClient', () => {
  let component: ProductsClient;
  let fixture: ComponentFixture<ProductsClient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsClient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsClient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
