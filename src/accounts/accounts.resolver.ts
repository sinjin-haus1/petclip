import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { AccountsService } from './accounts.service';
import { AccountType } from './account.type';

@Resolver(() => AccountType)
export class AccountsResolver {
  constructor(private readonly accountsService: AccountsService) {}

  @Query(() => [AccountType])
  async accounts(): Promise<AccountType[]> {
    return this.accountsService.findAll();
  }

  @Query(() => [AccountType])
  async accountsByUser(@Args('userId') userId: string): Promise<AccountType[]> {
    return this.accountsService.findByUser(userId);
  }

  @Mutation(() => AccountType)
  async createAccount(@Args('input') input: any): Promise<AccountType> {
    return this.accountsService.create(input);
  }

  @Mutation(() => AccountType, { nullable: true })
  async updateAccount(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: any,
  ): Promise<AccountType> {
    return this.accountsService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteAccount(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.accountsService.delete(id);
  }
}