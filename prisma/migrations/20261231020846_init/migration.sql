-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('CLIENTE', 'CAJERO', 'ADMIN');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT,
    "email" TEXT,
    "passwordHash" TEXT,
    "ci" TEXT,
    "celular" TEXT,
    "fechaNacimiento" DATE,
    "rol" "Role" NOT NULL DEFAULT 'CLIENTE',
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Category" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Service" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "precio" DECIMAL(10,2) NOT NULL,
    "imagen" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "categoriaId" INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sale" (
    "numero" SERIAL NOT NULL,
    "fecha" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "cajeroId" INTEGER NOT NULL,
    "clienteId" INTEGER NOT NULL,
    "clienteNombre" TEXT NOT NULL,
    "clienteCi" TEXT,
    "total" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "Sale_pkey" PRIMARY KEY ("numero")
);

-- CreateTable
CREATE TABLE "SaleItem" (
    "id" SERIAL NOT NULL,
    "ventaNumero" INTEGER NOT NULL,
    "servicioId" INTEGER NOT NULL,
    "servicioNombre" TEXT NOT NULL,
    "precioUnitario" DECIMAL(10,2) NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "descuento" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "subtotal" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "SaleItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Shift" (
    "id" SERIAL NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "servicioId" INTEGER NOT NULL,
    "fechaInicio" DATE NOT NULL,
    "fechaFin" DATE NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Shift_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_ci_idx" ON "User"("ci");

-- CreateIndex
CREATE UNIQUE INDEX "Category_nombre_key" ON "Category"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "Service_nombre_key" ON "Service"("nombre");

-- CreateIndex
CREATE INDEX "Service_categoriaId_idx" ON "Service"("categoriaId");

-- CreateIndex
CREATE INDEX "Sale_cajeroId_idx" ON "Sale"("cajeroId");

-- CreateIndex
CREATE INDEX "Sale_clienteId_idx" ON "Sale"("clienteId");

-- CreateIndex
CREATE INDEX "Sale_fecha_idx" ON "Sale"("fecha");

-- CreateIndex
CREATE INDEX "SaleItem_ventaNumero_idx" ON "SaleItem"("ventaNumero");

-- CreateIndex
CREATE INDEX "SaleItem_servicioId_idx" ON "SaleItem"("servicioId");

-- CreateIndex
CREATE INDEX "Shift_usuarioId_idx" ON "Shift"("usuarioId");

-- CreateIndex
CREATE INDEX "Shift_servicioId_idx" ON "Shift"("servicioId");

-- AddForeignKey
ALTER TABLE "Service" ADD CONSTRAINT "Service_categoriaId_fkey" FOREIGN KEY ("categoriaId") REFERENCES "Category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sale" ADD CONSTRAINT "Sale_cajeroId_fkey" FOREIGN KEY ("cajeroId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sale" ADD CONSTRAINT "Sale_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleItem" ADD CONSTRAINT "SaleItem_ventaNumero_fkey" FOREIGN KEY ("ventaNumero") REFERENCES "Sale"("numero") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleItem" ADD CONSTRAINT "SaleItem_servicioId_fkey" FOREIGN KEY ("servicioId") REFERENCES "Service"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Shift" ADD CONSTRAINT "Shift_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Shift" ADD CONSTRAINT "Shift_servicioId_fkey" FOREIGN KEY ("servicioId") REFERENCES "Service"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Restricciones que el esquema de Prisma no puede expresar
ALTER TABLE "Service" ADD CONSTRAINT "Service_precio_check" CHECK ("precio" >= 0);
ALTER TABLE "Sale" ADD CONSTRAINT "Sale_total_check" CHECK ("total" >= 0);
ALTER TABLE "SaleItem" ADD CONSTRAINT "SaleItem_precioUnitario_check" CHECK ("precioUnitario" >= 0);
ALTER TABLE "SaleItem" ADD CONSTRAINT "SaleItem_cantidad_check" CHECK ("cantidad" >= 1);
ALTER TABLE "SaleItem" ADD CONSTRAINT "SaleItem_descuento_check" CHECK ("descuento" BETWEEN 0 AND 100);
ALTER TABLE "SaleItem" ADD CONSTRAINT "SaleItem_subtotal_check" CHECK ("subtotal" >= 0);
ALTER TABLE "Shift" ADD CONSTRAINT "Shift_fechas_check" CHECK ("fechaFin" >= "fechaInicio");
