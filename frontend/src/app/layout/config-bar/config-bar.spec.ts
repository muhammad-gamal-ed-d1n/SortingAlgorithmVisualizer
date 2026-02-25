import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigBar } from './config-bar';

describe('ConfigBar', () => {
  let component: ConfigBar;
  let fixture: ComponentFixture<ConfigBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
