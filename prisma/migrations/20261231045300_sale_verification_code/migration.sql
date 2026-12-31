-- AlterTable
ALTER TABLE "Sale" ADD COLUMN     "verificationCode" UUID NOT NULL DEFAULT gen_random_uuid();

-- CreateIndex
CREATE UNIQUE INDEX "Sale_verificationCode_key" ON "Sale"("verificationCode");

