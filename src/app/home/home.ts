import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { Navbar } from '../navbar/navbar';
import { Accordion } from '../accordion/accordion';

@Component({
  imports: [Carousel, Navbar, Accordion],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
