import { IsString, IsInt, IsIn, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSalaDto {
  @ApiProperty({ example: 'Sala 1', description: 'Nombre de la sala' })
  @IsString()
  nombre!: string;

  @ApiProperty({ example: 50, description: 'Capacidad maxima de la sala' })
  @IsInt()
  @Min(1)
  capacidad!: number;

  @ApiProperty({ example: '3D', enum: ['2D', '3D', 'IMAX'], description: 'Tipo de sala' })
  @IsString()
  @IsIn(['2D', '3D', 'IMAX'])
  tipo!: string;
}