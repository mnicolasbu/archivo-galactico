import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-table',
  imports: [MatTableModule],
  templateUrl: './character-table.component.html',
  styleUrl: './character-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterTableComponent {
  characters = input.required<Character[]>();
  selected = output<string>();

  columns = ['id', 'name', 'birthYear', 'films', 'starships'];
}