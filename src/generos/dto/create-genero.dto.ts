import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGeneroDto {
  @ApiProperty({ example: 'Accion', description: 'Nombre del genero' })
  @IsString()
  nombre!: string;

  @ApiProperty({ example: 'Peliculas de accion y aventura', description: 'Descripcion del genero', required: false })
  @IsString()
  @IsOptional()
  descripcion?: string;
}