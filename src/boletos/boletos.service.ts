import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { CreateBoletoDto } from './dto/create-boleto.dto';
import { UpdateBoletoDto } from './dto/update-boleto.dto';
import { Boleto } from './entities/boleto.entity';
import { Funcion } from '../funciones/entities/funcion.entity';
import { Cliente } from '../clientes/entities/cliente.entity';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto)
    private readonly boletoRepository: Repository<Boleto>,
    @InjectRepository(Funcion)
    private readonly funcionRepository: Repository<Funcion>,
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async create(createBoletoDto: CreateBoletoDto) {
    const { idFuncion, idCliente, numeroAsiento, precioPagado } = createBoletoDto;

    // valido que existan la funcion y el cliente
    const funcion = await this.funcionRepository.findOne({
      where: { idFuncion: idFuncion },
      relations: { sala: true }, 
    });
    if (!funcion) {
      throw new NotFoundException(`La funcion con id ${idFuncion} no existe`);
    }

    const cliente = await this.clienteRepository.findOne({ 
      where: { idCliente: idCliente } 
    });
    if (!cliente) {
      throw new NotFoundException(`El cliente con id ${idCliente} no existe`);
    }

    // regla: el asiento debe estar en el rango de la sala
    if (numeroAsiento < 1 || numeroAsiento > funcion.sala.capacidad) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} esta fuera del rango permitido (1 - ${funcion.sala.capacidad})`,
      );
    }

    // regla: no vender el mismo asiento en la misma funcion
    const asientoOcupado = await this.boletoRepository.findOne({
      where: { 
        idFuncion: idFuncion, 
        numeroAsiento: numeroAsiento, 
        eliminadoEn: IsNull() 
      },
    });
    if (asientoOcupado) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} ya esta ocupado para esta funcion`,
      );
    }

    // si no mandan precio, tomo el de la funcion
    const precioFinal = precioPagado ?? funcion.precio;

    const boleto = this.boletoRepository.create({
      idFuncion: idFuncion,
      idCliente: idCliente,
      numeroAsiento: numeroAsiento,
      precioPagado: precioFinal,
    });

    return await this.boletoRepository.save(boleto);
  }

  async findAll() {
    return await this.boletoRepository.find({
      relations: { funcion: true, cliente: true }, 
    });
  }

  async findOne(id: number) {
    const boleto = await this.boletoRepository.findOne({
      where: { idBoleto: id },
      relations: { funcion: true, cliente: true }, 
    });
    if (!boleto) {
      throw new NotFoundException(`El boleto con id ${id} no existe`);
    }
    return boleto;
  }

    async update(id: number, updateBoletoDto: UpdateBoletoDto) {
    const boleto = await this.findOne(id);
    
    if (updateBoletoDto.numeroAsiento) {
      // busca funcion
      const funcion = await this.funcionRepository.findOne({
        where: { idFuncion: boleto.idFuncion },
        relations: { sala: true },
      });

      // validacion que no se pase de la capacidad
      if (updateBoletoDto.numeroAsiento < 1 || updateBoletoDto.numeroAsiento > funcion!.sala.capacidad) {
        throw new BadRequestException(
          `El asiento ${updateBoletoDto.numeroAsiento} esta fuera del rango permitido (1 - ${funcion!.sala.capacidad})`
        );
      }

      // validacion que no este ocupado por otro boleto
      const ocupado = await this.boletoRepository.findOne({
        where: {
          idFuncion: boleto.idFuncion,
          numeroAsiento: updateBoletoDto.numeroAsiento,
          eliminadoEn: IsNull(),
        }
      });
      
      if (ocupado && ocupado.idBoleto !== id) {
         throw new BadRequestException(`El asiento ${updateBoletoDto.numeroAsiento} ya esta ocupado`);
      }
    }

    Object.assign(boleto, updateBoletoDto);
    return await this.boletoRepository.save(boleto);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.boletoRepository.softDelete(id);
    return { message: `Boleto con id ${id} anulado` };
  }
}