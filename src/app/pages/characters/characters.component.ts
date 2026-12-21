import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { animate, style, transition, trigger } from '@angular/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CharacterService } from '../../services/character.service';
import { Character } from '../../models/character.model';
import { CharacterCardComponent } from '../../components/character-card/character-card.component';
import { CharacterTableComponent } from '../../components/character-table/character-table.component';

@Component({
  selector: 'app-characters',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    CharacterCardComponent,
    CharacterTableComponent,
  ],
  templateUrl: './characters.component.html',
  styleUrl: './characters.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(12px)' }),
        animate('350ms ease-out', style({ opacity: 1, transform: 'none' })),
      ]),
    ]),
  ],
})
export class CharactersComponent {
  private service = inject(CharacterService);
  private router = inject(Router);

  characters = signal<Character[]>([]);
  search = signal('');
  loading = signal(true);
  error = signal('');
  view = signal<'cards' | 'table'>('cards');

  filtered = computed(() => {
    const q = this.search().toLowerCase().trim();
    return this.characters().filter((c) => c.name.toLowerCase().includes(q));
  });

  constructor() {
    this.service.getCharacters().subscribe({
      next: (list) => {
        this.characters.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los personajes. Revisa tu conexión.');
        this.loading.set(false);
      },
    });
  }

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  toggleView() {
    this.view.update((v) => (v === 'cards' ? 'table' : 'cards'));
  }

  openDetail(id: string) {
    this.router.navigate(['/personajes', id]);
  }
}