import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { HeroSection } from './pages/hero-section/hero-section';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'hero-section',
        component: HeroSection
    }
]
