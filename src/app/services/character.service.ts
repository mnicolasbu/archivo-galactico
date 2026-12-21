import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { Character } from '../models/character.model';

const API = 'https://www.swapi.tech/api/people?page=1&limit=100&expanded=true';

const DICT: Record<string, string> = {
  male: 'masculino',
  female: 'femenino',
  hermaphrodite: 'hermafrodita',
  blond: 'rubio',
  blonde: 'rubio',
  brown: 'marrón',
  black: 'negro',
  white: 'blanco',
  grey: 'gris',
  gray: 'gris',
  auburn: 'caoba',
  red: 'rojo',
  blue: 'azul',
  green: 'verde',
  yellow: 'amarillo',
  orange: 'naranja',
  pink: 'rosa',
  gold: 'dorado',
  hazel: 'avellana',
  fair: 'claro',
  light: 'claro',
  dark: 'oscuro',
  pale: 'pálido',
  tan: 'bronceado',
  metal: 'metálico',
  mottled: 'moteado',
  silver: 'plateado',
  unknown: 'desconocido',
};

@Injectable({ providedIn: 'root' })
export class CharacterService {
  constructor(private http: HttpClient) {}

  getCharacters(): Observable<Character[]> {
    return this.http.get<any>(API).pipe(
      map((resp) => (resp.results as any[]).map((r) => this.toCharacter(r)))
    );
  }

  getCharacterById(id: string): Observable<Character> {
    return this.getCharacters().pipe(
      map((list) => {
        const found = list.find((c) => c.id === id);
        if (!found) {
          throw new Error('Personaje no encontrado');
        }
        return found;
      })
    );
  }

  getPlanetName(url: string): Observable<string> {
    return this.http.get<any>(url).pipe(
      map((resp) => resp.result.properties.name as string),
      catchError(() => of('Desconocido'))
    );
  }

  private word(v: string): string {
    const k = (v ?? '').trim().toLowerCase();
    if (!k || k === 'unknown') return 'desconocido';
    if (k === 'n/a') return 'no aplica';
    if (k === 'none') return 'ninguno';
    return DICT[k] ?? k;
  }

  private text(v: string): string {
    const t = (v ?? '').split(',').map((s) => this.word(s)).join(', ');
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  private measure(v: string, unit: string): string {
    const t = (v ?? '').trim();
    return /^[\d.,]+$/.test(t) ? `${t} ${unit}` : 'Desconocido';
  }

  private year(v: string): string {
    const m = /^([\d.]+)(BBY|ABY)$/i.exec((v ?? '').trim());
    if (!m) return 'Desconocido';
    return `${m[1]} ${m[2].toUpperCase() === 'BBY' ? 'antes' : 'después'} de Yavin`;
  }

  private toCharacter(r: any): Character {
    const p = r.properties;
    return {
      id: r.uid,
      name: p.name,
      gender: this.text(p.gender),
      height: this.measure(p.height, 'cm'),
      mass: this.measure(p.mass, 'kg'),
      hairColor: this.text(p.hair_color),
      skinColor: this.text(p.skin_color),
      eyeColor: this.text(p.eye_color),
      birthYear: this.year(p.birth_year),
      homeworldUrl: p.homeworld,
      films: p.films?.length ?? 0,
      starships: p.starships?.length ?? 0,
      vehicles: p.vehicles?.length ?? 0,
    };
  }
}