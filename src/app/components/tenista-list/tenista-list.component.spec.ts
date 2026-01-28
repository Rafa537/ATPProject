import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TenistaListComponent } from './tenista-list.component';

describe('TenistaListComponent', () => {
  let component: TenistaListComponent;
  let fixture: ComponentFixture<TenistaListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TenistaListComponent]
    });
    fixture = TestBed.createComponent(TenistaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
