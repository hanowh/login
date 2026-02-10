# Especificación de Funcionalidad: Pantalla de Login con Reloj Analógico

**Rama**: `001-login-reloj-analogico`
**Creado**: 2026-02-10
**Estado**: Borrador
**Entrada**: Descripción del usuario: "crear una pantalla de login en donde el usuario ingrese y luego pueda ver un reloj analogico"

## Escenarios de Usuario y Pruebas *(obligatorio)*

### Historia de Usuario 1 - Inicio de sesión (Prioridad: P1)

Como usuario, quiero ingresar mis credenciales (correo
electrónico y contraseña) en una pantalla de login para
acceder al sistema de forma segura.

**Por qué esta prioridad**: Sin autenticación no existe acceso
al reloj analógico ni a ninguna otra funcionalidad. Es el
requisito base sobre el cual se construye todo lo demás.

**Prueba independiente**: Se puede verificar completamente
ingresando credenciales válidas y confirmando que el sistema
concede acceso, o ingresando credenciales inválidas y
confirmando que el acceso es denegado.

**Escenarios de aceptación**:

1. **Dado** que el usuario se encuentra en la pantalla de login,
   **Cuando** ingresa un correo electrónico y contraseña válidos
   y presiona el botón de ingresar,
   **Entonces** el sistema le concede acceso y lo redirige a la
   pantalla principal con el reloj analógico.

2. **Dado** que el usuario se encuentra en la pantalla de login,
   **Cuando** ingresa un correo electrónico o contraseña
   inválidos y presiona el botón de ingresar,
   **Entonces** el sistema muestra un mensaje de error genérico
   indicando que las credenciales son incorrectas, sin revelar
   cuál campo específico es erróneo.

3. **Dado** que el usuario se encuentra en la pantalla de login,
   **Cuando** deja uno o ambos campos vacíos y presiona el botón
   de ingresar,
   **Entonces** el sistema muestra un mensaje indicando que ambos
   campos son obligatorios.

---

### Historia de Usuario 2 - Visualización del reloj analógico (Prioridad: P2)

Como usuario autenticado, quiero ver un reloj analógico en la
pantalla principal que muestre la hora actual en tiempo real con
manecillas de hora, minuto y segundo.

**Por qué esta prioridad**: Es la funcionalidad principal que el
usuario desea utilizar tras iniciar sesión. Sin embargo, depende
de que el login funcione correctamente.

**Prueba independiente**: Se puede verificar confirmando que el
reloj muestra la hora correcta del sistema, que las manecillas
se mueven en tiempo real, y que el diseño es visualmente
reconocible como un reloj analógico tradicional.

**Escenarios de aceptación**:

1. **Dado** que el usuario ha iniciado sesión correctamente,
   **Cuando** accede a la pantalla principal,
   **Entonces** ve un reloj analógico circular con manecillas
   de hora, minuto y segundo mostrando la hora actual del
   sistema.

2. **Dado** que el reloj analógico está visible en pantalla,
   **Cuando** transcurre un segundo,
   **Entonces** la manecilla de segundos se actualiza
   reflejando el avance del tiempo en tiempo real.

3. **Dado** que el usuario no ha iniciado sesión,
   **Cuando** intenta acceder directamente a la pantalla del
   reloj,
   **Entonces** el sistema lo redirige a la pantalla de login.

---

### Historia de Usuario 3 - Registro de usuario (Prioridad: P2)

Como usuario nuevo, quiero poder registrarme en el sistema
desde la pantalla de login ingresando mi correo electrónico y
una contraseña de 4 caracteres numéricos, para luego acceder
directamente al reloj analógico.

**Por qué esta prioridad**: Sin registro, solo los usuarios
preexistentes pueden acceder. El registro habilita el acceso
a cualquier persona nueva y es necesario para que el sistema
sea funcional de forma autónoma.

**Prueba independiente**: Se puede verificar accediendo a la
pantalla de registro desde el login, ingresando un correo
electrónico válido y una contraseña de 4 dígitos numéricos, y
confirmando que el usuario es creado e inicia sesión
automáticamente, accediendo al reloj analógico.

**Escenarios de aceptación**:

1. **Dado** que el usuario se encuentra en la pantalla de login,
   **Cuando** presiona el enlace o botón de registro,
   **Entonces** el sistema lo lleva a la pantalla de registro.

2. **Dado** que el usuario se encuentra en la pantalla de
   registro,
   **Cuando** ingresa un correo electrónico válido y una
   contraseña de exactamente 4 caracteres numéricos y presiona
   el botón de registrarse,
   **Entonces** el sistema crea la cuenta, inicia sesión
   automáticamente y lo redirige a la pantalla del reloj
   analógico.

3. **Dado** que el usuario se encuentra en la pantalla de
   registro,
   **Cuando** ingresa una contraseña que no cumple el formato
   (no son exactamente 4 caracteres numéricos),
   **Entonces** el sistema muestra un mensaje indicando que la
   contraseña DEBE ser de exactamente 4 dígitos numéricos.

4. **Dado** que el usuario se encuentra en la pantalla de
   registro,
   **Cuando** ingresa un correo electrónico que ya está
   registrado,
   **Entonces** el sistema muestra un mensaje de error genérico
   sin revelar si el correo ya existe en el sistema.

5. **Dado** que el usuario se encuentra en la pantalla de
   registro,
   **Cuando** deja uno o ambos campos vacíos,
   **Entonces** el sistema muestra un mensaje indicando que
   ambos campos son obligatorios.

---

### Historia de Usuario 4 - Cierre de sesión (Prioridad: P3)

Como usuario autenticado, quiero poder cerrar mi sesión desde
la pantalla del reloj para proteger mi cuenta cuando termine
de usar el sistema.

**Por qué esta prioridad**: Complementa la experiencia de
autenticación permitiendo al usuario salir de forma segura,
pero no es necesaria para el MVP.

**Prueba independiente**: Se puede verificar presionando el
botón de cerrar sesión y confirmando que el usuario es
redirigido a la pantalla de login y que no puede acceder al
reloj sin volver a autenticarse.

**Escenarios de aceptación**:

1. **Dado** que el usuario está autenticado y ve el reloj,
   **Cuando** presiona el botón de cerrar sesión,
   **Entonces** el sistema cierra su sesión y lo redirige a la
   pantalla de login.

2. **Dado** que el usuario ha cerrado sesión,
   **Cuando** intenta navegar a la pantalla del reloj,
   **Entonces** el sistema lo redirige a la pantalla de login.

---

### Casos límite

- ¿Qué sucede si el usuario intenta iniciar sesión con una
  cuenta que no existe? El sistema DEBE mostrar el mismo mensaje
  genérico de error que para credenciales inválidas. Además, la
  pantalla de login DEBE ofrecer un enlace a la pantalla de
  registro.
- ¿Qué sucede si el usuario intenta registrarse con un correo
  ya existente? El sistema DEBE mostrar un mensaje de error
  genérico sin confirmar la existencia de la cuenta.
- ¿Qué sucede si el usuario ingresa una contraseña que no son
  4 dígitos numéricos durante el registro? El sistema DEBE
  rechazar el formulario y mostrar un mensaje indicando el
  formato requerido.
- ¿Qué sucede si la sesión del usuario expira mientras ve el
  reloj? El sistema DEBE redirigirlo a la pantalla de login.
- ¿Qué sucede si el usuario abre múltiples pestañas? Cada
  pestaña DEBE mostrar el reloj de forma independiente mientras
  la sesión sea válida.
- ¿Qué sucede si el dispositivo no puede obtener la hora del
  sistema? El reloj DEBE mostrar la hora local disponible en
  el navegador del usuario.

## Requisitos *(obligatorio)*

### Requisitos Funcionales

- **RF-001**: El sistema DEBE presentar una pantalla de login
  con campos para correo electrónico y contraseña.
- **RF-002**: El sistema DEBE validar que ambos campos estén
  completados antes de intentar la autenticación.
- **RF-003**: El sistema DEBE autenticar al usuario mediante
  correo electrónico y contraseña.
- **RF-004**: El sistema DEBE mostrar mensajes de error
  genéricos ante credenciales inválidas, sin revelar si el
  correo existe o si la contraseña es incorrecta.
- **RF-005**: El sistema DEBE redirigir al usuario autenticado
  a la pantalla principal con el reloj analógico.
- **RF-011**: El sistema DEBE presentar una pantalla de registro
  accesible desde la pantalla de login.
- **RF-012**: El sistema DEBE permitir el registro con correo
  electrónico y una contraseña de exactamente 4 caracteres
  numéricos (0-9).
- **RF-013**: El sistema DEBE validar que la contraseña de
  registro contenga exactamente 4 dígitos numéricos; rechazar
  cualquier otro formato.
- **RF-014**: El sistema DEBE iniciar sesión automáticamente al
  usuario tras un registro exitoso y redirigirlo al reloj
  analógico.
- **RF-015**: El sistema DEBE impedir el registro con un correo
  electrónico ya existente, mostrando un mensaje de error
  genérico.
- **RF-016**: El sistema DEBE validar que el correo electrónico
  tenga un formato válido (estructura x@y.z) tanto en registro
  como en login. No se requiere verificación de propiedad
  mediante enlace de confirmación.
- **RF-017**: La pantalla de login DEBE mostrar un enlace
  "¿No tienes cuenta? Regístrate" que lleve a la pantalla de
  registro.
- **RF-018**: La pantalla de registro DEBE mostrar un enlace
  "¿Ya tienes cuenta? Inicia sesión" que lleve a la pantalla
  de login.
- **RF-006**: El sistema DEBE mostrar un reloj analógico
  circular con manecillas de hora, minuto y segundo.
- **RF-007**: El reloj DEBE actualizarse en tiempo real,
  reflejando la hora actual del sistema.
- **RF-008**: El sistema DEBE impedir el acceso a la pantalla
  del reloj a usuarios no autenticados, redirigiendo a login.
- **RF-009**: El sistema DEBE proporcionar un mecanismo para
  cerrar sesión desde la pantalla del reloj.
- **RF-010**: El sistema DEBE invalidar la sesión del usuario
  al cerrar sesión.

### Entidades Clave

- **Usuario**: Representa a la persona que accede al sistema.
  Atributos principales: identificador único, correo
  electrónico, contraseña de 4 dígitos numéricos (almacenada
  de forma segura).
- **Sesión**: Representa una sesión activa de un usuario
  autenticado. Atributos: identificador, referencia al usuario,
  marca temporal de creación, estado (activa/expirada).

## Supuestos

- El método de autenticación es correo electrónico y contraseña
  (no se requiere OAuth, SSO ni autenticación multifactor para
  esta versión).
- El sistema permite el registro de nuevos usuarios con correo
  electrónico y contraseña de 4 dígitos numéricos.
- El reloj analógico muestra la hora local del dispositivo del
  usuario.
- No se requiere personalización del aspecto visual del reloj
  en esta versión.
- La contraseña (4 dígitos numéricos) se almacena de forma
  segura siguiendo prácticas estándar de la industria (hash
  con sal).

## Criterios de Éxito *(obligatorio)*

### Resultados Medibles

- **CE-001**: El usuario puede completar el proceso de login
  en menos de 30 segundos desde que carga la pantalla.
- **CE-002**: El 100% de los intentos con credenciales válidas
  resultan en acceso exitoso al reloj analógico.
- **CE-003**: El 100% de los intentos con credenciales inválidas
  muestran un mensaje de error sin revelar información sensible.
- **CE-004**: El reloj analógico muestra la hora correcta con
  una precisión de ±1 segundo respecto a la hora del sistema.
- **CE-005**: Las manecillas del reloj se actualizan de forma
  fluida y visible al menos una vez por segundo.
- **CE-006**: El 100% de los intentos de acceso sin sesión
  válida son redirigidos a la pantalla de login.
- **CE-007**: El usuario puede completar el proceso de registro
  en menos de 60 segundos desde que accede a la pantalla de
  registro.
- **CE-008**: Tras un registro exitoso, el usuario accede
  automáticamente al reloj analógico sin pasar por la pantalla
  de login.

## Clarificaciones

### Sesión 2026-02-10

- P: ¿Qué debe ocurrir tras un registro exitoso? → R: Inicio
  de sesión automático y redirección directa al reloj analógico.
- P: ¿Se requiere verificación de propiedad del correo? → R:
  No, solo validación de formato (estructura x@y.z).
- P: ¿Cómo navega el usuario entre login y registro? → R:
  Enlaces de texto bidireccionales bajo cada formulario.
