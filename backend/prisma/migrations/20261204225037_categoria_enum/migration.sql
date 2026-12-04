/*
  Warnings:

  - The `categoria` column on the `Subscriptions` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "Categoria" AS ENUM ('streaming', 'musica', 'videojuegos', 'software', 'almacenamiento', 'hosting', 'noticias', 'deportes', 'telefonia', 'seguridad', 'compras', 'comida', 'creadores', 'transporte', 'seguros', 'hogar', 'formacion', 'otros');

-- AlterTable
ALTER TABLE "Subscriptions" DROP COLUMN "categoria",
ADD COLUMN     "categoria" "Categoria" NOT NULL DEFAULT 'otros';

-- DropEnum
DROP TYPE "Categorias";
