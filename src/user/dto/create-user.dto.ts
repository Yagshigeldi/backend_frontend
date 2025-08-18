import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Gender } from '../enum/enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Ismingizni kiriting',
    example: 'Yagshigeldi Avezgeldiyev',
  })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({
    description: 'Username kiriting',
    example: 'yagshigeldi5425',
  })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({
    description: 'Emailingizni kiriting',
    example: 'yagshigeldi12345@gmail.com',
  })
  @IsEmail({}, { message: 'Email notogri formatda kiritilgan' })
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'Telefon raqamingizni kiriting',
    example: '+998996825425',
  })
  @Matches(/^\+998[0-9]{9}$/, {
    message: 'Telefon raqam formati +998XXXXXXXXX korinishida bolishi kerak',
  })
  @IsNotEmpty()
  phoneNumber: string;

  @ApiProperty({
    description: 'Passwordingizni kiriting',
    example: 'qwer12345',
  })
  @IsString()
  @MinLength(8, { message: 'Parol kamida 8 ta belgidan iborat bolishi kerak' })
  @MaxLength(20, {
    message: 'Parol kopi bilan 20 ta belgidan iborat bolishi kerak',
  })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/, {
    message:
      'Parolda kamida bitta kichik harf, bitta katta harf va raqam bolishi kerak',
  })
  @IsNotEmpty()
  password: string;

  @ApiProperty({
    description: 'Jinsingizni tanlang',
    example: Gender.MALE,
    enum: Gender,
    enumName: 'Gender',
  })
  @IsEnum(Gender)
  @IsNotEmpty()
  gender: Gender;
}
