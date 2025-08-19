import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity) private UserRepo: Repository<UserEntity>
  ){}
  
  async create(createUserDto: CreateUserDto) {
    try {
      const user = this.UserRepo.create(createUserDto);
      await this.UserRepo.save(user);
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async findAll() {
    try {
      const users = await this.UserRepo.find();
      return users;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async findOne(id: string) {
    try {
      const user = await this.UserRepo.findOne({where: {id}});
      if(!user) {
        throw new NotFoundException("User not found");
      } 
      return user;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    try {
      const user = await this.UserRepo.findOne({where: {id}});
      if(!user) {
        throw new NotFoundException("User not found");
      }
      await this.UserRepo.update({id}, updateUserDto);
      const updatedUser = await this.UserRepo.findOne({where: {id}});
      return updatedUser;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async remove(id: string) {
    try {
      const user = await this.UserRepo.findOne({where: {id}});
      if(!user) {
        throw new NotFoundException("User not found");
      }
      await this.UserRepo.delete({id});
      return {message: "User deleted successfully"};
    } catch (error) {
      throw new InternalServerErrorException(error)
    }
  }
}
