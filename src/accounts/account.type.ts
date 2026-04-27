import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class AccountType {
  @Field(() => ID)
  _id: string;

  @Field()
  userId: string;

  @Field()
  platform: string;

  @Field({ nullable: true })
  accessToken?: string;

  @Field({ nullable: true })
  refreshToken?: string;

  @Field({ nullable: true })
  expiresAt?: Date;

  @Field()
  isActive: boolean;

  @Field({ nullable: true })
  username?: string;

  @Field({ nullable: true })
  displayName?: string;

  @Field({ nullable: true })
  profilePicture?: string;
}