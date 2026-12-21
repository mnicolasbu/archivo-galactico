import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { CharacterService } from './services/character.service';
import { CharactersComponent } from './pages/characters/characters.component';
import { CharacterDetailComponent } from './pages/character-detail/character-detail.component';
import { MOCK_CHARACTER } from './testing/mock-character';

describe('Navegación', () => {
  beforeEach(() => {
    const serviceMock = {
      getCharacters: () => of([MOCK_CHARACTER]),
      getCharacterById: () => of(MOCK_CHARACTER),
      getPlanetName: () => of('Tatooine'),
    };

    TestBed.configureTestingModule({
      providers: [
        provideNoopAnimations(),
        provideRouter([
          { path: '', component: CharactersComponent },
          { path: 'personajes/:id', component: CharacterDetailComponent },
        ]),
        { provide: CharacterService, useValue: serviceMock },
      ],
    });
  });

  it('al seleccionar un personaje del catálogo navega a /personajes/1', async () => {
    const harness = await RouterTestingHarness.create('/');
    harness.detectChanges();

    (harness.fixture.nativeElement.querySelector('app-character-card mat-card') as HTMLElement).click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/personajes/1');
  });

  it('el botón "Volver al catálogo" de la ficha navega a /', async () => {
    const harness = await RouterTestingHarness.create('/personajes/1');
    harness.detectChanges();

    (harness.fixture.nativeElement.querySelector('a.back') as HTMLElement).click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/');
  });
});