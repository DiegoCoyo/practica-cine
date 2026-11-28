import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { PeliculasService } from './peliculas.service';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto';
import { ApiTags, ApiResponse } from '@nestjs/swagger';

@ApiTags('Peliculas')
@Controller('peliculas')
export class PeliculasController {
  constructor(private readonly peliculasService: PeliculasService) {}

  @Post()
  @ApiResponse({ status: 201, description: 'Pelicula creada exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos invalidos' })
  @ApiResponse({ status: 404, description: 'Uno o mas generos no existen' })
  create(@Body() createPeliculaDto: CreatePeliculaDto) {
    return this.peliculasService.create(createPeliculaDto);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'Lista de peliculas obtenida' })
  findAll() {
    return this.peliculasService.findAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Pelicula encontrada' })
  @ApiResponse({ status: 404, description: 'La pelicula no existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.findOne(id);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, description: 'Pelicula actualizada' })
  @ApiResponse({ status: 404, description: 'La pelicula no existe' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updatePeliculaDto: UpdatePeliculaDto) {
    return this.peliculasService.update(id, updatePeliculaDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Pelicula eliminada' })
  @ApiResponse({ status: 404, description: 'La pelicula no existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.remove(id);
  }

  // ruta para asignar generos
  @Post(':id/generos')
  @ApiResponse({ status: 201, description: 'Generos asignados correctamente' })
  @ApiResponse({ status: 404, description: 'La pelicula o algun genero no existe' })
  asignarGeneros(
    @Param('id', ParseIntPipe) id: number, 
    @Body('idGeneros') idGeneros: number[]
  ) {
    return this.peliculasService.asignarGeneros(id, idGeneros);
  }

  // ruta para quitar un genero
  @Delete(':id/generos/:idGenero')
  @ApiResponse({ status: 200, description: 'Genero removido de la pelicula' })
  @ApiResponse({ status: 400, description: 'La pelicula no tiene ese genero asignado' })
  @ApiResponse({ status: 404, description: 'La pelicula o el genero no existe' })
  quitarGenero(
    @Param('id', ParseIntPipe) id: number,
    @Param('idGenero', ParseIntPipe) idGenero: number,
  ) {
    return this.peliculasService.quitarGenero(id, idGenero);
  }
}