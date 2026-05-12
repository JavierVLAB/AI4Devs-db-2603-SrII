-- Query 1: Candidatos por posición con estado de aplicación
SELECT c."firstName", c."lastName", p.title, a.status
FROM candidate c
JOIN application a ON c.id = a."candidateId"
JOIN position p ON a."positionId" = p.id
ORDER BY p.title, a."applicationDate" DESC;

-- Query 2: Entrevistas pendientes por empresa
SELECT comp.name AS company_name, e.name AS employee_name, pos.title, c."firstName", c."lastName", ist.name AS step_name
FROM interview i
JOIN interview_step ist ON i."interviewStepId" = ist.id
JOIN employee e ON i."employeeId" = e.id
LEFT JOIN company comp ON e."companyId" = comp.id
JOIN application app ON i."applicationId" = app.id
JOIN candidate c ON app."candidateId" = c.id
JOIN position pos ON app."positionId" = pos.id
WHERE i.result = 'PENDING'
ORDER BY i."interviewDate";

-- Query 3: Posiciones con más aplicaciones
SELECT p.title, COUNT(a.id) as application_count
FROM position p
LEFT JOIN application a ON p.id = a."positionId"
GROUP BY p.id, p.title
ORDER BY application_count DESC;

-- Query 4: Listar todos los índices creados
SELECT
    schemaname,
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
ORDER BY tablename, indexname;