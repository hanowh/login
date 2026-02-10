# Contratos de API: Pantalla de Login con Reloj Analógico

**Rama**: `001-login-reloj-analogico`
**Fecha**: 2026-02-10
**Base URL**: `http://localhost:5000/api`

## Endpoints

### POST /api/auth/register

Registra un nuevo usuario en el sistema.

**Cuerpo de la solicitud** (JSON):
```json
{
  "email": "usuario@ejemplo.com",
  "password": "1234"
}
```

**Validaciones**:
- `email`: obligatorio, formato válido (x@y.z), máximo 255
  caracteres
- `password`: obligatorio, exactamente 4 dígitos numéricos
  (regex: `^\d{4}$`)

**Respuesta exitosa** (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "email": "usuario@ejemplo.com"
}
```

**Respuestas de error**:
- 400 Bad Request: campos vacíos, formato de email inválido,
  contraseña no cumple formato
  ```json
  {
    "message": "Datos de registro inválidos"
  }
  ```
- 409 Conflict: email ya registrado (mensaje genérico)
  ```json
  {
    "message": "No se pudo completar el registro"
  }
  ```

**Notas**: Tras registro exitoso, el token JWT se devuelve
inmediatamente para login automático.

---

### POST /api/auth/login

Autentica un usuario existente.

**Cuerpo de la solicitud** (JSON):
```json
{
  "email": "usuario@ejemplo.com",
  "password": "1234"
}
```

**Validaciones**:
- `email`: obligatorio, formato válido
- `password`: obligatorio

**Respuesta exitosa** (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "email": "usuario@ejemplo.com"
}
```

**Respuestas de error**:
- 401 Unauthorized: credenciales inválidas (mensaje genérico)
  ```json
  {
    "message": "Credenciales inválidas"
  }
  ```
- 400 Bad Request: campos vacíos o formato inválido
  ```json
  {
    "message": "Datos de inicio de sesión inválidos"
  }
  ```

**Notas**: El mensaje de error NO DEBE revelar si el correo
existe o si la contraseña es incorrecta.

---

### POST /api/auth/logout

Cierre de sesión (invalidación del lado del cliente).

**Headers requeridos**:
```
Authorization: Bearer <token>
```

**Respuesta exitosa** (200 OK):
```json
{
  "message": "Sesión cerrada"
}
```

**Notas**: Con JWT stateless, el logout se gestiona
principalmente en el cliente (eliminar token de
localStorage). Este endpoint existe para consistencia
de la API y posible futura invalidación server-side.

---

### GET /api/auth/verify

Verifica si el token JWT actual es válido.

**Headers requeridos**:
```
Authorization: Bearer <token>
```

**Respuesta exitosa** (200 OK):
```json
{
  "email": "usuario@ejemplo.com"
}
```

**Respuestas de error**:
- 401 Unauthorized: token ausente, expirado o inválido

**Notas**: Usado por el frontend al cargar la aplicación
para verificar si la sesión almacenada sigue siendo válida.

---

## Convenciones Generales

### Headers comunes

Todas las solicitudes:
```
Content-Type: application/json
```

Endpoints protegidos (verify, logout):
```
Authorization: Bearer <token_jwt>
```

### Formato de errores

Todas las respuestas de error siguen el formato:
```json
{
  "message": "Descripción del error"
}
```

### Códigos de estado HTTP

| Código | Significado |
|--------|-------------|
| 200 | Operación exitosa |
| 400 | Datos de solicitud inválidos |
| 401 | No autenticado o token inválido |
| 409 | Conflicto (registro duplicado) |
