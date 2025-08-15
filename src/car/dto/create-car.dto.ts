import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString, Length } from "class-validator";

export class CreateCarDto {
    @ApiProperty({
        description: "Mashina nomini kiriting",
        example: "Chevrolet Cobalt",
        minLength: 2,
        maxLength: 100
    })
    @Length(2, 100)
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({
        description: "Mashina narxini kiriting",
        example: 15000
    })
    @IsNumber()
    @IsNotEmpty()
    price: number;

    @ApiProperty({
        description: "Mashina brendini kiriting",
        example: "Chevrolet"
    })
    @IsString()
    @IsNotEmpty()
    brand: string;

    @ApiProperty({
        description: "Mashina rangini kiriting",
        example: "Oq"
    })
    @IsString()
    @IsNotEmpty()
    color: string;

    @ApiProperty({
        description: "Mashina ishlab chiqarilgan sanani kiriting",
        example: "2006-08-05"
    })
    @IsString()
    @IsNotEmpty()
    release_date: string;

    @ApiProperty({
        description: "Mashina quvvatini kiriting",
        example: 100
    })
    @IsNumber()
    @IsNotEmpty()
    power: number;
}
