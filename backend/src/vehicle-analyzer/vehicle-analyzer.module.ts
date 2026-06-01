import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { VehicleAnalyzerController } from './vehicle-analyzer.controller';
import { VehicleAnalyzerService } from './vehicle-analyzer.service';
import { VehicleAnalysis } from './vehicle-analysis.entity';

@Module({
  controllers: [VehicleAnalyzerController],
  imports: [MikroOrmModule.forFeature({ entities: [VehicleAnalysis] })],
  providers: [VehicleAnalyzerService],
  exports: [VehicleAnalyzerService],
})
export class VehicleAnalyzerModule {}
