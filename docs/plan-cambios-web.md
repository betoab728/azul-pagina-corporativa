# Plan de trabajo — Cambios pendientes de la web

> Fuente: `D:\Descargas\azul\CAMBIOS DE LA PAGINA WEB.pdf` (cambios desde la **página 7**).
> Imágenes disponibles en `D:\Descargas\azul` (UUIDs + `descarga*.png`).
> Metodología: sprints pequeños. Cada sprint = **Implementar → Revisar → Validar** (`npm run build` + revisión visual en `localhost:4321`).

---

## Sprint 0 — Preparación y assets

- [x] Exportar/mapear capturas del PDF (páginas 7–38) y relacionarlas con las imágenes de `D:\Descargas\azul`.
- [x] Copiar y renombrar imágenes necesarias a `public/web/` con nombres descriptivos (ver `docs/asset-map-web.md`).
- [ ] Optimizar imágenes pesadas (varias pesan 2–4 MB) antes de producción → movido a Sprint 12.
- [ ] Crear datos i18n de las nuevas secciones/páginas → se hace de forma incremental en cada sprint (ES) y en Sprint 12 (EN/PT).
- [x] Validar que páginas 39–41 del PDF son imágenes/blank (sin cambios pendientes): **en blanco**.

---

## Sprint 1 — Página "Nosotros" (PDF páginas 7–12)

**Archivos:** `src/pages/nosotros.astro`, `src/sections/Nosotros*.astro`, `src/data/nosotros.ts`, `src/i18n/ui.ts`.

- [x] **P7 — Hero de Nosotros:** cambiar toda la estructura.
  - Label: `NOSOTROS | AZUL SOSTENIBLE S.A.C. BIC`
  - Título: `Ingeniería ambiental para un Perú más sostenible` (resaltar "para un Perú más sostenible" en verde)
  - Texto: "Somos una empresa peruana especializada en la gestión integral de residuos sólidos, peligrosos e industriales, con infraestructura de tratamiento y disposición final, soluciones de saneamiento ambiental y consultoría técnica, comprometidos con la economía circular y el cumplimiento normativo."
  - Botón: `CONOCE NUESTRA EMPRESA →`
  - Imagen de fondo del hero (planta/solar aérea, ver captura P7).
- [x] **P8 — "¿Qué hace Azul Sostenible y a quién ayuda?":** cambiar texto + checklist y colocar **imagen/es como carrusel que pasen**.
  - Texto: "Acompañamos a empresas industriales, mineras, pesqueras, agroindustriales y del sector salud mediante soluciones integrales de gestión de residuos y cumplimiento ambiental, contribuyendo a un desarrollo más sostenible."
  - Checklist: Seguridad jurídica y cumplimiento normativo / Trazabilidad y control de cada operación / Infraestructura y soluciones técnicas especializadas / Optimización de costos y eficiencia operativa.
- [x] **P9 — Servicios (Nosotros):** dejar título y subtítulo; reemplazar las tarjetas por los 7 servicios nuevos:
  1. Logística verde de residuos
  2. Tratamiento de residuos
  3. Disposición final de residuos
  4. Reclasificación de residuos
  5. Caracterización de residuos sólidos
  6. Saneamiento ambiental
  7. Consultoría en gestión ambiental
  (usar las descripciones de la página 9 del PDF).
- [x] **P10 — Nuestros Valores:** agregar el 6.º valor:
  - `Compromiso con el Cliente` — "Soluciones oportunas y atención personalizada."
  - Orden final (2×3): Ética y Honestidad · Responsabilidad · Tecnología e innovación · Sostenibilidad · Transparencia · Compromiso con el Cliente.
- [x] **P11–12 — FAQ:** reemplazar por las 10 preguntas/respuestas nuevas (texto en PDF páginas 11–12), mismo formato actual. *(ES; EN/PT en Sprint 12)*
- [ ] **Revisar:** estructura/estilos coinciden con capturas.
- [ ] **Validar:** `npm run build` sin errores + revisión visual.

---

## Sprint 2 — Navegación, Sectores, correo (PDF páginas 13–14)

**Archivos:** `src/data/navigation.ts`, `src/components/navigation/Header.astro`, `src/pages/sectores.astro` (+ `en/pt`), `src/components/Footer.astro`, `src/data/contacto.ts`.

- [x] **P13 — Menú Servicios:** quitar `Reducción del OPEX` y `Almacenes Inteligentes`; agregar:
  - Disposición final de residuos peligrosos y no peligrosos
  - Tratamiento y disposición final de biocontaminados
  - Saneamiento ambiental
  - Logística verde de residuos
  - Consultoría ambiental
- [x] **P13 — Eliminar toda la ventana de Sectores:** quitar ítem "Sectores" del nav y redirigir `/sectores` → home (ES/EN/PT, 301).
- [x] **P14 — Correo:** agregar `mg.azulsostenibleoficial@gmail.com` donde se listan correos (contacto/footer).
- [x] **P34 — Nuevos ítems de menú:** `Infraestructura` e `Inversionistas` agregados al nav (ES/EN/PT); enlazan a `/infraestructura` y `/inversionistas` (páginas en Sprints 10 y 11).
- [ ] **Revisar:** menú desktop y móvil en los 3 idiomas.
- [ ] **Validar:** build + navegación sin enlaces rotos.

---

## Sprint 3 — Página Reclasificación de Residuos Peligrosos (PDF páginas 15–17)

**Archivos:** `src/pages/servicios/reclasificacion-de-residuos.astro`, `src/sections/Reclasificacion*.astro`, `src/data/reclasificacion.ts`, `src/i18n/ui.ts`.

- [x] **P15:** cambiar la imagen principal/hero de la página (`hero-operarios.png`).
- [x] **P16:** cambiar solo el texto de la sección "La reclasificación convierte…" (imagen intacta) y en la sección de la guía mostrar la **imagen completa** (`object-contain`).
- [x] **P17:** agregar 2 resoluciones nuevas:
  - `INFORME N° D000255-2026-MINAM/VMGA/DGCA/DCCSQ – UM. CARAHUACRA`
  - `INFORME N° D000258-2026-MINAM/VMGA/DGCA/DCCSQ – UM. SAN CRISTOBAL`
  - Corregir separador: usar `–` antes de `UM. ...` (antes iba junto).
- [ ] **Revisar:** imágenes y listado de resoluciones.
- [ ] **Validar:** build + revisión visual.

---

## Sprint 4 — Página Caracterización de Residuos Sólidos (PDF páginas 18–21)

**Archivos:** `src/pages/servicios/caracterizacion-de-residuos.astro`, `src/sections/Caracterizacion*.astro`, `src/data/caracterizacion.ts`, `src/i18n/ui.ts`.

- [x] **P18:** cambiar estructura de la portada (hero) según captura.
- [x] **P19:** agregar más imágenes como **carrusel** (la imagen principal se mantiene) y cambiar los 2 textos indicados.
- [x] **P20:** cambiar estructura de "¿Qué incluye nuestro servicio de caracterización?" según nuevos textos y 3 bloques:
  - Muestreo y medición en campo
  - Análisis técnico y clasificación
  - Informe técnico y propuestas de mejora
  - (mantener "Válido para fiscalización")
- [x] **P21:** imagen **completa** (no cortada) y eliminar la palabra/label `GUÍA PRÁCTICA`.
- [ ] **Revisar:** capturas vs. resultado.
- [ ] **Validar:** build + revisión visual.

---

## Sprint 5 — Nueva página: Logística Verde de Residuos (PDF páginas 22–24)

**Archivos nuevos:** `src/pages/servicios/logistica-verde.astro`, secciones `src/sections/LogisticaVerde*.astro`, `src/data/logistica-verde.ts`; enlace en nav.

- [x] **P22:** hero/portada:
  - Título: "Gestión integral de residuos peligrosos y no peligrosos"
  - Descripción: "Brindamos transporte y disposición segura de residuos, con el cumplimiento de la normativa ambiental y trazabilidad en cada etapa."
  - Tags: Transporte seguro · Cumplimiento normativo · Trazabilidad del servicio
  - CTAs: `Solicitar Cotización` / `Hablar con un Experto`
- [x] **P23:** "Gestión integral de diferentes tipos de residuos" (Residuos Peligrosos, No Peligrosos, NFU, RAEE, Tierra impregnada con hidrocarburos, Desmonte limpio, RCD, Otros) + "Nuestro servicio / Gestionamos de forma segura tu cadena de residuos" con 4 bloques (Recolección y transporte seguro, Cumplimiento normativo, Disposición final responsable, Operación segura).
- [x] **P24:** "Impacto Directo en su Rentabilidad" + "¿Por qué elegirnos? Un aliado confiable..." (6 bloques numerados 01–06), frase destacada y CTA.
- [ ] **Revisar:** contenido completo, imágenes y responsive.
- [ ] **Validar:** build + navegación + revisión visual.

---

## Sprint 6 — Nueva página: Saneamiento Ambiental (PDF páginas 25–26)

**Archivos nuevos:** `src/pages/servicios/saneamiento-ambiental.astro`, secciones `Saneamiento*.astro`, `src/data/saneamiento.ts`; enlace en nav.

- [x] **P25:** hero/portada "Saneamiento ambiental" + CTA (`Solicita tu servicio`, `Ver detalles del servicio`) y sección "¿Qué es el Saneamiento Ambiental?" con 3 bullets. Imágenes como **carrusel**.
- [x] **P26:** "Ingeniería Aplicada al Saneamiento Ambiental" (4 features), "Control de cada intervención" (4 pasos), "¿Qué gana tu empresa?" (5), "¿Qué servicios realizamos?" (6 servicios: Limpieza y mantenimiento de pozas/biodigestores/silos, Succión de aguas residuales, Desratización, Fumigación e higienización, Succión de lodos residuales, Limpieza industrial).
- [ ] **Revisar:** carrusel de imágenes + contenido.
- [ ] **Validar:** build + navegación + revisión visual.

---

## Sprint 7 — Nueva página: Consultoría Ambiental (PDF páginas 27–29)

**Archivos nuevos:** `src/pages/servicios/consultoria-ambiental.astro`, secciones `Consultoria*.astro`, `src/data/consultoria.ts`; enlace en nav.

- [x] **P27:** hero/portada "Soluciones para una gestión ambiental responsable" + CTAs (`Ver servicios`, `Solicitar asesoría`).
- [x] **P28:** "¿Qué es la consultoría en gestión ambiental?" + 3 bullets; imagen como **carrusel**.
- [x] **P29:** "¿Por qué trabajar con nosotros?" (6), "Empresas que nos recomiendan / 100%", "¿Qué gana tu empresa?" (5), "¿Qué servicios realizamos?" (6).
- [ ] **Revisar:** carrusel + contenido.
- [ ] **Validar:** build + navegación + revisión visual.

---

## Sprint 8 — Nueva página: Disposición Final de Residuos Peligrosos y No Peligrosos (PDF páginas 30–31)

**Archivos nuevos:** `src/pages/servicios/disposicion-final.astro`, secciones `DisposicionFinal*.astro`, `src/data/disposicion-final.ts`; enlace en nav.

- [x] **P30:** hero/portada "Disposición final de residuos peligrosos y no peligrosos", "¿En qué consiste?", CTAs.
- [x] **P31:** "Una disposición final segura hoy, para un futuro más limpio." + "¿Qué gana tu empresa?" (4) + stats (100%, 0, 24/7, 100%).
- [ ] **Revisar:** contenido y stats animados (si aplica).
- [ ] **Validar:** build + navegación + revisión visual.

---

## Sprint 9 — Nueva página: Tratamiento y Disposición Final de Residuos Biocontaminados (PDF páginas 32–33)

**Archivos nuevos:** `src/pages/servicios/tratamiento-biocontaminados.astro`, secciones `Biocontaminados*.astro`, `src/data/biocontaminados.ts`; enlace en nav.

- [x] **P32:** hero/portada "Tratamiento y Disposición Final de Residuos Biocontaminados" + CTAs (`Solicitar cotización`, `Hablar con un experto`) + sección "Infraestructura Especializada" (`Conocer la infraestructura`).
- [x] **P33:** "Beneficios" (6), "¿Qué incluye nuestro Servicio?" (6 pasos 01–06), "Nuestro Servicio..." (3 bloques).
- [ ] **Revisar:** contenido y estructura.
- [ ] **Validar:** build + navegación + revisión visual.

---

## Sprint 10 — Página Infraestructura + cambios en Acreditaciones (PDF páginas 34–36)

**Archivos:** `src/pages/acreditaciones.astro`, `src/sections/Acreditaciones*.astro`, **nuevo** `src/pages/infraestructura.astro` + secciones `Infraestructura*.astro`, `src/data/infraestructura.ts`, nav.

- [x] **P34 — Acreditaciones:** actualizar la tarjeta "Operaciones Autorizadas por el Estado Peruano" (texto/ícono y botones `ABRIR ALCANCE` / `ABRIR REGISTRO AUTORITATIVO`).
- [x] **P34 — Menú:** agregar `Infraestructura` en la navegación.
- [x] **P35–36 — Nueva página Infraestructura:** "Nuestra Infraestructura en Piura", autorización `EO-RS-00200-2021`, "Predio Rural San Miguel, La Huaca, Paita – Piura".
  - Datos: `10 ha` área del proyecto, `5 ha` área autorizada, `3` celdas proyectadas, `MINAM` registro EO-RS.
  - Links: "Abrir alcance" (mismo documento) y "Abrir registro autoritativo" → `https://drive.google.com/file/d/1UQGJPTWAW4IINVMDEOZZPTPQTXDMACLA/view?usp=sharing`.
  - Secciones: "Infraestructura que respalda una gestión ambiental segura", "Nuestra Infraestructura en Piura" (Planta de tratamiento / Celdas de seguridad), etc.
- [ ] **Revisar:** enlaces externos y datos.
- [ ] **Validar:** build + navegación + revisión visual.

---

## Sprint 11 — Nueva página: Inversionistas (PDF páginas 37–38)

**Archivos nuevos:** `src/pages/inversionistas.astro`, secciones `Inversionistas*.astro`, `src/data/inversionistas.ts`; enlace en nav.

- [x] **P37:** hero "Invierta en Infraestructura Ambiental Sostenible", "Planta de Gestión de Residuos", métricas (`5 ha` área autorizada, instrumentos habilitantes, alta proyección de rentabilidad, aporte a la economía circular) + CTA `Quiero invertir` / `Conocer oportunidades de inversión`. Menciones Piura, Bagua, Lima.
- [x] **P38:** "Sea parte del desarrollo de nuestra infraestructura ambiental en el Perú": proyectos:
  - Chilca – Lima: Planta de Tratamiento de Residuos Hospitalarios.
  - Bagua Grande – Amazonas: Escombrera y Planta de Valorización Progresiva (RCD), 100 ha.
  - (revisar Piura/otros bloques de la captura).
- [ ] **Revisar:** contenido y CTAs.
- [ ] **Validar:** build + navegación + revisión visual.

---

## Sprint 12 — i18n EN/PT, SEO y QA final

- [x] Traducir al inglés y portugués todo el contenido nuevo (datos de las 7 páginas nuevas, FAQ de Nosotros, resoluciones de Reclasificación, `ui.ts` y `navigation.ts`).
- [x] Crear réplicas de páginas nuevas en `src/pages/en/` y `src/pages/pt/` con `lang`, `alternates` (hreflang) y `getBasePath` (14 páginas espejo).
- [x] `getAlternates` genera hreflang para las nuevas rutas (verificado ES/EN/PT + x-default). No hay integración de sitemap configurada en el proyecto.
- [x] Optimizar imágenes nuevas: convertidas a JPG (calidad 82, máx. 1600px) en `public/web` y `public/servicios-carousel` (~45 MB → ~8 MB) con referencias actualizadas; `alt` descriptivos.
- [x] QA final: `npm run build` (0 errores), verificado menú/nav y páginas EN/PT; revisión visual pendiente del usuario.
- [x] Documentar cambios en `docs/decisions.md` (DD-027).

---

## Preguntas / puntos a confirmar durante la implementación

1. **Rutas (slugs)** de las nuevas páginas de servicio: propuesta
   - `/servicios/logistica-verde`
   - `/servicios/saneamiento-ambiental`
   - `/servicios/consultoria-ambiental`
   - `/servicios/disposicion-final`
   - `/servicios/tratamiento-biocontaminados`
   - `/infraestructura`
   - `/inversionistas`
2. ¿`/sectores` se elimina por completo o se redirige a la home?
3. Confirmar mapeo de cada imagen UUID/`descarga*.png` a su sección (Sprint 0).
4. Las páginas 39–41 del PDF no tienen texto; confirmar si contienen requerimientos visuales adicionales.
