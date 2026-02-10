# Plan de Implementación: Pantalla de Login con Reloj Analógico

**Rama**: `001-login-reloj-analogico` | **Fecha**: 2026-02-10 | **Spec**: [spec.md](spec.md)
**Entrada**: Especificación desde `/specs/001-login-reloj-analogico/spec.md`

## Resumen

Implementar una aplicación web con pantalla de login,
registro de usuarios y visualización de un reloj analógico.
El backend usa ASP.NET Core Minimal API con SQLite para
persistencia y JWT para autenticación. El frontend usa
Vite + React + TypeScript con enrutamiento protegido y
un componente SVG para el reloj analógico.

## Contexto Técnico

**Lenguaje/Versión**: C# / .NET 8, TypeScript 5.x
**Dependencias principales**:
- Backend: EF Core SQLite, JWT Bearer, BCrypt.Net
- Frontend: React 18, React Router v7, Vite 5
**Almacenamiento**: SQLite (archivo `app.db`)
**Testing**: dotnet test (backend), Vitest (frontend)
**Plataforma objetivo**: Navegador web (SPA) + servidor local
**Tipo de proyecto**: Aplicación web (backend + frontend)
**Objetivos de rendimiento**: Respuesta de login < 1s,
reloj actualizado cada segundo sin lag perceptible
**Restricciones**: Contraseña de exactamente 4 dígitos
numéricos, sin verificación de email
**Escala/Alcance**: Aplicación de usuario individual,
3 pantallas (login, registro, reloj)

## Verificación Constitucional

*GATE: Verificado antes de Fase 0. Re-verificar tras Fase 1.*

| Principio | Estado | Notas |
|-----------|--------|-------|
| I. Idioma Español | CUMPLE | Todos los artefactos generados están en español |
| II. Claridad Documental | CUMPLE | Requisitos verificables, sin ambigüedades pendientes |
| III. Simplicidad | CUMPLE | Stack mínimo, sin abstracciones innecesarias |

**Verificación post-diseño**:
- Modelo de datos: 1 tabla, sin ORM complejo → CUMPLE Principio III
- API: 4 endpoints REST mínimos → CUMPLE Principio III
- Frontend: 3 páginas, sin estado global complejo → CUMPLE Principio III

## Estructura del Proyecto

### Documentación (esta funcionalidad)

```text
specs/001-login-reloj-analogico/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── api.md
└── tasks.md (pendiente - generado por /speckit.tasks)
```

### Código Fuente (raíz del repositorio)

```text
backend/
├── Program.cs
├── appsettings.json
├── backend.csproj
├── Data/
│   ├── AppDbContext.cs
│   └── Entities/
│       └── User.cs
├── Services/
│   ├── IAuthService.cs
│   └── AuthService.cs
└── DTOs/
    ├── LoginRequest.cs
    ├── RegisterRequest.cs
    └── AuthResponse.cs

frontend/
├── src/
│   ├── components/
│   │   ├── ProtectedRoute.tsx
│   │   └── AnalogClock.tsx
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   └── ClockPage.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── services/
│   │   └── api.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── App.module.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

**Decisión de estructura**: Aplicación web con separación
backend/frontend. El backend es una API REST independiente y
el frontend es una SPA que consume esa API. Esta separación
permite desarrollo independiente de cada capa y alinea con
la elección de Vite (servidor de desarrollo separado).

## Seguimiento de Complejidad

No se detectan violaciones constitucionales que requieran
justificación. La arquitectura es la más simple posible
para los requisitos definidos.
