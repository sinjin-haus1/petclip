import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { VideosService } from './videos.service';
import { VideoType } from './video.type';

@Resolver(() => VideoType)
export class VideosResolver {
  constructor(private readonly videosService: VideosService) {}

  @Query(() => [VideoType])
  async videos(): Promise<VideoType[]> {
    return this.videosService.findAll();
  }

  @Query(() => VideoType, { nullable: true })
  async video(@Args('id', { type: () => ID }) id: string): Promise<VideoType> {
    return this.videosService.findOne(id);
  }

  @Mutation(() => VideoType)
  async createVideo(@Args('input') input: any): Promise<VideoType> {
    return this.videosService.create(input);
  }

  @Mutation(() => VideoType, { nullable: true })
  async updateVideo(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: any,
  ): Promise<VideoType> {
    return this.videosService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteVideo(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.videosService.delete(id);
  }
}