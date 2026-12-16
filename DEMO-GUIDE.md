# Guion de demostración — Control360 Empresarial (5 minutos)

**Audiencia:** gerente, director administrativo, director de proyectos o responsable financiero.
**Objetivo:** que el cliente vea que puede conocer el estado real de sus proyectos y presupuesto sin consolidar archivos, y que pida un diagnóstico.

## Antes de la reunión (2 minutos)

1. Ejecuta `npm run build && npm run start` (o abre la versión publicada).
2. Abre `/demo` y pulsa **Restablecer datos** para partir del estado inicial.
3. Deja abiertas dos pestañas: el sitio (`/`) y el dashboard (`/demo`).
4. Recuerda decirlo una vez al inicio: **la empresa y los datos son ficticios**.

## Minuto 0:00 – 0:45 · El problema (sitio comercial)

- En `/`, lee el mensaje: *“Controla tus proyectos, presupuestos y operaciones desde un solo lugar.”*
- Baja a **Problemas que resolvemos** y pregunta: *“¿Cuántos de estos les pasan hoy?”* Deja que el cliente nombre uno o dos.
- Clic en **Explorar demostración**.

## 0:45 – 1:45 · Dashboard gerencial

- *“Esta es Constructora Horizonte, una empresa ficticia con cinco proyectos.”*
- Señala la franja de indicadores: presupuesto aprobado, ejecutado, saldo, % de ejecución, compras pendientes y actividades atrasadas.
- Mensaje clave: *“Ningún número se digita aquí: todo se calcula desde los registros de compras, contratos y costos.”*
- Muestra **Alertas de control**: HZ-2402 (Centro logístico Palmira Norte) tiene un rubro sobrecomprometido y su ejecución financiera (73 %) va muy por delante de su avance físico (48 %).
- Gráfico **Ejecución por proyecto**: compara las dos barras de HZ-2402.

## 1:45 – 2:45 · Control presupuestal

- Clic en **Control presupuestal** y selecciona **HZ-2402**.
- Explica la diferencia: **ejecutado** = ya causado; **comprometido** = firmado pero aún no causado. *“Muchas empresas solo ven lo ejecutado y se enteran tarde de lo comprometido.”*
- Señala el rubro Materiales en rojo (saldo negativo) y la lista de modificaciones presupuestales.

## 2:45 – 3:45 · Compras con control de saldo (momento clave)

- Ve a **Compras** y abre **SC-0105** (Palmira, Subcontratos, $265 M).
- El botón **Aprobar** está bloqueado: el rubro solo tiene $12,2 M disponibles. *“El sistema no deja comprometer dinero que no existe.”*
- Cierra y abre **SC-0101** (Mirador del Río, $186,4 M). Escribe una observación y pulsa **Aprobar**. Muestra el historial.
- Vuelve al **Dashboard**: el comprometido subió y el saldo bajó en el mismo valor; las compras pendientes pasaron de 5 a 4.
- Aclara: *“En la demo el flujo es simulado; en la implementación se conecta a sus aprobadores reales.”*

## 3:45 – 4:30 · Actividades y reportes

- **Actividades** → marca **Solo atrasadas**. Cambia una actividad a *Completada* y muestra que el contador baja. Cambia a la vista **Tablero**.
- **Reportes** → pestaña **Ejecución presupuestal** → **Exportar CSV**. *“Lo que antes tomaba días de consolidación, sale en un clic y abre en Excel.”*

## 4:30 – 5:00 · Cierre

- Vuelve a `/` → **Solicitar diagnóstico**.
- Propón el siguiente paso: *“Hagamos un diagnóstico de cómo controlan hoy proyectos, presupuesto y compras, y definamos qué módulos implementar primero.”*

## Preguntas frecuentes

| Pregunta | Respuesta honesta |
|---|---|
| ¿Ya funciona con nuestros datos? | No todavía. Esta es una demostración con datos ficticios. La carga de sus datos se define en la implementación. |
| ¿Se integra con nuestro ERP? | La demo no tiene integraciones. Las integraciones se evalúan en el diagnóstico según su sistema. |
| ¿Cuánto ahorraremos? | Depende de su punto de partida; el diagnóstico permite estimarlo con sus propios procesos. No prometemos cifras sin medir. |
| ¿Tiene usuarios y permisos? | No en la demo. Es parte del alcance de una implementación. |
| ¿El formulario envía la solicitud? | No. Por ahora solo valida los datos; el canal de contacto está pendiente de configurar. |

## Si algo sale mal

- Datos alterados por una demo anterior → **Restablecer datos**.
- Pantalla pequeña → la demo es responsive; en teléfono los módulos están en el menú ☰.
