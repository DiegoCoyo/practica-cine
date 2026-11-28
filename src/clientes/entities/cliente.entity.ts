import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from 'typeorm';
import { Boleto } from '../../boletos/entities/boleto.entity';

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn({ name: 'id_cliente' })
  idCliente!: number;

  @Column({ name: 'nombres', type: 'varchar', length: 100 })
  nombres!: string;

  @Column({ name: 'paterno', type: 'varchar', length: 100 })
  paterno!: string;

  @Column({ name: 'materno', type: 'varchar', length: 100, nullable: true })
  materno!: string;

  @Column({ name: 'email', type: 'varchar', length: 150, unique: true })
  email!: string;

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn!: Date;

  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn!: Date;

  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn!: Date;

  @OneToMany(() => Boleto, (boleto) => boleto.cliente)
  boletos!: Boleto[];
}