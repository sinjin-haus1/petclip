import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PetDocument = Pet & Document;

@Schema({ timestamps: true })
export class Pet {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  species: string; // 'bird', 'reptile', 'exotic'

  @Prop({ required: true })
  breed: string;

  @Prop()
  beforeImageUrl: string;

  @Prop()
  afterImageUrl: string;

  @Prop({ default: 'pending' })
  status: 'pending' | 'processed';

  @Prop()
  ownerName: string;

  @Prop()
  ownerEmail: string;

  @Prop()
  notes: string;
}

export const PetSchema = SchemaFactory.createForClass(Pet);