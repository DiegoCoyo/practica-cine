import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToMany } from 'typeorm';
import { Pelicula } from '../../peliculas/entities/pelicula.entity';

@Entity('generos')
export class Genero {
  @PrimaryGeneratedColumn({ name: 'id_genero' })
  idGenero!: number;

  @Column({ name: 'nombre', type: 'varchar', length: 100 })
  nombre!: string;

  @Column({ name: 'descripcion', type: 'text', nullable: true })
  descripcion!: string;

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn!: Date;

  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn!: Date;

  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn!: Date;

  @ManyToMany(() => Pelicula, (pelicula) => pelicula.generos)
  peliculas!: Pelicula[];
}