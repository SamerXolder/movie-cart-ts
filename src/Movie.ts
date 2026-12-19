import { Product } from './Product';

export class Movie implements Product {
  id: number;
  name: string;
  originalName: string;
  year: number;
  country: string;
  slogan: string;
  genre: string[];
  time: number;
  price: number;
  img?: string;

  constructor(
    id: number,
    name: string,
    originalName: string,
    year: number,
    country: string,
    slogan: string,
    genre: string[],
    time: number,
    price: number,
    img?: string
  ) {
    this.id = id;
    this.name = name;
    this.originalName = originalName;
    this.year = year;
    this.country = country;
    this.slogan = slogan;
    this.genre = genre;
    this.time = time;
    this.price = price;
    this.img = img;
  }
}