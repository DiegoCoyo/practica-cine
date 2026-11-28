import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BaseDeDatosModule } from './basededatos/basededatos.module';
import { SalasModule } from './salas/salas.module';
import { GenerosModule } from './generos/generos.module';
import { PeliculasModule } from './peliculas/peliculas.module';
import { FuncionesModule } from './funciones/funciones.module';
import { ClientesModule } from './clientes/clientes.module';
import { BoletosModule } from './boletos/boletos.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // Para leer el .env
    BaseDeDatosModule,
    SalasModule,
    GenerosModule,
    PeliculasModule,
    FuncionesModule,
    ClientesModule,
    BoletosModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
