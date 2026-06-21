import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { HeroSection } from './pages/hero-section/hero-section';
import { AboutUs } from './pages/about-us/about-us';
import { Characteristics } from './pages/characteristics/characteristics';
import { LimitedEdition } from './pages/limited-edition/limited-edition';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pa2-alex-varillas');
}
