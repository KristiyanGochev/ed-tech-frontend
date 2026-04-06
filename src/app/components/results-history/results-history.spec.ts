import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultsHistory } from './results-history';

describe('ResultsHistory', () => {
  let component: ResultsHistory;
  let fixture: ComponentFixture<ResultsHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultsHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultsHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
