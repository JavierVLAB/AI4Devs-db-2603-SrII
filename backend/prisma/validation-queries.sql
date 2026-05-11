-- Query 1: Candidatos por posición con estado de aplicación
SELECT c.firstName, c.lastName, p.title, a.status
FROM candidate c
JOIN application a ON c.id = a.candidate_id
JOIN position p ON a.position_id = p.id
ORDER BY p.title, a.application_date DESC;

-- Query 2: Entrevistas pendientes por empresa
SELECT e.name, pos.title, c.firstName, c.lastName, ist.name as step_name
FROM interview i
JOIN interview_step ist ON i.interview_step_id = ist.id
JOIN employee e ON i.employee_id = e.id
JOIN application app ON i.application_id = app.id
JOIN candidate c ON app.candidate_id = c.id
JOIN position pos ON app.position_id = pos.id
WHERE i.result = 'PENDING'
ORDER BY i.interview_date;

-- Query 3: Posiciones con más aplicaciones
SELECT p.title, COUNT(a.id) as application_count
FROM position p
LEFT JOIN application a ON p.id = a.position_id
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