-- Renombra a inglés sin borrar datos: solo RENAME.

ALTER TYPE "Role" RENAME VALUE 'CLIENTE' TO 'CUSTOMER';
ALTER TYPE "Role" RENAME VALUE 'CAJERO' TO 'CASHIER';

ALTER TABLE "User" RENAME COLUMN "nombre" TO "firstName";
ALTER TABLE "User" RENAME COLUMN "apellido" TO "lastName";
ALTER TABLE "User" RENAME COLUMN "ci" TO "nationalId";
ALTER TABLE "User" RENAME COLUMN "celular" TO "phone";
ALTER TABLE "User" RENAME COLUMN "fechaNacimiento" TO "birthDate";
ALTER TABLE "User" RENAME COLUMN "rol" TO "role";
ALTER TABLE "User" RENAME COLUMN "activo" TO "active";

ALTER TABLE "Category" RENAME COLUMN "nombre" TO "name";
ALTER TABLE "Category" RENAME COLUMN "descripcion" TO "description";

ALTER TABLE "Service" RENAME COLUMN "nombre" TO "name";
ALTER TABLE "Service" RENAME COLUMN "descripcion" TO "description";
ALTER TABLE "Service" RENAME COLUMN "precio" TO "price";
ALTER TABLE "Service" RENAME COLUMN "imagen" TO "image";
ALTER TABLE "Service" RENAME COLUMN "activo" TO "active";
ALTER TABLE "Service" RENAME COLUMN "categoriaId" TO "categoryId";

ALTER TABLE "Sale" RENAME COLUMN "numero" TO "number";
ALTER TABLE "Sale" RENAME COLUMN "fecha" TO "date";
ALTER TABLE "Sale" RENAME COLUMN "cajeroId" TO "cashierId";
ALTER TABLE "Sale" RENAME COLUMN "clienteId" TO "customerId";
ALTER TABLE "Sale" RENAME COLUMN "clienteNombre" TO "customerName";
ALTER TABLE "Sale" RENAME COLUMN "clienteCi" TO "customerNationalId";

ALTER TABLE "SaleItem" RENAME COLUMN "ventaNumero" TO "saleNumber";
ALTER TABLE "SaleItem" RENAME COLUMN "servicioId" TO "serviceId";
ALTER TABLE "SaleItem" RENAME COLUMN "servicioNombre" TO "serviceName";
ALTER TABLE "SaleItem" RENAME COLUMN "precioUnitario" TO "unitPrice";
ALTER TABLE "SaleItem" RENAME COLUMN "cantidad" TO "quantity";
ALTER TABLE "SaleItem" RENAME COLUMN "descuento" TO "discount";

ALTER TABLE "Shift" RENAME COLUMN "usuarioId" TO "userId";
ALTER TABLE "Shift" RENAME COLUMN "servicioId" TO "serviceId";
ALTER TABLE "Shift" RENAME COLUMN "fechaInicio" TO "startDate";
ALTER TABLE "Shift" RENAME COLUMN "fechaFin" TO "endDate";

ALTER TABLE "Session" RENAME COLUMN "usuarioId" TO "userId";
ALTER TABLE "Session" RENAME COLUMN "expiraEn" TO "expiresAt";

ALTER TABLE "LoginAttempt" RENAME COLUMN "clave" TO "key";

ALTER INDEX "User_ci_idx" RENAME TO "User_nationalId_idx";
ALTER INDEX "Category_nombre_key" RENAME TO "Category_name_key";
ALTER INDEX "Service_nombre_key" RENAME TO "Service_name_key";
ALTER INDEX "Service_categoriaId_idx" RENAME TO "Service_categoryId_idx";
ALTER INDEX "Sale_cajeroId_idx" RENAME TO "Sale_cashierId_idx";
ALTER INDEX "Sale_clienteId_idx" RENAME TO "Sale_customerId_idx";
ALTER INDEX "Sale_fecha_idx" RENAME TO "Sale_date_idx";
ALTER INDEX "SaleItem_ventaNumero_idx" RENAME TO "SaleItem_saleNumber_idx";
ALTER INDEX "SaleItem_servicioId_idx" RENAME TO "SaleItem_serviceId_idx";
ALTER INDEX "Shift_usuarioId_idx" RENAME TO "Shift_userId_idx";
ALTER INDEX "Shift_servicioId_idx" RENAME TO "Shift_serviceId_idx";
ALTER INDEX "Session_usuarioId_idx" RENAME TO "Session_userId_idx";
ALTER INDEX "LoginAttempt_clave_createdAt_idx" RENAME TO "LoginAttempt_key_createdAt_idx";

ALTER TABLE "Service" RENAME CONSTRAINT "Service_categoriaId_fkey" TO "Service_categoryId_fkey";
ALTER TABLE "Sale" RENAME CONSTRAINT "Sale_cajeroId_fkey" TO "Sale_cashierId_fkey";
ALTER TABLE "Sale" RENAME CONSTRAINT "Sale_clienteId_fkey" TO "Sale_customerId_fkey";
ALTER TABLE "SaleItem" RENAME CONSTRAINT "SaleItem_ventaNumero_fkey" TO "SaleItem_saleNumber_fkey";
ALTER TABLE "SaleItem" RENAME CONSTRAINT "SaleItem_servicioId_fkey" TO "SaleItem_serviceId_fkey";
ALTER TABLE "Shift" RENAME CONSTRAINT "Shift_usuarioId_fkey" TO "Shift_userId_fkey";
ALTER TABLE "Shift" RENAME CONSTRAINT "Shift_servicioId_fkey" TO "Shift_serviceId_fkey";
ALTER TABLE "Session" RENAME CONSTRAINT "Session_usuarioId_fkey" TO "Session_userId_fkey";
ALTER TABLE "Service" RENAME CONSTRAINT "Service_precio_check" TO "Service_price_check";
ALTER TABLE "SaleItem" RENAME CONSTRAINT "SaleItem_precioUnitario_check" TO "SaleItem_unitPrice_check";
ALTER TABLE "SaleItem" RENAME CONSTRAINT "SaleItem_cantidad_check" TO "SaleItem_quantity_check";
ALTER TABLE "SaleItem" RENAME CONSTRAINT "SaleItem_descuento_check" TO "SaleItem_discount_check";
ALTER TABLE "Shift" RENAME CONSTRAINT "Shift_fechas_check" TO "Shift_dates_check";
