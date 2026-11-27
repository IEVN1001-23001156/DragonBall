import { Component } from '@angular/core';
import { Personajes } from './personajes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Personajes],
  templateUrl: './app.html'
})
export class App {}