import { Module } from '@nestjs/common';
import { AppController } from './app.controller';

import { CarsModule } from './cars/cars.module';
import { InmueblesModule } from './inmuebles/inmuebles.module';
import { AgentesModule } from './agentes/agentes.module';
import { PrismaModule } from './prisma/prisma.module';
import { MarcasModule } from './marcas/marcas.module';

@Module({
  imports: [
    CarsModule,
    InmueblesModule,
    AgentesModule,
    PrismaModule,
    MarcasModule, // Este debe exportar PrismaService internamente
  ],
  controllers: [AppController],
  // No es necesario incluir PrismaService aquí si lo exporta PrismaModule
})
export class AppModule {}
