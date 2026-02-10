# Tareas: Pantalla de Login con Reloj Analógico

**Entrada**: Documentos de diseño en `/specs/001-login-reloj-analogico/`
**Prerrequisitos**: plan.md (requerido), spec.md (requerido), research.md, data-model.md, contracts/

**Tests**: No se solicitaron tests explícitamente en la especificación. Se omiten tareas de testing.

**Organización**: Tareas agrupadas por historia de usuario para permitir implementación y prueba independiente de cada historia.

## Formato: `[ID] [P?] [Historia?] Descripción`

- **[P]**: Puede ejecutarse en paralelo (archivos distintos, sin dependencias)
- **[Historia]**: Historia de usuario a la que pertenece (US1, US2, US3, US4)
- Rutas exactas incluidas en cada descripción

## Convenciones de Rutas

- **Backend**: `backend/` en la raíz del repositorio
- **Frontend**: `frontend/src/` en la raíz del repositorio

---

## Fase 1: Configuración Inicial

**Propósito**: Inicialización de proyectos y estructura base

- [x] T001 Crear proyecto backend con `dotnet new web -n backend` e instalar paquetes NuGet (Microsoft.EntityFrameworkCore.Sqlite 9.0.0, Microsoft.EntityFrameworkCore.Design 9.0.0, Microsoft.AspNetCore.Authentication.JwtBearer 9.0.0, BCrypt.Net-Next 4.0.3) en backend/backend.csproj
- [x] T002 [P] Crear proyecto frontend con `npm create vite@latest frontend -- --template react-ts` e instalar dependencia `react-router-dom` en frontend/
- [x] T003 [P] Configurar backend/appsettings.json con cadena de conexión SQLite (`Data Source=app.db`), configuración JWT (Key, Issuer, Audience, ExpiryInMinutes: 60) y logging

---

## Fase 2: Infraestructura Base (Prerrequisitos Bloqueantes)

**Propósito**: Infraestructura compartida que DEBE completarse antes de cualquier historia de usuario

**CRITICO**: No se puede iniciar trabajo en historias de usuario hasta completar esta fase

- [x] T004 Crear entidad User (Id, Email, PasswordHash, CreatedAt) en backend/Data/Entities/User.cs con restricciones: Email único y obligatorio (max 255), PasswordHash obligatorio, CreatedAt con default UTC
- [x] T005 Crear AppDbContext con DbSet<User> y configuración de modelo (PK, índice único en Email) en backend/Data/AppDbContext.cs
- [x] T006 [P] Crear DTOs: LoginRequest (Email, Password), RegisterRequest (Email, Password con validación regex `^\d{4}$`), AuthResponse (Token, Email, Message) en backend/DTOs/LoginRequest.cs, backend/DTOs/RegisterRequest.cs, backend/DTOs/AuthResponse.cs
- [x] T007 Crear interfaz IAuthService con métodos LoginAsync, RegisterAsync y servicio AuthService con lógica de hash BCrypt (factor 12), verificación de contraseña y generación de JWT en backend/Services/IAuthService.cs y backend/Services/AuthService.cs
- [x] T008 Configurar backend/Program.cs: registrar DbContext con SQLite, configurar autenticación JWT Bearer, configurar CORS para `http://localhost:5173` (AllowAnyHeader, AllowAnyMethod, AllowCredentials), registrar AuthService en DI, configurar middleware en orden correcto (CORS → Authentication → Authorization)
- [x] T009 Ejecutar migración inicial de EF Core (`dotnet ef migrations add InitialCreate` y `dotnet ef database update`) en backend/
- [x] T010 [P] Crear módulo cliente API con funciones login(email, password), register(email, password), verify(token) y logout(token) que llamen a `http://localhost:5000/api/auth/*` con headers apropiados en frontend/src/services/api.ts
- [x] T011 [P] Crear AuthContext y AuthProvider con estado (isAuthenticated, user, token), funciones login/logout, y persistencia en localStorage. Incluir hook useAuth en frontend/src/contexts/AuthContext.tsx
- [x] T012 [P] Crear componente ProtectedRoute que verifique isAuthenticated del AuthContext y redirija a /login con Navigate si no hay sesión en frontend/src/components/ProtectedRoute.tsx
- [x] T013 Configurar frontend/src/App.tsx con BrowserRouter, AuthProvider, y rutas: /login (LoginPage), /register (RegisterPage), / (ClockPage protegida con ProtectedRoute). Actualizar frontend/src/main.tsx para renderizar App
- [x] T014 [P] Configurar frontend/vite.config.ts con server.port 5173 y proxy opcional para /api hacia localhost:5000

**Checkpoint**: Infraestructura lista — puede comenzar la implementación de historias de usuario

---

## Fase 3: Historia de Usuario 1 — Inicio de Sesión (Prioridad: P1) MVP

**Objetivo**: El usuario puede ingresar credenciales (email + contraseña) y acceder al sistema

**Prueba independiente**: Ingresar credenciales válidas y verificar acceso; ingresar credenciales inválidas y verificar mensaje de error genérico

### Implementación de Historia de Usuario 1

- [x] T015 [US1] Añadir endpoint POST /api/auth/login en backend/Program.cs que reciba LoginRequest, llame a AuthService.LoginAsync, y devuelva AuthResponse con token (200) o mensaje de error genérico "Credenciales inválidas" (401). Incluir validación de campos vacíos (400)
- [x] T016 [US1] Añadir endpoint GET /api/auth/verify en backend/Program.cs con [Authorize] que devuelva el email del usuario autenticado (200) o 401 si el token es inválido. Usado por el frontend para verificar sesión al cargar
- [x] T017 [US1] Crear LoginPage con formulario (campos email y contraseña, botón "Ingresar", enlace "¿No tienes cuenta? Regístrate" hacia /register) en frontend/src/pages/LoginPage.tsx. Incluir validación de campos vacíos del lado del cliente, llamada a API de login, almacenamiento de token vía AuthContext, y redirección a / tras éxito. Mostrar errores genéricos del servidor
- [x] T018 [US1] Crear estilos para LoginPage en frontend/src/pages/LoginPage.module.css con diseño centrado, formulario con campos apilados, botón de submit, enlace de navegación y área de mensajes de error

**Checkpoint**: El login funciona de forma independiente. Se puede verificar ingresando credenciales válidas/inválidas

---

## Fase 4: Historia de Usuario 2 — Reloj Analógico (Prioridad: P2)

**Objetivo**: El usuario autenticado ve un reloj analógico circular con manecillas de hora, minuto y segundo que se actualiza en tiempo real

**Prueba independiente**: Tras iniciar sesión, verificar que el reloj muestra la hora correcta y las manecillas se mueven cada segundo

### Implementación de Historia de Usuario 2

- [x] T019 [US2] Crear componente AnalogClock con SVG en frontend/src/components/AnalogClock.tsx: esfera circular, 12 marcadores de hora, manecillas de hora/minuto/segundo calculadas con trigonometría, useEffect con setInterval cada 1000ms para actualizar, cleanup del intervalo en unmount. Manecilla de segundos en rojo, hora gruesa (4px), minuto media (3px), segundo fina (1px)
- [x] T020 [US2] Crear ClockPage que muestre el componente AnalogClock centrado en pantalla en frontend/src/pages/ClockPage.tsx. Incluir nombre/email del usuario autenticado y botón "Cerrar sesión" (funcionalidad de logout se implementa en US4, por ahora solo mostrar el botón sin acción)
- [x] T021 [US2] Crear estilos para ClockPage y AnalogClock en frontend/src/pages/ClockPage.module.css y frontend/src/components/AnalogClock.module.css con diseño centrado y reloj responsivo

**Checkpoint**: Login + Reloj funcionan. Se puede iniciar sesión y ver el reloj con la hora correcta actualizándose en tiempo real

---

## Fase 5: Historia de Usuario 3 — Registro de Usuario (Prioridad: P2)

**Objetivo**: Un usuario nuevo puede registrarse con email y contraseña de 4 dígitos numéricos e iniciar sesión automáticamente

**Prueba independiente**: Acceder a pantalla de registro, ingresar email válido y contraseña de 4 dígitos, verificar creación de cuenta y redirección automática al reloj

### Implementación de Historia de Usuario 3

- [x] T022 [US3] Añadir endpoint POST /api/auth/register en backend/Program.cs que reciba RegisterRequest, valide formato de contraseña (regex `^\d{4}$`), valide formato de email, verifique unicidad de email, llame a AuthService.RegisterAsync, y devuelva AuthResponse con token para login automático (200), error de validación (400) o error genérico si email duplicado (409 con mensaje "No se pudo completar el registro")
- [x] T023 [US3] Crear RegisterPage con formulario (campos email y contraseña, indicación "4 dígitos numéricos", botón "Registrarse", enlace "¿Ya tienes cuenta? Inicia sesión" hacia /login) en frontend/src/pages/RegisterPage.tsx. Incluir validación del lado del cliente (campos vacíos, formato email, contraseña exactamente 4 dígitos numéricos), llamada a API de registro, almacenamiento de token vía AuthContext, y redirección automática a / tras éxito
- [x] T024 [US3] Crear estilos para RegisterPage en frontend/src/pages/RegisterPage.module.css con diseño consistente con LoginPage

**Checkpoint**: Login + Registro + Reloj funcionan. Flujo completo: registrarse → ver reloj → cerrar sesión → iniciar sesión

---

## Fase 6: Historia de Usuario 4 — Cierre de Sesión (Prioridad: P3)

**Objetivo**: El usuario puede cerrar su sesión desde la pantalla del reloj y ser redirigido al login

**Prueba independiente**: Estando en la pantalla del reloj, presionar "Cerrar sesión" y verificar redirección a login. Intentar acceder al reloj sin sesión y verificar redirección

### Implementación de Historia de Usuario 4

- [x] T025 [US4] Añadir endpoint POST /api/auth/logout en backend/Program.cs con [Authorize] que devuelva mensaje "Sesión cerrada" (200). Con JWT stateless el logout es principalmente del lado del cliente
- [x] T026 [US4] Conectar botón "Cerrar sesión" en ClockPage: al presionar, llamar a API logout, invocar logout del AuthContext (eliminar token de localStorage, limpiar estado), y redirigir a /login en frontend/src/pages/ClockPage.tsx

**Checkpoint**: Todas las historias de usuario funcionan de forma independiente

---

## Fase 7: Pulido y Aspectos Transversales

**Propósito**: Mejoras que afectan a múltiples historias de usuario

- [x] T027 [P] Verificar que al cargar la aplicación se llame a GET /api/auth/verify para restaurar sesión si hay token en localStorage. Implementar en AuthContext (useEffect en mount) en frontend/src/contexts/AuthContext.tsx
- [x] T028 [P] Añadir estilos globales base (reset CSS, fuente, colores) en frontend/src/index.css
- [x] T029 Ejecutar validación completa según quickstart.md: flujo de registro → reloj → logout → login → reloj. Verificar todos los escenarios de error (campos vacíos, contraseña no numérica, email duplicado, credenciales inválidas, acceso sin sesión)

---

## Dependencias y Orden de Ejecución

### Dependencias entre Fases

- **Configuración (Fase 1)**: Sin dependencias — puede comenzar inmediatamente
- **Infraestructura (Fase 2)**: Depende de Fase 1 — BLOQUEA todas las historias
- **Historias de Usuario (Fases 3-6)**: Dependen de la Fase 2
  - Pueden ejecutarse en paralelo si hay capacidad
  - O secuencialmente en orden de prioridad (P1 → P2 → P3)
- **Pulido (Fase 7)**: Depende de que todas las historias estén completas

### Dependencias entre Historias

- **US1 - Inicio de sesión (P1)**: Puede comenzar tras Fase 2. Sin dependencias de otras historias
- **US2 - Reloj analógico (P2)**: Puede comenzar tras Fase 2. Requiere US1 para flujo completo de prueba pero el componente AnalogClock es independiente
- **US3 - Registro (P2)**: Puede comenzar tras Fase 2. Independiente de otras historias
- **US4 - Cierre de sesión (P3)**: Depende de US2 (modifica ClockPage)

### Dentro de Cada Historia

- Endpoints backend antes de páginas frontend
- Páginas antes de estilos
- Implementación core antes de integración

### Oportunidades de Paralelismo

- T002 y T003 pueden ejecutarse en paralelo con T001
- T006, T010, T011, T012, T014 pueden ejecutarse en paralelo (archivos distintos)
- US2 (reloj) y US3 (registro) pueden ejecutarse en paralelo tras US1
- T027 y T028 pueden ejecutarse en paralelo

---

## Ejemplo de Paralelismo: Fase 2

```bash
# Tras T004 y T005 (entidad y DbContext):
Tarea: "Crear DTOs en backend/DTOs/" (T006)
Tarea: "Crear cliente API en frontend/src/services/api.ts" (T010)
Tarea: "Crear AuthContext en frontend/src/contexts/AuthContext.tsx" (T011)
Tarea: "Crear ProtectedRoute en frontend/src/components/ProtectedRoute.tsx" (T012)
Tarea: "Configurar vite.config.ts" (T014)
```

---

## Estrategia de Implementación

### MVP Primero (Solo Historia de Usuario 1)

1. Completar Fase 1: Configuración
2. Completar Fase 2: Infraestructura (CRITICO — bloquea todo)
3. Completar Fase 3: US1 - Inicio de sesión
4. **PARAR Y VALIDAR**: Probar login de forma independiente
5. Desplegar/demo si está listo

### Entrega Incremental

1. Configuración + Infraestructura → Base lista
2. Añadir US1 (Login) → Probar → Demo (MVP)
3. Añadir US2 (Reloj) + US3 (Registro) → Probar → Demo
4. Añadir US4 (Logout) → Probar → Demo
5. Pulido → Validación final

---

## Notas

- [P] = archivos distintos, sin dependencias
- [US#] = historia de usuario asociada para trazabilidad
- Cada historia de usuario DEBE ser verificable de forma independiente
- Hacer commit después de cada tarea o grupo lógico
- Detenerse en cada checkpoint para validar la historia
- Evitar: tareas vagas, conflictos en mismo archivo, dependencias cruzadas
