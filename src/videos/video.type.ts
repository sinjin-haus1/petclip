import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';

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

registerEnumType(VideoStyle, { name: 'VideoStyle' });
registerEnumType(AspectRatio, { name: 'AspectRatio' });

@ObjectType()
export class VideoType {
  @Field(() => ID)
  _id: string;

  @Field()
  petId: string;

  @Field()
  beforeImageUrl: string;

  @Field()
  afterImageUrl: string;

  @Field(() => VideoStyle)
  style: VideoStyle;

  @Field(() => AspectRatio)
  aspectRatio: AspectRatio;

  @Field({ nullable: true })
  outputUrl?: string;

  @Field()
  status: string;

  @Field({ nullable: true })
  platform?: string;

  @Field({ nullable: true })
  caption?: string;
}