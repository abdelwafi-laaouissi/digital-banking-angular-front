import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OneAccount } from './one-account';

describe('OneAccount', () => {
  let component: OneAccount;
  let fixture: ComponentFixture<OneAccount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneAccount]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OneAccount);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
