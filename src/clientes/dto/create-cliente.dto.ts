import { IsString, IsEmail, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClienteDto {
  @ApiProperty({ example: 'Juan', description: 'Nombres del cliente' })
  @IsString()
  nombres!: string;

  @ApiProperty({ example: 'Perez', description: 'Apellido paterno' })
  @IsString()
  paterno!: string;

  @ApiProperty({ example: 'Lopez', description: 'Apellido materno', required: false })
  @IsString()
  @IsOptional()
  materno?: string;

  @ApiProperty({ example: 'juan@mail.com', description: 'Correo electronico' })
  @IsEmail()
  email!: string;
}