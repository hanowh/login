# Guía de Inicio Rápido: Pantalla de Login con Reloj Analógico

**Rama**: `001-login-reloj-analogico`
**Fecha**: 2026-02-10

## Requisitos Previos

- .NET 8 SDK o superior
- Node.js 18+ y npm
- Editor de código (VS Code, Rider, Visual Studio)

## Configuración Inicial

### 1. Backend (ASP.NET Core + SQLite)

```bash
# Crear proyecto backend
dotnet new web -n backend
cd backend

# Instalar dependencias
dotnet add package Microsoft.EntityFrameworkCore.Sqlite
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
dotnet add package BCrypt.Net-Next

# Crear base de datos (después de configurar DbContext)
dotnet ef migrations add InitialCreate
dotnet ef database update

# Ejecutar servidor (puerto 5000)
dotnet run
```

### 2. Frontend (Vite + React + TypeScript)

```bash
# Crear proyecto frontend
npm create vite@latest frontend -- --template react-ts
cd frontend

# Instalar dependencias
npm install
npm install react-router-dom

# Ejecutar servidor de desarrollo (puerto 5173)
npm run dev
```

## Estructura del Proyecto

```text
login/
├── backend/
│   ├── Program.cs
│   ├── appsettings.json
│   ├── Data/
│   │   ├── AppDbContext.cs
│   │   └── Entities/
│   │       └── User.cs
│   ├── Services/
│   │   ├── IAuthService.cs
│   │   └── AuthService.cs
│   └── DTOs/
│       ├── LoginRequest.cs
│       ├── RegisterRequest.cs
│       └── AuthResponse.cs
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── AnalogClock.tsx
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   └── ClockPage.tsx
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
└── specs/
    └── 001-login-reloj-analogico/
```

## Verificación

### Flujo completo de prueba manual

1. Abrir `http://localhost:5173` en el navegador
2. Verificar que se muestra la pantalla de login
3. Hacer clic en "¿No tienes cuenta? Regístrate"
4. Ingresar email `test@test.com` y contraseña `1234`
5. Verificar redirección automática a pantalla del reloj
6. Verificar que el reloj analógico muestra la hora actual
7. Verificar que la manecilla de segundos se mueve
8. Hacer clic en "Cerrar sesión"
9. Verificar redirección a pantalla de login
10. Iniciar sesión con `test@test.com` / `1234`
11. Verificar acceso al reloj nuevamente

### Verificaciones de seguridad

- Intentar acceder a `http://localhost:5173/` sin sesión
  → DEBE redirigir a login
- Intentar login con credenciales inválidas
  → DEBE mostrar "Credenciales inválidas"
- Intentar registro con contraseña no numérica (ej. "abcd")
  → DEBE rechazar con mensaje de formato
- Intentar registro con contraseña de longitud incorrecta
  (ej. "123") → DEBE rechazar

## Puertos por Defecto

| Servicio | Puerto | URL |
|----------|--------|-----|
| Backend API | 5000 | http://localhost:5000/api |
| Frontend Dev | 5173 | http://localhost:5173 |
