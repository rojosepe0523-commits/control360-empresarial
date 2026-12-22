# Control360 Empresarial — Demostración comercial

Sitio comercial y aplicación demostrativa de **Control360 Empresarial**, plataforma para controlar proyectos, presupuestos, compras y actividades.

> **Importante:** esta es una **demostración**. Trabaja con datos ficticios locales y operaciones simuladas. **No está lista para producción**: no tiene autenticación, base de datos, backend, envío de formularios ni integraciones.

## Requisitos

- Node.js 20.9 o superior (probado con Node 22)
- npm 10 o superior
- No necesita credenciales, servicios externos ni conexión a internet para ejecutarse (solo para instalar dependencias).

## Ejecutar localmente

```bash
npm install
npm run dev          # modo desarrollo → http://localhost:3000
```

Versión de producción local:

```bash
npm run build
npm run start        # → http://localhost:3000
```

Sitio estático (para publicar en cualquier hosting sin servidor):

```bash
npm run build:static     # genera la carpeta out/
```

## Publicación en Cloudflare Pages

| Campo | Valor |
|---|---|
| Framework preset | None |
| Build command | `npm run build:static` |
| Build output directory | `out` |
| Variable de entorno | `NODE_VERSION` = `22` |
| Variable requerida | `NEXT_PUBLIC_WEB3FORMS_KEY` = clave de acceso de Web3Forms (formulario de diagnóstico) |
| Variable opcional | `NEXT_PUBLIC_SITE_URL` = URL final (para la imagen de vista previa) |

Cada `git push` a `main` publica una nueva versión.

## Scripts

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run build:static` | Exportación estática en `out/` (Cloudflare Pages) |
| `npm run start` | Sirve la compilación de producción |
| `npm run lint` | Verificación de tipos con TypeScript |
| `npm test` | Pruebas de cálculos y coherencia de datos (Vitest) |

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Sitio comercial: inicio, problemas, soluciones, beneficios, demostración, solicitud de diagnóstico y footer |
| `/servicios` | Portafolio de soluciones |
| `/servicios/capacitaciones` | Catálogo de 6 programas, recomendador por retos y agenda de ejemplo |
| `/servicios/diseno-web` | Tipos de proyecto y tres sitios de ejemplo navegables |
| `/servicios/diseno-web/cafe-altamira` | Ejemplo: landing page con menú, horario y reservas |
| `/servicios/diseno-web/ceiba-contadores` | Ejemplo: sitio corporativo con servicios, preguntas y contacto |
| `/servicios/diseno-web/ferreteria-el-roble` | Ejemplo: catálogo con cotizador (subtotal, IVA y total) |
| `/servicios/automatizaciones-ia` | Casos de uso y demostraciones: clasificar solicitudes, leer facturas, resumir reuniones |
| `/demo` | Dashboard gerencial |
| `/demo/proyectos` | Gestión de proyectos |
| `/demo/presupuesto` | Control presupuestal (acepta `?proyecto=HZ-2401`) |
| `/demo/compras` | Gestión de compras |
| `/demo/actividades` | Seguimiento de actividades (acepta `?atrasadas=1`) |
| `/demo/reportes` | Reportes con exportación CSV |

## Tecnología

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Recharts (gráficos) · Lucide (íconos) · IBM Plex Sans (tipografía local vía Fontsource) · Vitest (pruebas).

## Estructura

```
src/
  app/                 Rutas (sitio comercial y /demo/*)
  components/
    site/              Componentes del sitio comercial
    demo/              Shell de la aplicación, paneles, gráficos, detalle de proyecto
    ui/                Botones, modales, campos, insignias, barras
  data/demo-data.ts    Datos ficticios (generados por scripts/generate-data.py)
  lib/
    calc.ts            Fórmulas e indicadores (funciones puras y probadas)
    store.tsx          Estado de la demo (React context + localStorage)
    format.ts, csv.ts  Formato es-CO y exportación CSV
scripts/generate-data.py   Generador determinista de los datos ficticios
tests/calc.test.ts         Pruebas
```

## Modelo de datos y fórmulas

Empresa ficticia: **Constructora Horizonte S.A.S.** — 5 proyectos, 5 rubros por proyecto, 215 registros de ejecución, 20 compromisos, 14 solicitudes de compra y 18 actividades. Fecha de corte fija: **15 dic 2026**.

- **Presupuesto actualizado** = presupuesto inicial + modificaciones (adiciones y reducciones).
- **Ejecutado** = costos causados registrados + compras en estado *Ejecutada*.
- **Comprometido** = contratos/órdenes vigentes + compras en estado *Aprobada*.
- **Saldo disponible** = actualizado − ejecutado − comprometido.
- **% de ejecución** = ejecutado ÷ actualizado × 100. Si el presupuesto es 0 o negativo se muestra “—”.
- **Actividad atrasada**: vencimiento anterior a la fecha de corte y estado distinto de *Completada*.
- Se generan alertas de sobreejecución, sobrecompromiso y valores inconsistentes.

Las pruebas (`npm test`) verifican que los indicadores del dashboard coincidan exactamente con la suma de los registros, que no existan referencias rotas y que las divisiones por cero estén controladas.

Para regenerar los datos: `python3 scripts/generate-data.py`.

## Qué está implementado y qué es simulado

| Funcionalidad | Estado |
|---|---|
| Cálculo de indicadores, saldos y porcentajes | **Implementado** (sobre datos locales) |
| Búsqueda, filtros, ordenamiento, detalle de proyecto | **Implementado** |
| Gráficos del dashboard | **Implementado** |
| Validación de saldo antes de aprobar una compra | **Implementado** (regla real sobre datos ficticios) |
| Exportación de reportes a CSV e impresión | **Implementado** (en el navegador) |
| Ejemplos de diseño web (menús, filtros, cotizador) | **Implementado** en el navegador; sus formularios de contacto y reservas son demostrativos y no envían datos |
| Demostraciones de automatización con IA | **Simuladas**: reglas y patrones en el navegador; no llaman a un modelo de IA (se indica en pantalla) |
| Formulario de diagnóstico | **Implementado**: valida los datos y envía la solicitud por correo mediante Web3Forms |
| Creación de proyectos y solicitudes de compra | **Simulado**: se guarda solo en el navegador (localStorage) |
| Cambios de estado de compras y actividades | **Simulado**: no hay aprobadores reales ni notificaciones |
| Autenticación, usuarios, roles y permisos | **No implementado** |
| Base de datos, API, integración con ERP o proveedores | **No implementado** |
| Automatización de procesos | Se presenta como servicio; en la demo se ilustra con reglas y reportes |

El botón **Restablecer datos** (barra superior de la demo) devuelve todo al estado inicial.

## Formulario de diagnóstico (contacto real)

Las solicitudes se envían a [Web3Forms](https://web3forms.com), que las reenvía por correo al buzón asociado a la clave de acceso (plan gratuito: 250 envíos al mes). El correo llega con *Responder a* apuntando al correo del interesado, para contestarle directamente.

1. Crea la clave en https://web3forms.com con el correo que recibirá las solicitudes; llega por correo.
2. En local: crea `.env.local` con `NEXT_PUBLIC_WEB3FORMS_KEY=tu-clave`.
3. En Cloudflare Pages: Settings → Variables and Secrets → agrega `NEXT_PUBLIC_WEB3FORMS_KEY` y vuelve a desplegar.
4. Para cambiar el correo de destino, genera una clave nueva con el otro correo y reemplaza la variable.

Incluye validación, autorización de tratamiento de datos, campo anti-spam y mensajes de error si el envío falla. Sin clave configurada, el formulario informa que el canal no está disponible.

## Pendientes antes de un piloto real

Backend y base de datos, autenticación y roles, auditoría persistente, carga de datos reales (Excel/ERP), canales de contacto, dominio y políticas de tratamiento de datos.
