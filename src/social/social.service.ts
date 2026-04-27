import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SocialPost, SocialPostDocument } from './social-post.schema';

@Injectable()
export class SocialService {
  constructor(@InjectModel(SocialPost.name) private socialPostModel: Model<SocialPostDocument>) {}

  async create(input: any): Promise<SocialPost> {
    const post = new this.socialPostModel(input);
    return post.save();
  }

  async findAll(): Promise<SocialPost[]> {
    return this.socialPostModel.find().exec();
  }

  async findByVideo(videoId: string): Promise<SocialPost[]> {
    return this.socialPostModel.find({ videoId }).exec();
  }

  async update(id: string, input: any): Promise<SocialPost> {
    return this.socialPostModel.findByIdAndUpdate(id, input, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.socialPostModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  // Social platform OAuth URLs
  getTikTokAuthUrl(): string {
    const clientKey = process.env.TIKTOK_CLIENT_KEY;
    const redirectUri = process.env.TIKTOK_REDIRECT_URI;
    return `https://www.tiktok.com/v2/auth/authorize?client_key=${clientKey}&response_type=code&redirect_uri=${redirectUri}&scope=user.info.basic,video.upload`;
  }

  getInstagramAuthUrl(): string {
    const clientId = process.env.INSTAGRAM_CLIENT_ID;
    const redirectUri = process.env.INSTAGRAM_REDIRECT_URI;
    return `https://api.instagram.com/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=user_profile,user_media&response_type=code`;
  }

  getYouTubeAuthUrl(): string {
    const clientId = process.env.YOUTUBE_CLIENT_ID;
    const redirectUri = process.env.YOUTUBE_REDIRECT_URI;
    return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=https://www.googleapis.com/auth/youtube.upload`;
  }
}