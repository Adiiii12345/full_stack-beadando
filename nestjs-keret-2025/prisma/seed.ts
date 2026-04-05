import { PrismaClient } from "generated/prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();

async function main() {
  for (let i = 0; i < 10; i++) {
    await prisma.product.create({
      data: {
        name: faker.commerce.productName(),
        price: parseFloat(faker.commerce.price()),
        stock: faker.number.int({ min: 1, max: 100 }),
        color: faker.color.human(),
        rating: faker.number.int({ min: 0, max: 10 }),
        releaseYear: faker.number.int({ min: 2000, max: 2026 }),
        published: faker.datatype.boolean()
      }
    });
  }

  const allProducts = await prisma.product.findMany();

  for (let i = 0; i < 10; i++) {
    const randomProduct = allProducts[Math.floor(Math.random() * allProducts.length)];
    if (randomProduct.stock > 0) {
      await prisma.product.update({
        where: { id: randomProduct.id },
        data: { stock: randomProduct.stock - 1 }
      });
    }
  }
}

main().then(async () => await prisma.$disconnect());
