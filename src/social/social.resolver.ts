import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { SocialService } from './social.service';
import { SocialPostType } from './social-post.type';

@Resolver(() => SocialPostType)
export class SocialResolver {
  constructor(private readonly socialService: SocialService) {}

  @Query(() => [SocialPostType])
  async socialPosts(): Promise<SocialPostType[]> {
    return this.socialService.findAll();
  }

  @Query(() => [SocialPostType])
  async socialPostsByVideo(@Args('videoId') videoId: string): Promise<SocialPostType[]> {
    return this.socialService.findByVideo(videoId);
  }

  @Mutation(() => SocialPostType)
  async createSocialPost(@Args('input') input: any): Promise<SocialPostType> {
    return this.socialService.create(input);
  }

  @Mutation(() => SocialPostType, { nullable: true })
  async updateSocialPost(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: any,
  ): Promise<SocialPostType> {
    return this.socialService.update(id, input);
  }

  @Mutation(() => String)
  async getTikTokAuthUrl(): Promise<string> {
    return this.socialService.getTikTokAuthUrl();
  }

  @Mutation(() => String)
  async getInstagramAuthUrl(): Promise<string> {
    return this.socialService.getInstagramAuthUrl();
  }

  @Mutation(() => String)
  async getYouTubeAuthUrl(): Promise<string> {
    return this.socialService.getYouTubeAuthUrl();
  }
}