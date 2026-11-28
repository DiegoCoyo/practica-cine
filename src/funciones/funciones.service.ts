import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFuncioneDto } from './dto/create-funcione.dto';
import { UpdateFuncioneDto } from './dto/update-funcione.dto';
import { Funcion } from './entities/funcion.entity';
import { Sala } from '../salas/entities/sala.entity';
import { Pelicula } from '../peliculas/entities/pelicula.entity';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion)
    private readonly funcionRepository: Repository<Funcion>,
    @InjectRepository(Sala)
    private readonly salaRepository: Repository<Sala>,
    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,
  ) {}

  async create(createFuncioneDto: CreateFuncioneDto) {
    const { idSala, idPelicula, ...datos } = createFuncioneDto;

    // valido que existan la sala y la pelicula
    const sala = await this.salaRepository.findOne({ where: { idSala } });
    if (!sala) throw new NotFoundException(`La sala con id ${idSala} no existe`);

    const pelicula = await this.peliculaRepository.findOne({ where: { idPelicula } });
    if (!pelicula) throw new NotFoundException(`La pelicula con id ${idPelicula} no existe`);

    const funcion = this.funcionRepository.create({
      ...datos,
      sala,
      pelicula,
    });

    return await this.funcionRepository.save(funcion);
  }

  async findAll() {
    return await this.funcionRepository.find({
      relations: { sala: true, pelicula: true },
    });
  }

  async findOne(id: number) {
    const funcion = await this.funcionRepository.findOne({
      where: { idFuncion: id },
      relations: { sala: true, pelicula: true, boletos: true },
    });
    if (!funcion) {
      throw new NotFoundException(`La funcion con id ${id} no existe`);
    }
    return funcion;
  }

  async update(id: number, updateFuncioneDto: UpdateFuncioneDto) {
    const funcion = await this.findOne(id);
    
    // si actualizan sala o pelicula, valido que existan
    if (updateFuncioneDto.idSala) {
      const sala = await this.salaRepository.findOne({ where: { idSala: updateFuncioneDto.idSala } });
      if (!sala) throw new NotFoundException(`La sala no existe`);
      funcion.sala = sala;
    }
    if (updateFuncioneDto.idPelicula) {
      const pelicula = await this.peliculaRepository.findOne({ where: { idPelicula: updateFuncioneDto.idPelicula } });
      if (!pelicula) throw new NotFoundException(`La pelicula no existe`);
      funcion.pelicula = pelicula;
    }

    Object.assign(funcion, updateFuncioneDto);
    return await this.funcionRepository.save(funcion);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.funcionRepository.softDelete(id);
    return { message: `Funcion con id ${id} eliminada` };
  }
}