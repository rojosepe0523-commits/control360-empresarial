"""Genera src/data/demo-data.ts con datos FICTICIOS deterministas para la demo.
Uso: python3 scripts/generate-data.py
Todos los valores son inventados (Constructora Horizonte S.A.S. es ficticia)."""
import json, random, pathlib

random.seed(360)
M = 1_000_000
RUBROS = ["Materiales", "Mano de obra", "Equipos y maquinaria", "Subcontratos", "Gastos generales"]

projects = [
  dict(codigo="HZ-2401", nombre="Edificio residencial Mirador del Río", ciudad="Cali", tipo="Vivienda",
       responsable="Carolina Restrepo", inicio="2026-01-12", fin="2027-06-30", estado="En ejecución", avance=64,
       split=[0.38,0.25,0.09,0.20,0.08], inicial=12_400, ejec=0.585, comp=0.17, meses=(1,12),
       mods=[("2026-05-20","Subcontratos","Ajuste de fachada ventilada solicitado por el cliente",520),
             ("2026-09-08","Materiales","Mayores cantidades de acero de refuerzo",330)]),
  dict(codigo="HZ-2402", nombre="Centro logístico Palmira Norte", ciudad="Palmira", tipo="Industrial",
       responsable="Julián Arboleda", inicio="2026-02-02", fin="2027-03-31", estado="En riesgo", avance=48,
       split=[0.34,0.22,0.14,0.22,0.08], inicial=8_900, ejec=0.70, comp=0.22, meses=(2,12),
       mods=[("2026-04-15","Equipos y maquinaria","Ampliación de patio de maniobras",700),
             ("2026-08-27","Subcontratos","Red contra incendios adicional",500)]),
  dict(codigo="HZ-2403", nombre="Rehabilitación vía veredal El Carmen", ciudad="Dagua", tipo="Infraestructura vial",
       responsable="Mónica Salazar", inicio="2026-05-04", fin="2027-04-30", estado="En ejecución", avance=37,
       split=[0.30,0.20,0.28,0.14,0.08], inicial=3_650, ejec=0.33, comp=0.20, meses=(5,12), mods=[]),
  dict(codigo="HZ-2404", nombre="Colegio Los Almendros – Bloque A", ciudad="Jamundí", tipo="Institucional",
       responsable="Diego Cárdenas", inicio="2026-10-05", fin="2027-12-15", estado="Planeación", avance=6,
       split=[0.36,0.24,0.10,0.22,0.08], inicial=5_200, ejec=0.05, comp=0.09, meses=(10,12),
       mods=[("2026-11-18","Gastos generales","Reducción de alcance: se excluye cerramiento perimetral",-150)]),
  dict(codigo="HZ-2405", nombre="Bodega industrial Yumbo – Etapa II", ciudad="Yumbo", tipo="Industrial",
       responsable="Natalia Quintero", inicio="2026-01-19", fin="2026-09-30", estado="Finalizado", avance=100,
       split=[0.40,0.24,0.10,0.18,0.08], inicial=4_100, ejec=0.968, comp=0.0, meses=(1,9),
       mods=[("2026-06-10","Materiales","Cambio de especificación de cubierta termoacústica",320)]),
]

conceptos = {
 "Materiales": ["Concreto premezclado","Acero de refuerzo","Bloque y mortero","Tubería y accesorios","Agregados pétreos","Cubierta y perfilería"],
 "Mano de obra": ["Nómina de obra","Cuadrilla de estructura","Cuadrilla de acabados","Horas extra de vaciado"],
 "Equipos y maquinaria": ["Alquiler de grúa torre","Alquiler de retroexcavadora","Formaleta metálica","Vibro-compactador"],
 "Subcontratos": ["Instalaciones eléctricas","Instalaciones hidrosanitarias","Estudio de suelos","Carpintería metálica"],
 "Gastos generales": ["Campamento y servicios","Seguridad y vigilancia","Pólizas y licencias","Topografía"],
}

def r100k(x):  # redondeo a $100.000
    return int(round(x / 100_000)) * 100_000

out_projects, movimientos, compromisos = [], [], []
mid = cid = 1
for p in projects:
    ini = {r: r100k(p["inicial"] * M * s) for r, s in zip(RUBROS, p["split"])}
    diff = p["inicial"] * M - sum(ini.values()); ini["Materiales"] += diff
    mods = [dict(id=f"MOD-{p['codigo'][3:]}-{i+1}", fecha=f, rubro=r, descripcion=d, valor=v*M) for i,(f,r,d,v) in enumerate(p["mods"])]
    act = {r: ini[r] + sum(m["valor"] for m in mods if m["rubro"] == r) for r in RUBROS}
    m0, m1 = p["meses"]; months = list(range(m0, m1+1))
    # curva S simple
    w = [ (i+1) * (len(months)-i) + random.uniform(0,2) for i in range(len(months)) ]
    for r in RUBROS:
        target = r100k(act[r] * p["ejec"] * random.uniform(0.92, 1.08))
        if p["codigo"] == "HZ-2405": target = r100k(act[r] * p["ejec"])
        parts = [r100k(target * wi / sum(w)) for wi in w]
        parts[-1] += target - sum(parts)
        for mth, val in zip(months, parts):
            if val <= 0: continue
            day = 12 if mth == 12 else random.randint(5, 27)
            movimientos.append(dict(id=f"EJ-{mid:04d}", proyecto=p["codigo"], rubro=r, fecha=f"2026-{mth:02d}-{day:02d}",
                                    concepto=random.choice(conceptos[r]), valor=val)); mid += 1
        if p["comp"] > 0:
            c = r100k(act[r] * p["comp"] * random.uniform(0.85, 1.15))
            if p["codigo"] == "HZ-2402" and r == "Subcontratos":
                c = r100k(act[r] * 0.33)  # sobrecompromiso deliberado para mostrar alerta
            compromisos.append(dict(id=f"CO-{cid:03d}", proyecto=p["codigo"], rubro=r,
                                    descripcion=f"Orden/contrato vigente – {random.choice(conceptos[r]).lower()}", valor=c)); cid += 1
    out_projects.append(dict(codigo=p["codigo"], nombre=p["nombre"], ciudad=p["ciudad"], tipo=p["tipo"],
        responsable=p["responsable"], fechaInicio=p["inicio"], fechaFin=p["fin"], estado=p["estado"],
        avanceFisico=p["avance"], presupuestoInicial=ini, modificaciones=mods))

def h(f, e, u, n=""): return dict(fecha=f, estado=e, usuario=u, nota=n)
compras = [
 ("SC-0101","HZ-2401","Materiales","Andrea Gómez","Acero de refuerzo 1/2\" – piso 9",186.4,"2026-12-01","Pendiente de aprobación"),
 ("SC-0102","HZ-2401","Equipos y maquinaria","Andrea Gómez","Extensión alquiler grúa torre (enero)",48.0,"2026-12-03","Borrador"),
 ("SC-0103","HZ-2401","Subcontratos","Felipe Ospina","Suministro e instalación de ascensores – anticipo",420.0,"2026-11-14","Aprobada"),
 ("SC-0104","HZ-2401","Materiales","Andrea Gómez","Cerámica para zonas comunes",92.7,"2026-10-22","Ejecutada"),
 ("SC-0105","HZ-2402","Subcontratos","Sandra Lozano","Montaje de estructura metálica nave 2",265.0,"2026-12-05","Pendiente de aprobación"),
 ("SC-0106","HZ-2402","Materiales","Sandra Lozano","Panel sándwich para cerramiento lateral",143.2,"2026-12-09","Pendiente de aprobación"),
 ("SC-0107","HZ-2402","Equipos y maquinaria","Camilo Herrera","Alquiler de manipulador telescópico",36.5,"2026-11-20","Rechazada"),
 ("SC-0108","HZ-2402","Materiales","Sandra Lozano","Concreto 4000 psi – placa de piso",210.8,"2026-10-30","Ejecutada"),
 ("SC-0109","HZ-2403","Materiales","Camilo Herrera","Mezcla asfáltica tramo K2+100 – K3+400",312.0,"2026-12-10","Pendiente de aprobación"),
 ("SC-0110","HZ-2403","Equipos y maquinaria","Camilo Herrera","Alquiler motoniveladora (30 días)",58.6,"2026-11-25","Aprobada"),
 ("SC-0111","HZ-2403","Gastos generales","Mónica Salazar","Señalización temporal de obra",14.9,"2026-12-11","Borrador"),
 ("SC-0112","HZ-2404","Subcontratos","Diego Cárdenas","Estudio de suelos complementario",38.4,"2026-11-28","Pendiente de aprobación"),
 ("SC-0113","HZ-2404","Gastos generales","Diego Cárdenas","Cerramiento provisional y campamento",61.0,"2026-11-06","Aprobada"),
 ("SC-0114","HZ-2405","Materiales","Natalia Quintero","Pintura epóxica de piso – remate final",27.3,"2026-09-12","Ejecutada"),
]
out_compras = []
for num, pr, ru, sol, desc, val, fecha, est in compras:
    hist = [h(fecha, "Borrador", sol, "Solicitud creada")]
    if est != "Borrador": hist.append(h(fecha, "Pendiente de aprobación", sol, "Enviada a aprobación"))
    if est in ("Aprobada","Ejecutada"): hist.append(h(fecha, "Aprobada", "Coordinación de compras", "Aprobación registrada en la demo"))
    if est == "Rechazada": hist.append(h(fecha, "Rechazada", "Coordinación de compras", "Se solicita cotización comparativa"))
    if est == "Ejecutada": hist.append(h(fecha, "Ejecutada", "Coordinación de compras", "Recepción a satisfacción registrada"))
    out_compras.append(dict(numero=num, proyecto=pr, rubro=ru, solicitante=sol, descripcion=desc, valor=r100k(val*M), fecha=fecha, estado=est, historial=hist))

acts = [
 ("AC-001","HZ-2401","Vaciado de placa piso 9","Felipe Ospina","2026-12-10","Alta","Completada"),
 ("AC-002","HZ-2401","Instalación de redes hidrosanitarias pisos 5–7","Felipe Ospina","2026-12-12","Media","En curso"),
 ("AC-003","HZ-2401","Revisión de planos de fachada con interventoría","Carolina Restrepo","2026-12-20","Media","Pendiente"),
 ("AC-004","HZ-2401","Entrega de informe mensual al cliente","Carolina Restrepo","2026-12-05","Alta","Completada"),
 ("AC-005","HZ-2402","Montaje de cerchas nave 2","Sandra Lozano","2026-12-08","Alta","Bloqueada"),
 ("AC-006","HZ-2402","Reprogramación de cronograma por mayores cantidades","Julián Arboleda","2026-12-11","Alta","En curso"),
 ("AC-007","HZ-2402","Pruebas hidrostáticas red contra incendios","Camilo Herrera","2026-12-28","Media","Pendiente"),
 ("AC-008","HZ-2402","Conciliación de cantidades con subcontratista","Julián Arboleda","2026-11-30","Alta","Pendiente"),
 ("AC-009","HZ-2403","Fresado y bacheo tramo K1+000 – K2+100","Camilo Herrera","2026-12-14","Alta","En curso"),
 ("AC-010","HZ-2403","Socialización con la comunidad de la vereda","Mónica Salazar","2026-12-18","Media","Pendiente"),
 ("AC-011","HZ-2403","Ensayos de densidad de base granular","Camilo Herrera","2026-12-02","Media","Completada"),
 ("AC-012","HZ-2404","Radicación de licencia de construcción","Diego Cárdenas","2026-12-09","Alta","En curso"),
 ("AC-013","HZ-2404","Contratación de estudio de suelos complementario","Diego Cárdenas","2026-12-22","Media","Pendiente"),
 ("AC-014","HZ-2404","Plan de manejo de tráfico","Mónica Salazar","2027-01-15","Baja","Pendiente"),
 ("AC-015","HZ-2405","Liquidación del contrato con el cliente","Natalia Quintero","2026-12-19","Media","En curso"),
 ("AC-016","HZ-2405","Entrega de manuales de operación","Natalia Quintero","2026-10-15","Baja","Completada"),
 ("AC-017","HZ-2401","Actualizar flujo de caja del proyecto","Carolina Restrepo","2026-12-13","Media","Pendiente"),
 ("AC-018","HZ-2403","Gestión de permiso de ocupación de cauce","Mónica Salazar","2026-12-23","Alta","Bloqueada"),
]
out_acts = [dict(id=a, proyecto=p, titulo=t, responsable=r, vencimiento=v, prioridad=pr, estado=e) for a,p,t,r,v,pr,e in acts]

data = dict(fechaCorte="2026-12-15", empresa="Constructora Horizonte S.A.S.", rubros=RUBROS,
            proyectos=out_projects, ejecuciones=movimientos, compromisos=compromisos, compras=out_compras, actividades=out_acts)
ts = ("// ARCHIVO GENERADO por scripts/generate-data.py — DATOS FICTICIOS para demostración.\n"
      "// Constructora Horizonte S.A.S. y todas las personas, proyectos y valores son inventados.\n"
      "import type { DemoData } from \"@/lib/types\";\n\n"
      f"export const demoData: DemoData = {json.dumps(data, ensure_ascii=False, indent=2)};\n")
pathlib.Path(__file__).resolve().parent.parent.joinpath("src/data/demo-data.ts").write_text(ts, encoding="utf-8")
print("ok", len(movimientos), "ejecuciones", len(compromisos), "compromisos")
