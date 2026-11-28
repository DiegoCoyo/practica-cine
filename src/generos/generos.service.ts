import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';
import { Genero } from './entities/genero.entity';

@Injectable()
export class GenerosService {
  constructor(
    @InjectRepository(Genero)
    private readonly generoRepository: Repository<Genero>,
  ) {}

  async create(createGeneroDto: CreateGeneroDto) {
    const genero = this.generoRepository.create(createGeneroDto);
    return await this.generoRepository.save(genero);
  }

  async findAll() {
    return await this.generoRepository.find();
  }

  async findOne(id: number) {
    // incluido las peliculas asociadas
    const genero = await this.generoRepository.findOne({
      where: { idGenero: id },
      relations: { peliculas: true },
    });
    if (!genero) {
      throw new NotFoundException(`El genero con id ${id} no existe`);
    }
    return genero;
  }

  async update(id: number, updateGeneroDto: UpdateGeneroDto) {
    const genero = await this.findOne(id);
    Object.assign(genero, updateGeneroDto);
    return await this.generoRepository.save(genero);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.generoRepository.softDelete(id);
    return { message: `Genero con id ${id} eliminado` };
  }
}