import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SocialPostDocument = SocialPost & Document;

@Schema({ timestamps: true })
export class SocialPost {
  @Prop({ required: true })
  videoId: string;

  @Prop({ required: true, enum: ['tiktok', 'instagram', 'youtube'] })
  platform: string;

  @Prop()
  postId: string; // Platform's post ID after publishing

  @Prop()
  postUrl: string;

  @Prop({ default: 'pending' })
  status: 'pending' | 'published' | 'failed';

  @Prop()
  errorMessage: string;

  @Prop()
  publishedAt: Date;
}

export const SocialPostSchema = SchemaFactory.createForClass(SocialPost);