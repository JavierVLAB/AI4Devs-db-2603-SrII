-- AlterTable
ALTER TABLE "employee" ALTER COLUMN "companyId" DROP NOT NULL;

-- AlterForeignKey: al ser companyId nullable, borrar company no debe borrar employees
ALTER TABLE "employee" DROP CONSTRAINT "employee_companyId_fkey";
ALTER TABLE "employee" ADD CONSTRAINT "employee_companyId_fkey"
  FOREIGN KEY ("companyId") REFERENCES "company"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;
