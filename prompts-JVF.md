# Prompts - LTI DB Exercise

# Agente
Github Copilot 

## Prompt 

## Contexto
Estamos construyendo un sistema de gestión de procesos de selección (LTI - Learning & Talent Interview). 
El sistema debe permitir a empresas gestionar posiciones abiertas, candidatos, procesos de entrevista y seguimiento completo del flujo de reclutamiento.

## Misión
Convertir el ERD proporcionado en un schema Prisma normalizado a 3NF con índices optimizados, generar migraciones SQL y verificar todo contra una BBDD PostgreSQL local.

## Pasos a ejecutar (en orden):

### 1. Análisis inicial
Primero, analiza la BBDD actual en el repositorio (backend/prisma/schema.prisma). Extrae:
- Las tablas existentes
- Las relaciones actuales
- Las deficiencias de normalización o índices faltantes

### 2. Diseño del nuevo schema
Convierte el ERD en un schema Prisma que:
- Cumpla 3NF (normalización completa)
- Incluya relaciones correctas (1:1, 1:N, N:N)
- Separe datos atómicos (ej: Address como tabla propia si es necesario)
- Incluya validaciones a nivel de schema (@db, @unique, @default)
- Marque primary keys y foreign keys explícitamente

El ERD a implementar:
COMPANY {
id Int @id @default(autoincrement())
name String @unique
}
EMPLOYEE {
id Int @id
company_id Int (FK)
name String
email String @unique
role String
is_active Boolean
}
POSITION {
id Int @id
company_id Int (FK)
interview_flow_id Int (FK)
title String
description Text
status String (enum: OPEN, CLOSED, DRAFT)
is_visible Boolean
location String
job_description Text
requirements Text
responsibilities Text
salary_min Decimal
salary_max Decimal
employment_type String (enum: FULL_TIME, PART_TIME, CONTRACT)
benefits Text
company_description Text
application_deadline DateTime
contact_info String
}
INTERVIEW_FLOW {
id Int @id
description String
}
INTERVIEW_STEP {
id Int @id
interview_flow_id Int (FK)
interview_type_id Int (FK)
name String
order_index Int
}
INTERVIEW_TYPE {
id Int @id
name String
description Text
}
CANDIDATE {
id Int @id
firstName String
lastName String
email String @unique
phone String
address String (considerar separar en tabla Address)
}
APPLICATION {
id Int @id
position_id Int (FK)
candidate_id Int (FK)
application_date DateTime
status String (enum: SUBMITTED, REVIEWING, REJECTED, OFFER_EXTENDED, ACCEPTED)
notes Text
}
INTERVIEW {
id Int @id
application_id Int (FK)
interview_step_id Int (FK)
employee_id Int (FK)
interview_date DateTime
result String (enum: PASS, FAIL, PENDING)
score Int
notes Text
}

Relaciones:
- COMPANY 1:N EMPLOYEE
- COMPANY 1:N POSITION
- POSITION 1:1 INTERVIEW_FLOW
- INTERVIEW_FLOW 1:N INTERVIEW_STEP
- INTERVIEW_STEP 1:1 INTERVIEW_TYPE
- POSITION 1:N APPLICATION
- CANDIDATE 1:N APPLICATION
- APPLICATION 1:N INTERVIEW
- INTERVIEW 1:1 INTERVIEW_STEP
- EMPLOYEE 1:N INTERVIEW

### 3. Aplicar buenas prácticas
Para cada tabla, añade:
- Índices en columnas de FK
- Índices en columnas frecuentemente buscadas (email, status)
- Índices compuestos donde sea beneficioso (company_id + status en POSITION, p.ej.)
- Timestamps (createdAt, updatedAt) para auditoría
- Soft deletes si aplica (deletedAt)
- Validaciones de constraints (CHECK para salary_min < salary_max, etc.)

### 4. Generar migración
Una vez confirmado el schema:
- Ejecuta: `npx prisma migrate dev --name init_lti_schema`
- Revisa el SQL generado en prisma/migrations
- Copia ese SQL a `backend/prisma/migrations/001_lti_schema.sql`

### 5. Verificar contra BBDD real
- Levanta PostgreSQL en Docker: 
```bash
  docker run --name lti-pg \
    -e POSTGRES_PASSWORD=devpass \
    -e POSTGRES_USER=dev \
    -e POSTGRES_DB=lti_dev \
    -p 5432:5432 \
    -d postgres:18
```
- Conecta la BBDD a Claude Code vía MCP:
```bash
  claude mcp add --transport stdio db -- npx -y @bytebase/dbhub \
    --dsn "postgres://dev:devpass@localhost:5432/lti_dev?sslmode=disable"
```
- Ejecuta la migración: `npx prisma migrate deploy`
- Verifica: "Dame todas las tablas creadas y sus columnas"

### 6. Insertar datos de prueba
Crea un seed script (prisma/seed.ts) que inserte:
- 2 empresas
- 5 empleados (2 por empresa + 1 sin asignar)
- 3 posiciones (OPEN, CLOSED, DRAFT)
- 2 flujos de entrevista (3 pasos c/u)
- 4 candidatos
- 3 aplicaciones
- 4 entrevistas

### 7. Validar queries complejas
Ejecuta estas queries y verifica que devuelven datos:
```sql
-- Candidatos por posición con estado de aplicación
SELECT c.firstName, c.lastName, p.title, a.status
FROM candidate c
JOIN application a ON c.id = a.candidate_id
JOIN position p ON a.position_id = p.id
ORDER BY p.title, a.application_date DESC;

-- Entrevistas pendientes por empresa
SELECT e.name, pos.title, c.firstName, c.lastName, ist.name as step_name
FROM interview i
JOIN interview_step ist ON i.interview_step_id = ist.id
JOIN employee e ON i.employee_id = e.id
JOIN application app ON i.application_id = app.id
JOIN candidate c ON app.candidate_id = c.id
JOIN position pos ON app.position_id = pos.id
WHERE i.result = 'PENDING'
ORDER BY i.interview_date;

-- Posiciones con más aplicaciones
SELECT p.title, COUNT(a.id) as application_count
FROM position p
LEFT JOIN application a ON p.id = a.position_id
GROUP BY p.id, p.title
ORDER BY application_count DESC;
```

### 8. Verificar índices
Ejecuta: "Dame el listado de índices creados y explica cada uno"

### 9. Generar prompts-iniciales.md
Crea el archivo `prompts/prompts-iniciales.md` con los prompts que usaste para:
- Diseñar el schema
- Generar la migración
- Verificar normalización
- Crear índices
- Insertar datos de prueba

Formato:
```markdown
# Prompts Iniciales - LTI DB Exercise

## Prompt 1: Diseño de Schema
[Copia aquí el prompt usado para generar el schema Prisma]

## Prompt 2: Generación de Migración
[Copia aquí el prompt para generar la migración SQL]

## Prompt 3: Verificación y Validación
[Copia aquí los prompts de verificación]
```

### 10. Revisión final
Antes de hacer commit:
- ✅ Schema Prisma en `backend/prisma/schema.prisma` actualizado
- ✅ Migración SQL en `backend/prisma/migrations/` generada
- ✅ Datos de prueba insertados
- ✅ Queries de validación ejecutadas correctamente
- ✅ Índices creados y verificados
- ✅ Archivo `prompts/prompts-iniciales.md` completado

### 11. Entregar
```bash
git checkout -b db-iniciales
git add backend/prisma/ prompts/prompts-iniciales.md
git commit -m "feat: LTI database schema with 3NF normalization and indexes"
git push origin db-iniciales
# Crear Pull Request en GitHub
```

## Criterios de aceptación
- [ ] Schema normalizado a 3NF sin redundancias
- [ ] Todas las relaciones implementadas correctamente
- [ ] Índices creados en columnas de FK y búsquedas frecuentes
- [ ] Migración SQL ejecutada sin errores
- [ ] Datos de prueba insertados
- [ ] Queries de validación devuelven resultados esperados
- [ ] Prompts documentados en prompts-iniciales.md
- [ ] PR creado y listo para revisión

## Notas importantes
- Lee SIEMPRE el SQL generado antes de ejecutarlo en migración
- Para datos sensibles en producción: nunca uses credenciales en DSN visible
- Usa --readonly en MCP para BBDD de staging/prod
- Si hay errores de migración: `npx prisma migrate resolve` para limpiar


por favor, crea primero un archivo resumen con las tareas a implementar antes de hacer todo

# Continuación

despues del primer prompt le he dicho que vamos haciendo los pasos poco a poco que estan descritos en el archivo resumen-tareas.md

tuve algunos problemas ejecutando los comandos npx



# Resumen de lo realizado

Hemos completado la **implementación del schema de base de datos para el sistema LTI (Learning & Talent Interview)** desde cero:

### 1. **Diseño del Schema Prisma normalizado a 3NF**
Creamos un schema con 12 tablas interconectadas:
- **Company** - Empresas
- **Employee** - Empleados (con companyId nullable para empleados sin asignar)
- **Position** - Posiciones abiertas
- **InterviewFlow** - Flujos de entrevista (con 2+ pasos)
- **InterviewStep** - Pasos dentro de flujos
- **InterviewType** - Tipos de entrevista (técnica, conductual, HR)
- **Candidate** - Candidatos con educación, experiencia, CV
- **Application** - Aplicaciones de candidatos a posiciones
- **Interview** - Entrevistas realizadas
- Plus: **Education**, **WorkExperience**, **Resume** para detalles de candidatos

### 2. **Migraciones SQL generadas y aplicadas**
- ✅ 2 migraciones ejecutadas sin errores
- ✅ SQL generado automáticamente por Prisma
- ✅ Tablas creadas en PostgreSQL local

### 3. **Índices optimizados**
- Índices en todas las FK (foreign keys)
- Índices en búsquedas frecuentes (email, status)
- Índices compuestos (company_id + status en positions)
- ~30 índices en total para optimizar queries

### 4. **Enums para estados controlados**
- PositionStatus: OPEN, CLOSED, DRAFT
- EmploymentType: FULL_TIME, PART_TIME, CONTRACT
- ApplicationStatus: SUBMITTED, REVIEWING, REJECTED, OFFER_EXTENDED, ACCEPTED
- InterviewResult: PASS, FAIL, PENDING

### 5. **Datos de prueba insertados**
- 2 empresas (TechCorp, InnovateInc)
- 5 empleados (4 asignados + 1 sin empresa)
- 3 posiciones en diferentes estados
- 2 flujos de entrevista con 3 y 2 pasos respectivamente
- 4 candidatos con educación y experiencia laboral
- 3 aplicaciones
- 4 entrevistas en diferentes etapas

### 6. **Validación completa**
- ✅ Query 1: Candidatos por posición → devolvió resultados
- ✅ Query 2: Entrevistas pendientes → devolvió resultados
- ✅ Query 3: Posiciones con más aplicaciones → devolvió resultados
- ✅ Query 4: Listado de índices → 30+ índices verificados

### 7. **Documentación**
- schema.prisma - Schema completo
- seed.ts - Script de datos
- prompts-iniciales.md - Documentación de prompts usados
- VALIDACION_RESULTADOS.md - Resultados completos de validación

### 8. **Características implementadas**
- Timestamps (createdAt, updatedAt) en todas las tablas
- Relaciones correctas con cascadas de eliminación
- Validaciones a nivel de BD (UNIQUE constraints)
- Enums tipo-seguros en TypeScript


