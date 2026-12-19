import { Body, Controller,Post} from '@nestjs/common';
import { CatService } from './cat.service.js';
import { CreateCatDto } from './dto/create-cat.dto.js';

@Controller('cat')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Post('create-cat')
  createCat(@Body() createCatDto:CreateCatDto){
    return this.catService.createCat(createCatDto);
  }
}
