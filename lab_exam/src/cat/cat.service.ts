import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateCatDto } from './dto/create-cat.dto.js';
import { Cat } from './entities/cat.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class CatService {
    constructor(
        @InjectRepository(Cat)
        private catRepository:Repository<Cat>,
    ){}

    async createCat(createCatDto:CreateCatDto){
        const cat=this.catRepository.create(createCatDto);

        return await this.catRepository.save(cat)
    }
}
