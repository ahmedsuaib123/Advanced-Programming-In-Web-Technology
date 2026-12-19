import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateCatDto {

    @IsString()
    @IsNotEmpty()
    catId: string;

    @IsString()
    @IsNotEmpty()
    catName: string;

    @IsString()
    @IsNotEmpty()
    color: string;

    @IsNumber()
    @IsInt()
    @Min(0)
    age: number;

    @IsNumber()
    @IsInt()
    @Min(0)
    noOfLegs: number;
}
