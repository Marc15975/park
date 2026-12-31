@AGENTS.md

# Park

Sistema de venta de entradas y servicios de un parque de atracciones ("Monte Mayor"). Es un proyecto de portafolio que rehace en Next.js un sistema Laravel. No hay datos reales y las ventas son de prueba.

Responde en español. La interfaz está en español e inglés (ver «Idiomas»).

## Límites

- `../parque` es el proyecto Laravel original: solo lectura, como referencia. No copies sus defectos; aquí se rehace por módulos.
- No leas, muestres ni modifiques `.env`. Las variables nuevas se documentan en `.env.example` con valores ficticios.
- No escribas credenciales en el código, las semillas ni las migraciones, ni pidas contraseñas. La única excepción son las cuentas de demostración de `lib/demo.ts`, públicas a propósito.
- No uses Docker.
- Antes de modificar archivos de configuración, dependencias o base de datos, muestra qué archivos vas a cambiar.

## Tecnología

- Next.js 16 (App Router), React 19, TypeScript estricto, Tailwind 4 y pnpm.
- PostgreSQL 18 instalado en Windows, en `localhost:5432`. Nada de MySQL.
- Prisma 7 con `@prisma/adapter-pg`. No subas a Prisma 8 mientras `@prisma/client` y el adaptador no tengan versión 8 estable.
- La conexión se lee solo de `DATABASE_URL`. Pasar a Neon y Vercel debe requerir únicamente cambiar variables de entorno.
- El repositorio está en WSL (Ubuntu-26.04). Los comandos que deba ejecutar el usuario se dan para PowerShell.

## Código

- Lecturas en Server Components, escrituras en Server Actions, y Route Handlers para PDF y exportaciones.
- En Next 16, Middleware se llama Proxy. Úsalo solo para redirecciones: sesión y rol se comprueban en cada acción, consulta y Route Handler.
- Valida toda entrada en el servidor, y pasa a la base solo campos permitidos, nunca el formulario completo.
- `cacheComponents` está activo: no guardes en caché compartida datos que dependan del usuario.
- Cada página del panel que lea la sesión o la base lleva su propio `loading.tsx`. Sin él, la navegación no es instantánea y Next lo avisa en desarrollo.

## Nombres y estructura

- Carpetas, archivos y rutas URL van en inglés, en minúsculas y con guiones (`my-purchases`, `rate-limit.ts`).
- El código también va en inglés: variables, funciones, tipos, componentes, modelos, columnas, valores de `enum` y comandos de `package.json`.
- Los textos que ve el usuario (ver «Idiomas») y los comentarios van en español, aunque la ruta esté en inglés.

| Carpeta | Contenido |
|---|---|
| `app/[lang]/(auth)/` | `/login` y `/register` |
| `app/[lang]/(public)/` | Portada y `/catalog`, sin sesión. Su diseño parte del sistema anterior y lo mejora. No inventes datos del parque (horarios, dirección, opiniones) |
| `app/[lang]/(dashboard)/dashboard/` | Panel con sesión: `admin/`, `cashier/`, `my-purchases/`, `buy/`, `profile/`, `receipts/` |
| `components/` | Componentes de interfaz compartidos |
| `hooks/` | Hooks de React compartidos |
| `lib/auth/` | Contraseñas, sesiones, permisos e intentos de acceso |
| `lib/stores/` | Estado de interfaz con Zustand |
| `lib/storage/` | Almacenamiento de imágenes |
| `lib/data/` | Consultas a la base; cada una comprueba el permiso |
| `lib/validation/` | Esquemas de validación |
| `prisma/` | Esquema, migraciones y datos de prueba |
| `scripts/` | Comandos de mantenimiento |
| `tests/` | Pruebas automáticas |

## Idiomas

- Las páginas viven en `app/[lang]/`. El Proxy antepone el idioma de la cookie `lang` sin cambiar la dirección visible. Los Route Handlers quedan fuera de `[lang]`.
- El texto en español es la clave: `t("Guardar")`, con su inglés en `lib/i18n/en.ts`. No escribas texto visible sin `t()`.
- `getT()` en páginas y layouts, `useT()` en componentes de cliente, `getRequestLocale()` en acciones y Route Handlers.
- Las validaciones devuelven el mensaje en español y `FieldError` lo traduce. Todo mensaje nuevo necesita su entrada en `en.ts`.
- En el cliente usa `useCleanPathname()`, no `usePathname()`: la ruta interna lleva el idioma.
- Los datos (nombres de servicios y categorías) no se traducen.

## Interfaz

- Los componentes de interfaz son de shadcn/ui, sobre Tailwind 4. Antes de crear uno propio, comprueba si shadcn ya lo tiene.
- Se añaden con `pnpm dlx shadcn@latest add <componente>` y viven en `components/ui/`.
- Los componentes propios se arman a partir de ellos y van en `components/`.

- El panel usa el `sidebar` de shadcn. Las secciones del menú y del inicio se declaran en `lib/navigation.ts`.
- Las listas usan `components/data-table.tsx`, con buscador y páginas. La distribución sigue la del sistema anterior.

- Hay tema claro y oscuro (`lib/theme.ts`, atributo `data-theme` en `<html>`), también en las páginas públicas. Las superficies usan colores del tema (`bg-card`, `text-muted-foreground`), no `bg-white` ni grises sueltos.
- La paleta (los morados de la ilustración de la portada) está en las variables de `app/globals.css`: usa los colores del tema, no valores sueltos. Títulos en Outfit y texto en Plus Jakarta Sans, sin mayúsculas forzadas.

## Modales

- Crear y editar se hace en un modal sobre la lista, no en páginas `new/` o `edit/`.
- Hay un solo modal global (`components/modals/global-modal.tsx`), controlado con Zustand (`lib/stores/modal-store.ts`). Cada modal nuevo añade su tipo en el store y su caso en el componente.
- Las confirmaciones de borrado usan `AlertDialog` de shadcn.
- En Zustand va solo estado de interfaz. Los datos del servidor y la sesión no se guardan ahí.
- La Server Action de un modal devuelve `{ ok: true }` y llama a `revalidatePath`; no redirige.

## Imágenes

- Se guardan con `lib/storage/images.ts`: en `uploads/` en local y en Vercel Blob si hay `BLOB_READ_WRITE_TOKEN` o `BLOB_STORE_ID`.
- Solo JPG, PNG o WEBP de hasta 2 MB, comprobando los bytes del archivo. No admitas SVG.

## Base de datos

- Los cambios de esquema van siempre en una migración nueva. No edites una migración ya aplicada.
- No reinicies ni borres la base sin permiso explícito.
- Los importes son `Decimal`, nunca `Float` ni enteros redondeados.

## Roles

| Rol | Alta | Acceso |
|---|---|---|
| Cliente (`CUSTOMER`) | Se registra en `/register` o lo crea un cajero | Catálogo, sus compras y comprobantes, y su perfil |
| Cajero (`CASHIER`) | Lo crea un Admin | Registrar ventas y clientes |
| Admin (`ADMIN`) | Lo crea otro Admin | Todo |

- `/register` siempre crea un Cliente. Nunca aceptes el rol desde una petición pública ni de un cajero.
- Un cliente solo puede ver sus propios datos.
- Los usuarios no se borran, se desactivan: las ventas conservan su historial.
- El cajero solo gestiona clientes. No asigna roles ni contraseñas, ni cambia el correo de una cuenta con acceso.
- Un Admin no puede quitarse su rol ni desactivarse.
- Al cambiar la contraseña o el rol, o al desactivar, se cierran las sesiones de ese usuario.

## Ventas

- Subtotal = cantidad × precio unitario × (1 − descuento / 100). El total es la suma de los subtotales.
- El servidor toma el precio de la base y calcula los totales. No confíes en importes enviados por el navegador.
- Cantidad: entero de 1 o más. Descuento: entre 0 y 100.
- Copia el precio al detalle para conservar el histórico.
- Guarda la venta y sus detalles en una sola transacción. La numeración la asigna la base.
- El cliente ve solo sus comprobantes, el cajero los de las ventas que registró y el Admin todos.
- El documento se llama "comprobante de venta", no factura fiscal. No uses NIT, autorización ni código de control que parezcan reales.
- Las fechas de negocio usan la zona `America/La_Paz`.

- Cada comprobante lleva un QR que abre `/verify/[code]`, público. Esa página no muestra datos del cliente ni del cajero.
- El código es un UUID aleatorio; nunca uses el número de venta en el enlace. La dirección sale de `APP_URL`.
- El PDF es un ticket de 80 mm.

## Operadores

- Un turno asigna a una persona del personal activo (cajero o admin) a un servicio activo, de una fecha a otra, ambas incluidas y sin horas.
- Una persona no puede tener dos turnos que se crucen. Solo el Admin los gestiona.

## Reportes

- Solo el Admin. El periodo se toma en hora de La Paz, con los dos días incluidos, y no pasa de un año.
- La exportación es CSV (`;`, BOM, coma decimal) desde un Route Handler. Neutraliza las celdas que empiecen como una fórmula.

## Compra en línea

- Solo un Cliente, y para sí mismo. El pago es simulado: no pidas ni guardes datos de pago.
- Sin descuentos. La venta se guarda con canal `ONLINE` y sin cajero.
- El carrito (`lib/stores/cart-store.ts`) guarda solo ids y cantidades; los precios los pone el servidor.

## Orden de trabajo

1. Base de datos
2. Acceso y permisos
3. Categorías (los roles son un `enum` fijo, sin pantalla)
4. Servicios
5. Usuarios y clientes
6. Ventas y comprobante
7. Operadores
8. Reportes y portada
9. Compra en línea con pago simulado

Trabaja una fase a la vez y no empieces la siguiente sin confirmación.

## Git

- Trabaja directamente en `main` y haz push a `origin/main`. No crees ramas.
- Los mensajes de commit siguen Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `style:`, `perf:`, `build:`, `ci:` o `chore:`. El mensaje completo (asunto y cuerpo) va en inglés.
- Nunca subas `.env` ni credenciales, y no fuerces un push.
- No te agregues como coautor: los commits no llevan `Co-Authored-By` ni ninguna mención a Claude o a la IA.

## Antes de dar algo por terminado

- Ejecuta `pnpm lint` y `pnpm build`, además de las pruebas del módulo.
- Prueba los permisos con cada rol, incluidos los accesos que deben rechazarse.
- Si algo falla o no se pudo comprobar, dilo.
