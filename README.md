# Monte Mayor

Sistema de venta de entradas y servicios de un parque de atracciones. Es un proyecto de portafolio que rehace en Next.js un sistema hecho en Laravel. No tiene datos reales y las ventas son de prueba.

## Cuentas de prueba

Contraseña de las tres: `MonteMayor2026`

| Correo | Rol | Qué puede hacer |
|---|---|---|
| `admin@example.com` | Administrador | Todo: servicios, usuarios, operadores y reportes |
| `cajero@example.com` | Cajero | Registrar ventas y clientes |
| `cliente@example.com` | Cliente | Comprar en línea y ver sus comprobantes |

## Qué incluye

- Catálogo público y calculadora de visita.
- Venta en caja y compra en línea con pago simulado.
- Comprobante en PDF con código QR para verificarlo.
- Roles y permisos, turnos de operadores y reportes en CSV.
- Interfaz en español e inglés.

## Tecnología

Next.js 16, React 19, TypeScript, Tailwind 4, shadcn/ui, Prisma 7 y PostgreSQL.

## Cómo ejecutarlo

Necesitas Node, pnpm y PostgreSQL.

```bash
pnpm install
cp .env.example .env   # y pon tu DATABASE_URL
pnpm db:deploy
pnpm db:seed
pnpm dev
```

`pnpm db:seed` crea los datos de prueba. Si lo vuelves a ejecutar, restaura las tres cuentas.
