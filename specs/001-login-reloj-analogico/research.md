# Investigación: Pantalla de Login con Reloj Analógico

**Rama**: `001-login-reloj-analogico`
**Fecha**: 2026-02-10

## Decisiones Tecnológicas

### Backend: ASP.NET Core Minimal API con .NET 8

- **Decisión**: Usar ASP.NET Core con patrón Minimal API
- **Justificación**: Minimal API reduce la ceremonia de código
  para un proyecto pequeño. No se necesitan controladores
  formales para 3-4 endpoints.
- **Alternativas evaluadas**:
  - ASP.NET Core MVC con controladores: descartado por
    exceso de estructura para esta escala
  - ASP.NET Core con FastEndpoints: descartado por añadir
    dependencia innecesaria

### Base de datos: SQLite con Entity Framework Core

- **Decisión**: EF Core con proveedor SQLite
- **Justificación**: SQLite no requiere servidor externo,
  simplifica el despliegue y es suficiente para la escala
  de esta aplicación. EF Core provee migraciones y
  tipado fuerte.
- **Paquete**: `Microsoft.EntityFrameworkCore.Sqlite 9.0.0`
- **Alternativas evaluadas**:
  - Dapper + SQLite directo: descartado; EF Core simplifica
    migraciones y modelo de datos
  - ADO.NET directo: descartado por mayor esfuerzo manual

### Frontend: Vite + React + TypeScript

- **Decisión**: Plantilla `react-ts` de Vite
- **Justificación**: Vite ofrece arranque instantáneo en
  desarrollo (HMR). React + TypeScript es el estándar de
  la industria para SPAs. TypeScript añade seguridad de
  tipos sin complejidad significativa.
- **Alternativas evaluadas**:
  - Vite + Vue: descartado; React tiene mayor ecosistema
  - Vite + Svelte: descartado; menor adopción empresarial

### Autenticación: JWT con Bearer Token

- **Decisión**: JWT almacenado en localStorage, enviado
  como header `Authorization: Bearer <token>`
- **Justificación**: Para una aplicación de esta escala,
  JWT en localStorage es la solución más simple. No
  requiere configuración de cookies httpOnly ni
  protección CSRF.
- **Paquetes backend**:
  - `Microsoft.AspNetCore.Authentication.JwtBearer 9.0.0`
  - `System.IdentityModel.Tokens.Jwt 8.15.0`
- **Alternativas evaluadas**:
  - Cookies httpOnly: más seguro contra XSS pero añade
    complejidad CSRF innecesaria para esta escala
  - Session-based auth: descartado; JWT permite backend
    stateless

### Hash de contraseña: BCrypt

- **Decisión**: BCrypt con factor de trabajo 12
- **Justificación**: BCrypt es el estándar de la industria
  para hash de contraseñas. El factor 12 ofrece balance
  entre seguridad y rendimiento.
- **Paquete**: `BCrypt.Net-Next 4.0.3`
- **Alternativas evaluadas**:
  - ASP.NET Core Identity: descartado; demasiada
    infraestructura para un modelo simple de usuario
  - PBKDF2: válido pero BCrypt es más resistente a
    ataques con GPU

### Enrutamiento frontend: React Router v7

- **Decisión**: React Router v7 con componente
  `ProtectedRoute` para rutas protegidas
- **Justificación**: Patrón estándar para SPAs con
  autenticación. Permite redirección automática a login
  cuando no hay sesión.

### Estilos CSS: CSS Modules

- **Decisión**: CSS Modules (incluido nativamente en Vite)
- **Justificación**: Sin dependencias adicionales, estilos
  con alcance local por componente, sintaxis CSS estándar.
- **Alternativas evaluadas**:
  - Tailwind CSS: más rápido para prototipar pero añade
    dependencia y configuración extra
  - CSS plano: sin alcance local, riesgo de colisiones

### Reloj analógico: SVG

- **Decisión**: Componente React con SVG y `useEffect`
  para actualización cada segundo
- **Justificación**: SVG es declarativo, escalable y se
  integra naturalmente con React. Las manecillas se
  calculan con trigonometría básica.
- **Alternativas evaluadas**:
  - Canvas 2D: más imperativo, menos integrado con React
  - Librería de terceros: innecesario para un reloj simple

## Dependencias Consolidadas

### Backend (NuGet)

| Paquete | Versión | Propósito |
|---------|---------|-----------|
| Microsoft.EntityFrameworkCore.Sqlite | 9.0.0 | ORM + SQLite |
| Microsoft.EntityFrameworkCore.Design | 9.0.0 | Migraciones EF |
| Microsoft.AspNetCore.Authentication.JwtBearer | 9.0.0 | Auth JWT |
| System.IdentityModel.Tokens.Jwt | 8.15.0 | Generación tokens |
| BCrypt.Net-Next | 4.0.3 | Hash contraseñas |

### Frontend (npm)

| Paquete | Propósito |
|---------|-----------|
| react | Librería UI |
| react-dom | Renderizado DOM |
| react-router-dom | Enrutamiento SPA |
| typescript | Tipado estático |
| vite | Bundler y dev server |

## Patrones Clave Identificados

### CORS para desarrollo

El backend DEBE configurar CORS para `http://localhost:5173`
(puerto por defecto de Vite) durante desarrollo, permitiendo
headers de autorización.

### Estructura de respuestas de error

Las respuestas de error de autenticación DEBEN ser genéricas
para no revelar información sobre la existencia de cuentas:
- Login fallido: "Credenciales inválidas" (sin especificar
  si el correo o la contraseña son incorrectos)
- Registro con email existente: "No se pudo completar el
  registro" (sin confirmar que el email ya existe)
