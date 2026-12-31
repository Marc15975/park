-- CreateEnum
CREATE TYPE "SaleChannel" AS ENUM ('COUNTER', 'ONLINE');

-- AlterTable
ALTER TABLE "Sale" ADD COLUMN     "channel" "SaleChannel" NOT NULL DEFAULT 'COUNTER',
ALTER COLUMN "cashierId" DROP NOT NULL;


-- En caja siempre hay cajero; en línea, nunca.
ALTER TABLE "Sale" ADD CONSTRAINT "Sale_channel_cashier_check"
  CHECK (("channel" = 'COUNTER') = ("cashierId" IS NOT NULL));
