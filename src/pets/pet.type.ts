import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';

export enum PetSpecies {
  BIRD = 'bird',
  REPTILE = 'reptile',
  EXOTIC = 'exotic',
}

registerEnumType(PetSpecies, { name: 'PetSpecies' });

@ObjectType()
export class PetType {
  @Field(() => ID)
  _id: string;

  @Field()
  name: string;

  @Field(() => PetSpecies)
  species: PetSpecies;

  @Field()
  breed: string;

  @Field({ nullable: true })
  beforeImageUrl?: string;

  @Field({ nullable: true })
  afterImageUrl?: string;

  @Field()
  status: string;

  @Field({ nullable: true })
  ownerName?: string;

  @Field({ nullable: true })
  ownerEmail?: string;

  @Field({ nullable: true })
  notes?: string;
}