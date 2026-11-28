import { IsString, IsInt, IsIn, IsOptional, IsArray, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePeliculaDto {
  @ApiProperty({ example: 'Matrix', description: 'Titulo de la pelicula' })
  @IsString()
  titulo!: string;

  @ApiProperty({ example: 'Un hacker descubre la verdad', description: 'Sinopsis' })
  @IsString()
  sinopsis!: string;

  @ApiProperty({ example: 136, description: 'Duracion en minutos' })
  @IsInt()
  @Min(1)
  duracionMin!: number;

  @ApiProperty({ example: '+13', enum: ['ATP', '+13', '+18'], description: 'Clasificacion' })
  @IsString()
  @IsIn(['ATP', '+13', '+18'])
  clasificacion!: string;

  @ApiProperty({ example: [1, 2], description: 'Arreglo de IDs de generos', required: false, type: [Number] })
  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  idGeneros?: number[];
}