import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';

@Controller('cats')
export class AppController {
  private cats = [
    { name: 'Milo', age: 2 },
    { name: 'Ahmad', age: 5 },
    { name: 'Ester', age: 7 },
  ];

  @Get()
  findAll() {
    return this.cats;
  }

  @Post()
  create(@Body() newCat: any) {
    if (newCat && newCat.name && newCat.age) {
      this.cats.push(newCat);
      return { message: 'Thank you for uploading your data' };
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
      this.cats.splice(Number(id), 1);
      return { message: `Cat at index ${id} has been deleted` };
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updatedCat: any) {
      this.cats[Number(id)] = updatedCat;
      return { message: `Cat at index ${id} has been updated` };
    }
  }