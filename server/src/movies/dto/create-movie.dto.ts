import { IsString, Matches } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @Matches(/\S/, { message: 'title must not be empty' })
  title!: string;
}
