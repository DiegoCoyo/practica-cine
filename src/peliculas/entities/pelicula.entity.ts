import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToMany, JoinTable, OneToMany } from 'typeorm';
import { Genero } from '../../generos/entities/genero.entity';
import { Funcion } from '../../funciones/entities/funcion.entity';

@Entity('peliculas')
export class Pelicula {
  @PrimaryGeneratedColumn({ name: 'id_pelicula' })
  idPelicula!: number;

  @Column({ name: 'titulo', type: 'varchar', length: 150 })
  titulo!: string;

  @Column({ name: 'sinopsis', type: 'text', nullable: true })
  sinopsis!: string;

  @Column({ name: 'duracion_min', type: 'int' })
  duracionMin!: number;

  @Column({ name: 'clasificacion', type: 'varchar', length: 10 })
  clasificacion!: string;

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn!: Date;

  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn!: Date;

  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn!: Date;

  @ManyToMany(() => Genero, (genero) => genero.peliculas)
  @JoinTable({
    name: 'pelicula_genero',
    joinColumn: { name: 'id_pelicula', referencedColumnName: 'idPelicula' },
    inverseJoinColumn: { name: 'id_genero', referencedColumnName: 'idGenero' },
  })
  generos!: Genero[];

  @OneToMany(() => Funcion, (funcion) => funcion.pelicula)
  funciones!: Funcion[];
}