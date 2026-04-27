import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video, VideoDocument } from './video.schema';

@Injectable()
export class VideosService {
  constructor(@InjectModel(Video.name) private videoModel: Model<VideoDocument>) {}

  async create(input: any): Promise<Video> {
    const video = new this.videoModel(input);
    return video.save();
  }

  async findAll(): Promise<Video[]> {
    return this.videoModel.find().exec();
  }

  async findOne(id: string): Promise<Video> {
    return this.videoModel.findById(id).exec();
  }

  async findByPet(petId: string): Promise<Video[]> {
    return this.videoModel.find({ petId }).exec();
  }

  async update(id: string, input: any): Promise<Video> {
    return this.videoModel.findByIdAndUpdate(id, input, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.videoModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}