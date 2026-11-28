import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Sala } from '../../salas/entities/sala.entity';
import { Pelicula } from '../../peliculas/entities/pelicula.entity';
import { Boleto } from '../../boletos/entities/boleto.entity';

@Entity('funciones')
export class Funcion {
  @PrimaryGeneratedColumn({ name: 'id_funcion' })
  idFuncion!: number;

  @Column({ name: 'id_sala', type: 'int' })
  idSala!: number;

  @Column({ name: 'id_pelicula', type: 'int' })
  idPelicula!: number;

  @Column({ name: 'fecha_hora', type: 'timestamp' })
  fechaHora!: Date;

  @Column({ name: 'precio', type: 'decimal', precision: 10, scale: 2 })
  precio!: number;

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn!: Date;

  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn!: Date;

  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn!: Date;

  @ManyToOne(() => Sala, (sala) => sala.funciones)
  @JoinColumn({ name: 'id_sala' })
  sala!: Sala;

  @ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones)
  @JoinColumn({ name: 'id_pelicula' })
  pelicula!: Pelicula;

  @OneToMany(() => Boleto, (boleto) => boleto.funcion)
  boletos!: Boleto[];
}