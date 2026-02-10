# login Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-02-10

## Active Technologies

- **Backend**: C# / .NET 8, ASP.NET Core Minimal API
- **Frontend**: TypeScript, React 18, Vite 5
- **Base de datos**: SQLite (EF Core)
- **Autenticación**: JWT Bearer + BCrypt

## Project Structure

```text
backend/
├── Program.cs
├── appsettings.json
├── Data/
│   ├── AppDbContext.cs
│   └── Entities/User.cs
├── Services/
│   ├── IAuthService.cs
│   └── AuthService.cs
└── DTOs/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── contexts/
│   ├── services/
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## Commands

```bash
# Backend
cd backend && dotnet run              # Servidor en :5000
cd backend && dotnet ef database update # Migraciones

# Frontend
cd frontend && npm run dev            # Dev server en :5173
cd frontend && npm run build          # Build producción
```

## Code Style

- C#: Convenciones estándar de .NET (PascalCase)
- TypeScript/React: Componentes funcionales, hooks
- CSS: CSS Modules

## Recent Changes

- 001-login-reloj-analogico: Login, registro, reloj analógico

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
