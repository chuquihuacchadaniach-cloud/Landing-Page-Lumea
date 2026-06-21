import { Component } from '@angular/core';
import { HeroSection } from '../hero-section/hero-section';
import { AboutUs } from '../about-us/about-us';
import { Characteristics } from '../characteristics/characteristics';
import { LimitedEdition } from '../limited-edition/limited-edition';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, HeroSection, AboutUs, Characteristics, LimitedEdition],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
