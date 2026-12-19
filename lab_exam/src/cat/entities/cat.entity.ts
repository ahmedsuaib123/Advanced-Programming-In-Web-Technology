import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity('cat')
export class Cat {

    @PrimaryColumn(
        {
            type:'varchar',
            length:5
        }
    )
    catId: string;

    @Column(
        {
            type:'varchar',
            length:50
        }
    )
    catName: string;

    @Column(
        {
            type:'varchar',
            length:20
        }
    )
    color: string;

    @Column(
        {
            type:'int'
        }
    )
    age: number;

    @Column(
        {
            type:'int'
        }
    )
    noOfLegs: number;
}
