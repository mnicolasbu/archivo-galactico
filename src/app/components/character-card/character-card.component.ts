import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-card',
  imports: [MatCardModule],
  templateUrl: './character-card.component.html',
  styleUrl: './character-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterCardComponent {
  character = input.required<Character>();
  selected = output<string>();

  select() {
    this.selected.emit(this.character().id);
  }
}