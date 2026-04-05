import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { TermekekService } from './termekek.service';
import { CreateTermekekDto } from './dto/create-termekek.dto';
import { UpdateTermekekDto } from './dto/update-termekek.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('termekek')
@Controller('termekek')
export class TermekekController {
  constructor(private readonly termekekService: TermekekService) {}

  @Post()
  @ApiOperation({ summary: 'Új termék létrehozása' })
  @ApiResponse({ status: 201, description: 'A termék sikeresen létrejött.' })
  create(@Body() createTermekekDto: CreateTermekekDto) {
    return this.termekekService.create(createTermekekDto);
  }

  @Get()
  @ApiOperation({ summary: 'Összes termék lekérdezése' })
  @ApiResponse({ status: 200, description: 'Termékek listája.' })
  findAll() {
    return this.termekekService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Egy termék lekérdezése azonosító alapján' })
  @ApiResponse({ status: 200, description: 'A termék adatai.' })
  @ApiResponse({ status: 404, description: 'Termék nem található.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.termekekService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Termék módosítása' })
  @ApiResponse({ status: 200, description: 'A termék sikeresen módosult.' })
  @ApiResponse({ status: 404, description: 'Termék nem található.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateTermekekDto: UpdateTermekekDto) {
    return this.termekekService.update(id, updateTermekekDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Termék törlése' })
  @ApiResponse({ status: 200, description: 'A termék sikeresen törölve.' })
  @ApiResponse({ status: 404, description: 'Termék nem található.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.termekekService.remove(id);
  }
}
