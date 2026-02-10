# Modelo de Datos: Pantalla de Login con Reloj Analógico

**Rama**: `001-login-reloj-analogico`
**Fecha**: 2026-02-10

## Entidades

### Usuario (User)

Representa a una persona registrada en el sistema.

| Campo | Tipo | Restricciones | Descripción |
|-------|------|---------------|-------------|
| Id | entero | PK, autoincremental | Identificador único |
| Email | texto (255) | único, obligatorio | Correo electrónico del usuario |
| PasswordHash | texto | obligatorio | Hash BCrypt de la contraseña |
| CreatedAt | fecha/hora | obligatorio, default UTC now | Fecha de creación de la cuenta |

**Reglas de validación**:
- Email DEBE tener formato válido (x@y.z)
- Email DEBE ser único en el sistema (índice único)
- La contraseña original DEBE ser exactamente 4 dígitos
  numéricos (0-9); se valida antes de hacer hash
- PasswordHash almacena el resultado de BCrypt con factor 12

**Notas**:
- No se almacena la contraseña en texto plano
- No se requiere tabla de sesiones; la sesión se gestiona
  mediante JWT stateless
- El token JWT contiene el Id y Email del usuario como claims

## Diagrama de Relaciones

```text
┌─────────────┐
│   Usuario   │
├─────────────┤
│ Id (PK)     │
│ Email (UQ)  │
│ PasswordHash│
│ CreatedAt   │
└─────────────┘
```

No existen relaciones entre entidades. El modelo consta de
una única tabla dado que la sesión se gestiona con JWT
(sin persistencia en base de datos).

## Ciclo de Vida del Usuario

```text
[No existe] ──registro──► [Registrado/Activo]
```

Estados:
- **No existe**: El correo no está en el sistema
- **Registrado/Activo**: El usuario puede iniciar sesión

No se contemplan estados adicionales (suspendido, eliminado)
en esta versión.

## Modelo JWT (sin persistencia)

El token JWT contiene los siguientes claims:

| Claim | Valor | Descripción |
|-------|-------|-------------|
| sub | Email | Identificador del sujeto |
| jti | GUID | Identificador único del token |
| nameid | Id | Identificador numérico del usuario |
| exp | timestamp | Expiración del token (60 minutos) |
| iss | configuración | Emisor del token |
| aud | configuración | Audiencia del token |
