import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class SocialPostType {
  @Field(() => ID)
  _id: string;

  @Field()
  videoId: string;

  @Field()
  platform: string;

  @Field({ nullable: true })
  postId?: string;

  @Field({ nullable: true })
  postUrl?: string;

  @Field()
  status: string;

  @Field({ nullable: true })
  errorMessage?: string;

  @Field({ nullable: true })
  publishedAt?: Date;
}