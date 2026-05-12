# Resumen de Tareas - Implementación de Schema Prisma para LTI

## Contexto
Sistema de gestión de procesos de selección (LTI - Learning & Talent Interview) para empresas. Objetivo: convertir ERD en schema Prisma normalizado a 3NF, con índices optimizados, migraciones SQL y verificación contra PostgreSQL local.

## Tareas a Implementar (en orden):

### 1. Análisis inicial
- ✅ Analizar la BBDD actual en `backend/prisma/schema.prisma`
- ✅ Extraer tablas existentes, relaciones actuales y deficiencias de normalización/índices

### 2. Diseño del nuevo schema
- ✅ Convertir ERD proporcionado en schema Prisma 3NF
- ✅ Incluir relaciones correctas (1:1, 1:N, N:N)
- ✅ Separar datos atómicos (ej: Address como tabla propia si necesario)
- ✅ Validaciones a nivel de schema (@db, @unique, @default)
- ✅ Primary keys y foreign keys explícitas

### 3. Aplicar buenas prácticas
- ✅ Índices en columnas FK y búsquedas frecuentes
- ✅ Índices compuestos (ej: company_id + status)
- ✅ Timestamps (createdAt, updatedAt) para auditoría
- ✅ Soft deletes si aplica (deletedAt)
- ✅ Constraints (CHECK para salary_min < salary_max)

### 4. Generar migración
- ✅ Ejecutar: `npx prisma migrate dev --name init_lti_schema`
- ✅ Revisar SQL generado en `prisma/migrations`
- ✅ SQL gestionado por Prisma en `backend/prisma/migrations/20260511164545_init_lti_schema/`

### 5. Verificar contra BBDD real
- ✅ Levantar PostgreSQL en Docker con configuración específica
- ✅ Conectar BBDD a Claude Code vía MCP
- ✅ Ejecutar migración: `npx prisma migrate deploy`
- ✅ Verificar tablas creadas y columnas

### 6. Insertar datos de prueba
- ✅ Crear seed script `prisma/seed.ts`
- ✅ Insertar: 2 empresas, 5 empleados, 3 posiciones, 2 flujos de entrevista, 4 candidatos, 3 aplicaciones, 4 entrevistas

### 7. Validar queries complejas
- ✅ Ejecutar 3 queries SQL específicas para validar datos
- ✅ Verificar que devuelvan resultados esperados

### 8. Verificar índices
- ✅ Obtener listado de índices creados
- ✅ Explicar cada uno

### 9. Generar prompts-iniciales.md
- ✅ Crear `prompts/prompts-iniciales.md`
- ✅ Documentar prompts usados para schema, migración, verificación, índices y seed

### 10. Revisión final
- ✅ Verificar checklist de archivos actualizados y datos insertados

## Criterios de aceptación
- ✅ Schema normalizado a 3NF sin redundancias
- ✅ Todas las relaciones implementadas correctamente
- ✅ Índices en FK y búsquedas frecuentes
- ✅ Migración SQL ejecutada sin errores
- ✅ Datos de prueba insertados
- ✅ Queries de validación con resultados
- ✅ Prompts documentados
- ✅ PR creado

## Notas importantes
- Revisar SQL generado antes de ejecutar migración
- Usar credenciales seguras en producción
- Resolver errores de migración con `npx prisma migrate resolve`