import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageBarPanel } from './page-bar-panel';

describe('PageBarPanel', () => {
  let component: PageBarPanel;
  let fixture: ComponentFixture<PageBarPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageBarPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(PageBarPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
