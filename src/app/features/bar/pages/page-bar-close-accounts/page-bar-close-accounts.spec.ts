import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageBarCloseAccounts } from './page-bar-close-accounts';

describe('PageBarCloseAccounts', () => {
  let component: PageBarCloseAccounts;
  let fixture: ComponentFixture<PageBarCloseAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageBarCloseAccounts],
    }).compileComponents();

    fixture = TestBed.createComponent(PageBarCloseAccounts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
