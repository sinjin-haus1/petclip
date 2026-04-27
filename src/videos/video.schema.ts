import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type VideoDocument = Video & Document;

export enum VideoStyle {
  NATURE = 'nature',
  TROPICAL = 'tropical',
  DESERT = 'desert',
  AQUATIC = 'aquatic',
  PRECISION = 'precision',
}

export enum AspectRatio {
  TIKTOK = '9:16',
  INSTAGRAM = '1:1',
  YOUTUBE = '16:9',
}

@Schema({ timestamps: true })
export class Video {
  @Prop({ required: true })
  petId: string;

  @Prop({ required: true })
  beforeImageUrl: string;

  @Prop({ required: true })
  afterImageUrl: string;

  @Prop({ type: String, enum: VideoStyle, default: VideoStyle.NATURE })
  style: VideoStyle;

  @Prop({ type: String, enum: AspectRatio, default: AspectRatio.TIKTOK })
  aspectRatio: AspectRatio;

  @Prop()
  outputUrl: string;

  @Prop({ default: 'pending' })
  status: 'pending' | 'processing' | 'completed' | 'failed';

  @Prop()
  platform: string; // 'tiktok', 'instagram', 'youtube'

  @Prop()
  caption: string;
}

export const VideoSchema = SchemaFactory.createForClass(Video);