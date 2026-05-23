import { Module } from '@nestjs/common';
import { PancocoController } from './pancoco.controller';
import { PancocoService } from './pancoco.service';

@Module({
  controllers: [PancocoController],
  providers: [PancocoService]
})
export class PancocoModule {}
