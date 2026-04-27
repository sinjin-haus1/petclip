import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { PetsService } from './pets.service';
import { PetType } from './pet.type';

@Resolver(() => PetType)
export class PetsResolver {
  constructor(private readonly petsService: PetsService) {}

  @Query(() => [PetType])
  async pets(): Promise<PetType[]> {
    return this.petsService.findAll();
  }

  @Query(() => PetType, { nullable: true })
  async pet(@Args('id', { type: () => ID }) id: string): Promise<PetType> {
    return this.petsService.findOne(id);
  }

  @Mutation(() => PetType)
  async createPet(@Args('input') input: any): Promise<PetType> {
    return this.petsService.create(input);
  }

  @Mutation(() => PetType, { nullable: true })
  async updatePet(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: any,
  ): Promise<PetType> {
    return this.petsService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deletePet(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.petsService.delete(id);
  }
}