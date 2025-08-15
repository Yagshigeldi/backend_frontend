import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CarEntity } from './entities/car.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CarService {
  constructor(
    @InjectRepository(CarEntity) private carRepo: Repository<CarEntity>
  ){}

 async create(createCarDto: CreateCarDto) {
    try {
      const car = this.carRepo.create(createCarDto);
      await this.carRepo.save(car);
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async findAll() {
    try {
      const cars = await this.carRepo.find();
      return cars;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async findOne(id: number) {
    try {
      const car = await this.carRepo.findOne({where: {id}});
      if(!car) {
        throw new NotFoundException("Car not found");
      }
      return car;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async update(id: number, updateCarDto: UpdateCarDto) {
    try {
      const car = await this.carRepo.findOne({where: {id}});
      if(!car) {
        throw new NotFoundException("Car not found");
      }
      await this.carRepo.update({id}, updateCarDto);
      const updatedCar = await this.carRepo.findOne({where: {id}});
      return updatedCar;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async remove(id: number) {
    try {
      const car = await this.carRepo.findOne({where: {id}});
      if(!car) {
        throw new NotFoundException("Car not found");
      }
      await this.carRepo.delete({id});
      return {message: "Car deleted successfully"};
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
}
