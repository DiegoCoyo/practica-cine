import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { GenerosService } from './generos.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';
import { ApiTags, ApiResponse } from '@nestjs/swagger';

@ApiTags('Generos')
@Controller('generos')  
export class GenerosController {
  constructor(private readonly generosService: GenerosService) {}

  @Post()
  @ApiResponse({ status: 201, description: 'Genero creado exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos invalidos' })
  create(@Body() createGeneroDto: CreateGeneroDto) {
    return this.generosService.create(createGeneroDto);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'Lista de generos obtenida' })
  findAll() {
    return this.generosService.findAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Genero encontrado' })
  @ApiResponse({ status: 404, description: 'El genero no existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.generosService.findOne(id);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, description: 'Genero actualizado' })
  @ApiResponse({ status: 404, description: 'El genero no existe' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateGeneroDto: UpdateGeneroDto) {
    return this.generosService.update(id, updateGeneroDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Genero actualizado' })
  @ApiResponse({ status: 404, description: 'El genero no existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.generosService.remove(id);
  }
}