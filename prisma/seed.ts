// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
// import { menu, featuredProducts } from "./src/data";
import { menu,featuredProducts } from "@/src/data";
const prisma = new PrismaClient();

async function main() {
  // 🌟 Seed Categories
  for (const category of menu) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        title: category.title,
        desc: category.desc,
        img: category.img,
        color: category.color,
      },
      create: {
        id: category.id.toString(),
        title: category.title,
        desc: category.desc ?? "",
        img: category.img ?? "",
        color: category.color,
        slug: category.slug,
      },
    });
  }

  // 🌟 Seed Products
  for (const product of featuredProducts) {
    await prisma.product.upsert({
      where: { id: product.id.toString() }, // id in schema is TEXT
      update: {
        title: product.title,
        desc: product.desc,
        img: product.img,
        price: product.price,
        options: product.options as any, // cast because JSONB[]
        catSlug: "burgers", // ⚠️ change based on product type
      },
      create: {
        id: product.id.toString(),
        title: product.title,
        desc: product.desc ??"",
        img: product.img,
        price: product.price,
        options: product.options as any,
        catSlug: "burgers", // ⚠️ adjust accordingly (burgers, pizzas, pastas, etc.)
      },
    });
  }
}

main()
  .then(async () => {
    console.log("✅ Seeding finished!");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Error seeding:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
