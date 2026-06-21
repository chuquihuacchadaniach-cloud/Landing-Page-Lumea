import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LimitedEdition } from './limited-edition';

describe('LimitedEdition', () => {
  let component: LimitedEdition;
  let fixture: ComponentFixture<LimitedEdition>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LimitedEdition]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LimitedEdition);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
