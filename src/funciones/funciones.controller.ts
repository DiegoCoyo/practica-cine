import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { FuncionesService } from './funciones.service';
import { CreateFuncioneDto } from './dto/create-funcione.dto';
import { UpdateFuncioneDto } from './dto/update-funcione.dto';
import { ApiTags, ApiResponse } from '@nestjs/swagger';

@ApiTags('Funciones')
@Controller('funciones')
export class FuncionesController {
  constructor(private readonly funcionesService: FuncionesService) {}

  @Post()
  @ApiResponse({ status: 201, description: 'Funcion creada exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos invalidos' })
  @ApiResponse({ status: 404, description: 'La sala o pelicula no existen' })
  create(@Body() createFuncioneDto: CreateFuncioneDto) {
    return this.funcionesService.create(createFuncioneDto);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'Lista de funciones obtenida' })
  findAll() {
    return this.funcionesService.findAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Funcion encontrada' })
  @ApiResponse({ status: 404, description: 'La funcion no existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.funcionesService.findOne(id);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, description: 'Funcion actualizada' })
  @ApiResponse({ status: 404, description: 'La funcion, sala o pelicula no existe' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateFuncioneDto: UpdateFuncioneDto) {
    return this.funcionesService.update(id, updateFuncioneDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Funcion eliminada' })
  @ApiResponse({ status: 404, description: 'La funcion no existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.funcionesService.remove(id);
  }
}