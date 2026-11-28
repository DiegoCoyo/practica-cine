import { IsInt, IsNumber, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFuncioneDto {
  @ApiProperty({ example: 1, description: 'ID de la sala' })
  @IsInt()
  idSala!: number;

  @ApiProperty({ example: 1, description: 'ID de la pelicula' })
  @IsInt()
  idPelicula!: number;

  @ApiProperty({ example: '2024-06-01T18:00:00Z', description: 'Fecha y hora de la funcion' })
  @IsDateString()
  fechaHora!: string;

  @ApiProperty({ example: 50.00, description: 'Precio de la entrada' })
  @IsNumber()
  @Min(0)
  precio!: number;
}