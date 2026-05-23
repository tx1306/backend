import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthModule } from './health/health.module';
import { PancocoController } from './pancoco/pancoco.controller';
import { PancocoModule } from './pancoco/pancoco.module';
import { PancocoService } from './pancoco/pancoco.service';
import { PrismaModule } from './prisma/prisma.module';
import { CustomersModule } from './customers/customers.module';
import { DepartmentsModule } from './departments/departments.module';
import { CoursesModule } from './courses/courses.module';
import { StudentsModule } from './students/students.module';
import { AuthModule } from './auth/auth.module';
import{ConfigModule}from '@nestjs/config'

@Module({
  imports: [HealthModule, PancocoModule, PrismaModule, ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env', }), CustomersModule, DepartmentsModule, CoursesModule, StudentsModule, AuthModule,
],
  controllers: [AppController, PancocoController],
  providers: [AppService, PancocoService],

})
export class AppModule {}
