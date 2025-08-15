import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('car')
export class CarEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'varchar', name: "name"})
    name: string;

    @Column({type: 'int', name: "price"})
    price: number;

    @Column({type: 'varchar', name: "brand"})
    brand: string;

    @Column({type: 'varchar', name: "color"})
    color: string;

    @Column({type: 'varchar', name: "release_date"})
    release_date: string;

    @Column({type: 'int', name: "power"})
    power: number;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}