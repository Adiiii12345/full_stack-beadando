import { IsBoolean, IsNotEmpty, IsNumber, IsString, Max, Min } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreateTermekekDto {
    @ApiProperty({ description: 'A termék neve' })
    @IsNotEmpty()
    @IsString()
    name!: string;

    @ApiProperty({ description: 'A termék ára' })
    @IsNotEmpty()
    @IsNumber()
    price!: number;

    @ApiProperty({ description: 'Raktári darabszám' })
    @IsNotEmpty()
    @IsNumber()
    stock!: number;

    @ApiProperty({ description: 'A termék színe' })
    @IsNotEmpty()
    @IsString()
    color!: string;

    @ApiProperty({ description: 'Értékelés (0-10)', minimum: 0, maximum: 10 })
    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    @Max(10)
    rating!: number;

    @ApiProperty({ description: 'Kiadás éve' })
    @IsNotEmpty()
    @IsNumber()
    releaseYear!: number;

    @ApiProperty({ description: 'Publikált-e' })
    @IsNotEmpty()
    @IsBoolean()
    published!: boolean;
}
