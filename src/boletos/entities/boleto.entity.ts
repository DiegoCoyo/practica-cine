import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcion.entity';
import { Cliente } from '../../clientes/entities/cliente.entity';

@Entity('boletos')
export class Boleto {
  @PrimaryGeneratedColumn({ name: 'id_boleto' })
  idBoleto!: number;

  @Column({ name: 'id_funcion', type: 'int' })
  idFuncion!: number;

  @Column({ name: 'id_cliente', type: 'int' })
  idCliente!: number;

  @Column({ name: 'numero_asiento', type: 'int' })
  numeroAsiento!: number;

  @Column({ name: 'precio_pagado', type: 'decimal', precision: 10, scale: 2 })
  precioPagado!: number;

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn!: Date;

  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn!: Date;

  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn!: Date;

  @ManyToOne(() => Funcion, (funcion) => funcion.boletos)
  @JoinColumn({ name: 'id_funcion' })
  funcion!: Funcion;

  @ManyToOne(() => Cliente, (cliente) => cliente.boletos)
  @JoinColumn({ name: 'id_cliente' })
  cliente!: Cliente;
}