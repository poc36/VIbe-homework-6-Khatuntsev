import { Injectable } from '@nestjs/common';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import type { Movie } from './movie.js';

@Injectable()
export class MoviesService {
  private readonly movies: Movie[] = [];
  private nextId = 1;

  findAll(): Movie[] {
    return this.movies;
  }

  create(dto: CreateMovieDto): Movie {
    const movie: Movie = { id: this.nextId, title: dto.title.trim() };
    this.nextId += 1;
    this.movies.push(movie);
    return movie;
  }
}
