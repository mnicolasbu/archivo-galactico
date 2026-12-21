import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CharacterService } from './character.service';
import { Character } from '../models/character.model';

const URL = 'https://www.swapi.tech/api/people?page=1&limit=100&expanded=true';

describe('CharacterService', () => {
  let service: CharacterService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CharacterService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('hace GET a la URL de la API y transforma los datos', () => {
    let result: Character[] = [];
    service.getCharacters().subscribe((list) => (result = list));

    const req = http.expectOne(URL);
    expect(req.request.method).toBe('GET');
    req.flush({
      results: [
        {
          uid: '1',
          properties: {
            name: 'Luke Skywalker',
            gender: 'male',
            height: '172',
            mass: '77',
            hair_color: 'blond',
            skin_color: 'fair',
            eye_color: 'blue',
            birth_year: '19BBY',
            homeworld: 'https://www.swapi.tech/api/planets/1',
            films: ['a', 'b'],
            starships: ['a'],
            vehicles: [],
          },
        },
      ],
    });

    expect(result.length).toBe(1);
    expect(result[0].id).toBe('1');
    expect(result[0].name).toBe('Luke Skywalker');
    expect(result[0].gender).toBe('Masculino');
    expect(result[0].height).toBe('172 cm');
    expect(result[0].birthYear).toBe('19 antes de Yavin');
    expect(result[0].films).toBe(2);
    expect(result[0].vehicles).toBe(0);
  });

  it('propaga el error 500 y lo distingue de una lista vacía', () => {
    let next: Character[] | undefined;
    let status: number | undefined;
    service.getCharacters().subscribe({
      next: (list) => (next = list),
      error: (e) => (status = e.status),
    });
    http.expectOne(URL).flush('fallo', { status: 500, statusText: 'Server Error' });

    expect(status).toBe(500);
    expect(next).toBeUndefined();

    let empty: Character[] | undefined;
    let emptyError = false;
    service.getCharacters().subscribe({
      next: (list) => (empty = list),
      error: () => (emptyError = true),
    });
    http.expectOne(URL).flush({ results: [] });

    expect(empty).toEqual([]);
    expect(emptyError).toBeFalse();
  });
});