import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StackTrace } from './stack-trace/stack-trace';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StackTrace],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('stack-trace-visualizer');
}
