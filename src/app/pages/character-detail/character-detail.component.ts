import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { CharacterService } from '../../services/character.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-detail',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatExpansionModule],
  templateUrl: './character-detail.component.html',
  styleUrl: './character-detail.component.scss',
})
export class CharacterDetailComponent {
  private route = inject(ActivatedRoute);
  private service = inject(CharacterService);

  character = signal<Character | null>(null);
  planet = signal('Cargando...');
  loading = signal(true);
  error = signal('');
  showDetails = signal(false);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.service.getCharacterById(id).subscribe({
      next: (c) => {
        this.character.set(c);
        this.loading.set(false);
        this.service.getPlanetName(c.homeworldUrl).subscribe((n) =>
          this.planet.set(n === 'Desconocido' ? 'No disponible sin conexión' : n)
        );
      },
      error: () => {
        this.error.set('No se encontró este personaje o no hay conexión.');
        this.loading.set(false);
      },
    });
  }

  toggleDetails() {
    this.showDetails.update((v) => !v);
  }
}