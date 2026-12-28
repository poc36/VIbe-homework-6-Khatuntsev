import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { MoviesService } from './movies.service.js';

@Controller('movies')
export class MoviesController {
  constructor(private readonly movies: MoviesService) {}

  @Get()
  findAll() {
    return this.movies.findAll();
  }

  @Post()
  create(@Body() dto: CreateMovieDto) {
    return this.movies.create(dto);
  }
}
