import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Gender } from "../enum/enum";

@Entity('user')
export class UserEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'varchar', name: "full_name"})
    fullName: string;

    @Column({type: 'varchar', name: "username"})
    username: string;

    @Column({type: "varchar", name: "email"})
    email: string;

    @Column({type: 'varchar', name: "phone_number"})
    phoneNumber: string;

    @Column({type: 'varchar', name: "password"})
    password: string;

    @Column({type: 'varchar', name: "confirm_password"})
    confirmPassword: string;

    @Column({type: 'enum', name: "gender", enum: Gender})
    gender: Gender;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
