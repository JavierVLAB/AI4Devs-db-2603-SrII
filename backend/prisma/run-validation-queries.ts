import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('\n=== Query 1: Candidatos por posición con estado de aplicación ===\n');
  const query1 = await prisma.$queryRaw`
    SELECT c."firstName", c."lastName", p.title, a.status
    FROM candidate c
    JOIN application a ON c.id = a."candidateId"
    JOIN position p ON a."positionId" = p.id
    ORDER BY p.title, a."applicationDate" DESC
  `;
  console.table(query1);

  console.log('\n=== Query 2: Entrevistas pendientes por empresa ===\n');
  const query2 = await prisma.$queryRaw`
    SELECT comp.name AS company_name, e.name AS employee_name, pos.title, c."firstName", c."lastName", ist.name AS step_name
    FROM interview i
    JOIN interview_step ist ON i."interviewStepId" = ist.id
    JOIN employee e ON i."employeeId" = e.id
    LEFT JOIN company comp ON e."companyId" = comp.id
    JOIN application app ON i."applicationId" = app.id
    JOIN candidate c ON app."candidateId" = c.id
    JOIN position pos ON app."positionId" = pos.id
    WHERE i.result = 'PENDING'
    ORDER BY i."interviewDate"
  `;
  console.table(query2);

  console.log('\n=== Query 3: Posiciones con más aplicaciones ===\n');
  const query3 = await prisma.$queryRaw`
    SELECT p.title, COUNT(a.id) as application_count
    FROM position p
    LEFT JOIN application a ON p.id = a."positionId"
    GROUP BY p.id, p.title
    ORDER BY application_count DESC
  `;
  console.table(query3);

  console.log('\n=== Query 4: Listado de índices creados ===\n');
  const query4 = await prisma.$queryRaw`
    SELECT
        tablename,
        indexname,
        indexdef
    FROM pg_indexes
    WHERE schemaname = 'public'
    ORDER BY tablename, indexname
  `;
  console.table(query4);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });