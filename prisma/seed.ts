import "dotenv/config";
import { PrismaClient } from "../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const count = await prisma.product.count();
  if (count > 0) {
    console.log(`Skipping seed — ${count} product(s) already exist.`);
    return;
  }

  await prisma.product.createMany({
    data: [
      { name: "Ryzen 9 7950X", category: "CPU", brand: "AMD", price: 549.99, quantity: 12, description: "16-core flagship desktop CPU." },
      { name: "GeForce RTX 4080", category: "GPU", brand: "NVIDIA", price: 1199.99, quantity: 4, description: "High-end graphics card." },
      { name: "Vengeance DDR5 32GB", category: "RAM", brand: "Corsair", price: 129.99, quantity: 30, description: "32GB (2x16GB) DDR5-6000." },
      { name: "990 Pro 2TB", category: "SSD", brand: "Samsung", price: 149.99, quantity: 25, description: "PCIe 4.0 NVMe SSD." },
      { name: "ROG Strix B650-A", category: "Motherboard", brand: "ASUS", price: 259.99, quantity: 8, description: "AM5 ATX motherboard." },
      { name: "RM850x", category: "PSU", brand: "Corsair", price: 139.99, quantity: 3, description: "850W 80+ Gold fully modular." },
    ],
  });

  console.log("Seeded 6 products.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
