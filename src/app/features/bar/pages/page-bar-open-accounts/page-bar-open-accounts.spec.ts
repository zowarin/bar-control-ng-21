import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageBarOpenAccounts } from './page-bar-open-accounts';

describe('PageBarOpenAccounts', () => {
  let component: PageBarOpenAccounts;
  let fixture: ComponentFixture<PageBarOpenAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageBarOpenAccounts],
    }).compileComponents();

    fixture = TestBed.createComponent(PageBarOpenAccounts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
