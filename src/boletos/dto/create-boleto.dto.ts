import { IsInt, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBoletoDto {
  @ApiProperty({ example: 1, description: 'ID de la funcion' })
  @IsInt()
  idFuncion!: number;

  @ApiProperty({ example: 1, description: 'ID del cliente' })
  @IsInt()
  idCliente!: number;

  @ApiProperty({ example: 10, description: 'Numero de asiento' })
  @IsInt()
  @Min(1)
  numeroAsiento!: number;

  @ApiProperty({ example: 50.00, description: 'Precio pagado (opcional, si no se envia toma el de la funcion)', required: false })
  @IsNumber()
  @IsOptional()
  precioPagado?: number;
}