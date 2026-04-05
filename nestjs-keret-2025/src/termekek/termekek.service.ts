import { Injectable, NotFoundException } from '@nestjs/common';
import { Product, Prisma } from 'generated/prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateTermekekDto } from './dto/create-termekek.dto';
import { UpdateTermekekDto } from './dto/update-termekek.dto';

@Injectable()
export class TermekekService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Product[]> {
    return this.prisma.product.findMany();
  }

  create(dto: CreateTermekekDto): Promise<Product> {
    return this.prisma.product.create({ data: dto });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new NotFoundException(`Termék nem található: ${id}`);
    }
    return product;
  }

  async update(id: number, updateTermekekDto: UpdateTermekekDto): Promise<Product> {
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: updateTermekekDto as Prisma.ProductUpdateInput,
    });
  }

  async remove(id: number): Promise<Product> {
    await this.findOne(id);
    return this.prisma.product.delete({ where: { id } });
  }
}
