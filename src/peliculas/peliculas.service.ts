import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto';
import { Pelicula } from './entities/pelicula.entity';
import { Genero } from '../generos/entities/genero.entity';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,
    @InjectRepository(Genero)
    private readonly generoRepository: Repository<Genero>,
  ) {}

  async create(createPeliculaDto: CreatePeliculaDto) {
    const { idGeneros, ...datosPelicula } = createPeliculaDto;
    
    const pelicula = this.peliculaRepository.create(datosPelicula);

    // si mandan generos, valido que existan
    if (idGeneros && idGeneros.length > 0) {
      const generos = await this.generoRepository.findBy({ idGenero: In(idGeneros) });
      if (generos.length !== idGeneros.length) {
        throw new NotFoundException('Uno o mas generos no existen');
      }
      pelicula.generos = generos;
    }

    return await this.peliculaRepository.save(pelicula);
  }

  async findAll() {
    return await this.peliculaRepository.find({
      relations: { generos: true },
    });
  }

  async findOne(id: number) {
    const pelicula = await this.peliculaRepository.findOne({
      where: { idPelicula: id },
      relations: { generos: true, funciones: true },
    });
    if (!pelicula) {
      throw new NotFoundException(`La pelicula con id ${id} no existe`);
    }
    return pelicula;
  }

  async update(id: number, updatePeliculaDto: UpdatePeliculaDto) {
    const pelicula = await this.findOne(id);
    Object.assign(pelicula, updatePeliculaDto);
    return await this.peliculaRepository.save(pelicula);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.peliculaRepository.softDelete(id);
    return { message: `Pelicula con id ${id} eliminada` };
  }

  // logica para asignar generos
  async asignarGeneros(id: number, idGeneros: number[]) {
    const pelicula = await this.findOne(id);
    const generos = await this.generoRepository.findBy({ idGenero: In(idGeneros) });
    
    if (generos.length !== idGeneros.length) {
      throw new NotFoundException('Uno o mas generos no existen');
    }

    // agrego los nuevos sin borrar lo que ya existe
    pelicula.generos = [...pelicula.generos, ...generos];
    return await this.peliculaRepository.save(pelicula);
  }

  //para quitar un genero
  async quitarGenero(idPelicula: number, idGenero: number) {
    const pelicula = await this.findOne(idPelicula);
    
    // filtro el arreglo para sacar el genero
    const generosFiltrados = pelicula.generos.filter(
      (g) => g.idGenero !== idGenero
    );
    
    if (generosFiltrados.length === pelicula.generos.length) {
      throw new BadRequestException('La pelicula no tiene ese genero asignado');
    }

    pelicula.generos = generosFiltrados;
    return await this.peliculaRepository.save(pelicula);
  }
}