import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { CarService } from './car.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { error } from 'console';

@ApiTags('Car')
@Controller('car')
export class CarController {
  constructor(private readonly carService: CarService) {}

  @Post()
  @ApiOperation({summary: "Yangi mashina qo'shish"})
  @ApiBody({type: CreateCarDto})
  @ApiResponse({
    status: 201,
    description: "Yaratilgan mashina",
    schema: {
      example: {
        success: true,
        statusCode: 201,
        data: {
          id: 1,
          name: "Malibu",
          price: 400,
          brand: "Chevrolet",
          color: "Sariq",
          release_date: "2023-05-05",
          power: 500,
        },
      },
    },
  })
  async create(@Body() createCarDto: CreateCarDto) {
    return this.carService.create(createCarDto);
  }

  @Get()
  @ApiOperation({summary: "Barcha mashina ma'lumorlarini olish"})
  @ApiResponse({
    status: 200,
    description: "Barcha mashinalar ro'yhati",
    schema: {
      example: {
        success: true,
        statusCode: 200,
        data: [
          {
            id: 1,
            name: "Malibu",
            price: 400,
            brand: "Chevrolet",
            color: "Sariq",
            release_date: "2023-05-05",
            power: 500,
          },
          {
            id: 3,
            name: "Tesla Model S",
            price: 120000,
            brand: "Tesla",
            color: "Black",
            release_date: "2025-01-01",
            power: 500,
          },
        ],
      },
    },
  })
  async findAll() {
    return this.carService.findAll();
  }

  @Get(':id')
  @ApiOperation({summary: "Mashinalarni ID orqali olish"})
  @ApiParam({name: "id", type: Number})
  @ApiResponse({
    status: 200,
    description: "ID orqali topilgan mashina",
    schema: {
      example: {
        success: true,
        statusCode: 200,
        data: {
          id: 1,
          name: "Malibu",
          price: 400,
          brand: "Chevrolet",
          color: "Sariq",
          release_date: "2023-05-05",
          power: 500,
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: "ID orqali mashina topilmadi",
    schema: {
      example: {
        statusCode: 404,
        message: "Kiritilgan ID bo'yicha mashina yo'q",
        error: "Not found",
      },
    },
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.carService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({summary: "Mashinalarni yangilash"})
  @ApiParam({name: "id", type: Number})
  @ApiBody({type: UpdateCarDto})
  @ApiResponse({
    status: 200,
    description: "Mashina yangilandi",
    schema: {
      example: {
        success: true,
        statusCode: 200,
        data: {
          id: 1,
          name: "Malibu",
          price: 800,
          brand: "Chevrolet",
          color: "Sariq",
          release_date: "2023-05-05",
          power: 800,
        },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: "Mashina yangilanmadi",
    schema: {
      example: {
        statusCode: 400,
        message: "Kiritilgan ID bo'yicha mashina yo'q",
        error: "Not found",
      },
    },
  })
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateCarDto: UpdateCarDto) {
    return this.carService.update(id, updateCarDto);
  }

  @ApiOperation({summary: "Mashinani o'chirish"})
  @ApiParam({name: "id", type: Number})
  @ApiResponse({
    status: 200,
    description: "Mashinani o'chirish",
    schema: {
      example: {
        success: true,
        statusCode: 200,
        data: null,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: "Mashina topilmadi",
    schema: {
      example: {
        statusCode: 404,
        message: "Kiritilgan ID bo'yicha mashina yo'q",
        error: "Not found",
      },
    },
  })
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.carService.remove(id);
  }
}
