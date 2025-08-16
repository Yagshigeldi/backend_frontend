import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { Gender } from "../enum/enum";
import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty({
        description: "Ismingizni kiriting",
        example: "Yagshigeldi Avezgeldiyev"
    })
    @IsString()
    @IsNotEmpty()
    fullName: string;

    @ApiProperty({
        description: "Username kiriting",
        example: "yagshigeldi5425"
    })
    @IsString()
    @IsNotEmpty()
    username: string;

    @ApiProperty({
        description: "Emailingizni kiriting",
        example: "yagshigeldi12345@gmail.com"
    })
    @IsString()
    @IsNotEmpty()
    email: string;

    @ApiProperty({
        description: "Telefon raqamingizni kiriting",
        example: "+998996825425"
    })
    @IsString()
    @IsNotEmpty()
    phoneNumber: string;

    @ApiProperty({
        description: "Passwordingizni kiriting",
        example: "qwer12345"
    })
    @IsString()
    @IsNotEmpty()
    password: string;

    @ApiProperty({
        description: "Passwordingizni takrorlang",
        example: "qwer12345"
    })
    @IsString()
    @IsNotEmpty()
    confirmPassword: string;

    @ApiProperty({
        description: "Jinsingizni tanlang",
        example: Gender.MALE,
        enum: Gender,
        enumName: "Gender"
    })
    @IsEnum(Gender)
    @IsNotEmpty()
    gender: Gender;
}
