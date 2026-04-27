import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AccountDocument = Account & Document;

@Schema({ timestamps: true })
export class Account {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true, enum: ['tiktok', 'instagram', 'youtube'] })
  platform: string;

  @Prop()
  accessToken: string;

  @Prop()
  refreshToken: string;

  @Prop()
  expiresAt: Date;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  username: string;

  @Prop()
  displayName: string;

  @Prop()
  profilePicture: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);