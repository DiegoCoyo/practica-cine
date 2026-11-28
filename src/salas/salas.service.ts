import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
import { Sala } from './entities/sala.entity';

@Injectable()
export class SalasService {
  constructor(
    @InjectRepository(Sala)
    private readonly salaRepository: Repository<Sala>,
  ) {}

  async create(createSalaDto: CreateSalaDto) {
    const sala = this.salaRepository.create(createSalaDto);
    return await this.salaRepository.save(sala);
  }

  async findAll() {
    return await this.salaRepository.find();
  }

  async findOne(id: number) {
    const sala = await this.salaRepository.findOne({
      where: { idSala: id },
      relations: { funciones: true }, // <-- Así se pide ahora
    });
    if (!sala) {
      throw new NotFoundException(`La sala con id ${id} no existe`);
    }
    return sala;
  }

  async update(id: number, updateSalaDto: UpdateSalaDto) {
    const sala = await this.findOne(id);
    Object.assign(sala, updateSalaDto);
    return await this.salaRepository.save(sala);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.salaRepository.softDelete(id);
    return { message: `Sala con id ${id} eliminada correctamente` };
  }
}
