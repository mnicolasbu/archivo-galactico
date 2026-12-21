import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CharacterCardComponent } from './character-card.component';
import { MOCK_CHARACTER } from '../../testing/mock-character';

describe('CharacterCardComponent', () => {
  let fixture: ComponentFixture<CharacterCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacterCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CharacterCardComponent);
    fixture.componentRef.setInput('character', MOCK_CHARACTER);
    fixture.detectChanges();
  });

  it('muestra el nombre del personaje en el DOM', () => {
    const title = fixture.nativeElement.querySelector('h3') as HTMLElement;
    expect(title.textContent).toContain('Luke Skywalker');
  });

  it('al hacer clic emite el ID del personaje', () => {
    let emitted = '';
    fixture.componentInstance.selected.subscribe((id: string) => (emitted = id));

    (fixture.nativeElement.querySelector('mat-card') as HTMLElement).click();

    expect(emitted).toBe('1');
  });
});