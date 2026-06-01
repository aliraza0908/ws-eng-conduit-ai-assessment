import { Entity, PrimaryKey, Property } from '@mikro-orm/core';

@Entity()
export class VehicleAnalysis {
  @PrimaryKey({ type: 'number' })
  id!: number;

  @Property({ fieldName: 'original_filename' })
  originalFilename!: string;

  @Property({ fieldName: 'stored_image_path' })
  storedImagePath!: string;

  @Property({ fieldName: 'license_plate_number', nullable: true })
  licensePlateNumber?: string;

  @Property({ fieldName: 'license_plate_confidence', nullable: true })
  licensePlateConfidence?: number;

  @Property({ fieldName: 'created_at', onCreate: () => new Date() })
  createdAt: Date = new Date();

  // Optional JSON blob for debug info (boxes, OCR raw output, model name, etc.)
  @Property({ fieldName: 'metadata', type: 'json', nullable: true })
  metadata?: Record<string, unknown>;
}
