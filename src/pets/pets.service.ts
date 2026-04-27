import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pet, PetDocument } from './pet.schema';

@Injectable()
export class PetsService {
  constructor(@InjectModel(Pet.name) private petModel: Model<PetDocument>) {}

  async create(input: any): Promise<Pet> {
    const pet = new this.petModel(input);
    return pet.save();
  }

  async findAll(): Promise<Pet[]> {
    return this.petModel.find().exec();
  }

  async findOne(id: string): Promise<Pet> {
    return this.petModel.findById(id).exec();
  }

  async update(id: string, input: any): Promise<Pet> {
    return this.petModel.findByIdAndUpdate(id, input, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.petModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}