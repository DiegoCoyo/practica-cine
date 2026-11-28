import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BoletosService } from './boletos.service';
import { CreateBoletoDto } from './dto/create-boleto.dto';
import { UpdateBoletoDto } from './dto/update-boleto.dto';
import { ApiTags, ApiResponse } from '@nestjs/swagger';

@ApiTags('Boletos')
@Controller('boletos')
export class BoletosController {
  constructor(private readonly boletosService: BoletosService) {}

  @Post()
  @ApiResponse({ status: 201, description: 'Boleto vendido exitosamente' })
  @ApiResponse({ status: 400, description: 'Asiento ocupado o fuera de rango' })
  @ApiResponse({ status: 404, description: 'La funcion o el cliente no existen' })
  create(@Body() createBoletoDto: CreateBoletoDto) {
    return this.boletosService.create(createBoletoDto);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'Lista de boletos obtenida' })
  findAll() {
    return this.boletosService.findAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Boleto encontrado' })
  @ApiResponse({ status: 404, description: 'El boleto no existe' })
  findOne(@Param('id') id: string) {
    return this.boletosService.findOne(+id);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, description: 'Boleto actualizado' })
  @ApiResponse({ status: 400, description: 'Asiento ocupado o fuera de rango' })
  @ApiResponse({ status: 404, description: 'El boleto no existe' })
  update(@Param('id') id: string, @Body() updateBoletoDto: UpdateBoletoDto) {
    return this.boletosService.update(+id, updateBoletoDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Boleto anulado' })
  @ApiResponse({ status: 404, description: 'El boleto no existe' })
  remove(@Param('id') id: string) {
    return this.boletosService.remove(+id);
  }
}
