// ARCHIVO GENERADO por scripts/generate-data.py — DATOS FICTICIOS para demostración.
// Constructora Horizonte S.A.S. y todas las personas, proyectos y valores son inventados.
import type { DemoData } from "@/lib/types";

export const demoData: DemoData = {
  "fechaCorte": "2026-12-15",
  "empresa": "Constructora Horizonte S.A.S.",
  "rubros": [
    "Materiales",
    "Mano de obra",
    "Equipos y maquinaria",
    "Subcontratos",
    "Gastos generales"
  ],
  "proyectos": [
    {
      "codigo": "HZ-2401",
      "nombre": "Edificio residencial Mirador del Río",
      "ciudad": "Cali",
      "tipo": "Vivienda",
      "responsable": "Carolina Restrepo",
      "fechaInicio": "2026-01-12",
      "fechaFin": "2027-06-30",
      "estado": "En ejecución",
      "avanceFisico": 64,
      "presupuestoInicial": {
        "Materiales": 4712000000,
        "Mano de obra": 3100000000,
        "Equipos y maquinaria": 1116000000,
        "Subcontratos": 2480000000,
        "Gastos generales": 992000000
      },
      "modificaciones": [
        {
          "id": "MOD-2401-1",
          "fecha": "2026-05-20",
          "rubro": "Subcontratos",
          "descripcion": "Ajuste de fachada ventilada solicitado por el cliente",
          "valor": 520000000
        },
        {
          "id": "MOD-2401-2",
          "fecha": "2026-09-08",
          "rubro": "Materiales",
          "descripcion": "Mayores cantidades de acero de refuerzo",
          "valor": 330000000
        }
      ]
    },
    {
      "codigo": "HZ-2402",
      "nombre": "Centro logístico Palmira Norte",
      "ciudad": "Palmira",
      "tipo": "Industrial",
      "responsable": "Julián Arboleda",
      "fechaInicio": "2026-02-02",
      "fechaFin": "2027-03-31",
      "estado": "En riesgo",
      "avanceFisico": 48,
      "presupuestoInicial": {
        "Materiales": 3026000000,
        "Mano de obra": 1958000000,
        "Equipos y maquinaria": 1246000000,
        "Subcontratos": 1958000000,
        "Gastos generales": 712000000
      },
      "modificaciones": [
        {
          "id": "MOD-2402-1",
          "fecha": "2026-04-15",
          "rubro": "Equipos y maquinaria",
          "descripcion": "Ampliación de patio de maniobras",
          "valor": 700000000
        },
        {
          "id": "MOD-2402-2",
          "fecha": "2026-08-27",
          "rubro": "Subcontratos",
          "descripcion": "Red contra incendios adicional",
          "valor": 500000000
        }
      ]
    },
    {
      "codigo": "HZ-2403",
      "nombre": "Rehabilitación vía veredal El Carmen",
      "ciudad": "Dagua",
      "tipo": "Infraestructura vial",
      "responsable": "Mónica Salazar",
      "fechaInicio": "2026-05-04",
      "fechaFin": "2027-04-30",
      "estado": "En ejecución",
      "avanceFisico": 37,
      "presupuestoInicial": {
        "Materiales": 1095000000,
        "Mano de obra": 730000000,
        "Equipos y maquinaria": 1022000000,
        "Subcontratos": 511000000,
        "Gastos generales": 292000000
      },
      "modificaciones": []
    },
    {
      "codigo": "HZ-2404",
      "nombre": "Colegio Los Almendros – Bloque A",
      "ciudad": "Jamundí",
      "tipo": "Institucional",
      "responsable": "Diego Cárdenas",
      "fechaInicio": "2026-10-05",
      "fechaFin": "2027-12-15",
      "estado": "Planeación",
      "avanceFisico": 6,
      "presupuestoInicial": {
        "Materiales": 1872000000,
        "Mano de obra": 1248000000,
        "Equipos y maquinaria": 520000000,
        "Subcontratos": 1144000000,
        "Gastos generales": 416000000
      },
      "modificaciones": [
        {
          "id": "MOD-2404-1",
          "fecha": "2026-11-18",
          "rubro": "Gastos generales",
          "descripcion": "Reducción de alcance: se excluye cerramiento perimetral",
          "valor": -150000000
        }
      ]
    },
    {
      "codigo": "HZ-2405",
      "nombre": "Bodega industrial Yumbo – Etapa II",
      "ciudad": "Yumbo",
      "tipo": "Industrial",
      "responsable": "Natalia Quintero",
      "fechaInicio": "2026-01-19",
      "fechaFin": "2026-09-30",
      "estado": "Finalizado",
      "avanceFisico": 100,
      "presupuestoInicial": {
        "Materiales": 1640000000,
        "Mano de obra": 984000000,
        "Equipos y maquinaria": 410000000,
        "Subcontratos": 738000000,
        "Gastos generales": 328000000
      },
      "modificaciones": [
        {
          "id": "MOD-2405-1",
          "fecha": "2026-06-10",
          "rubro": "Materiales",
          "descripcion": "Cambio de especificación de cubierta termoacústica",
          "valor": 320000000
        }
      ]
    }
  ],
  "ejecuciones": [
    {
      "id": "EJ-0001",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-01-22",
      "concepto": "Agregados pétreos",
      "valor": 108200000
    },
    {
      "id": "EJ-0002",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-02-24",
      "concepto": "Tubería y accesorios",
      "valor": 176800000
    },
    {
      "id": "EJ-0003",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-03-20",
      "concepto": "Bloque y mortero",
      "valor": 248800000
    },
    {
      "id": "EJ-0004",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-04-25",
      "concepto": "Acero de refuerzo",
      "valor": 282700000
    },
    {
      "id": "EJ-0005",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-05-13",
      "concepto": "Bloque y mortero",
      "valor": 315900000
    },
    {
      "id": "EJ-0006",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-06-14",
      "concepto": "Acero de refuerzo",
      "valor": 330600000
    },
    {
      "id": "EJ-0007",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-07-15",
      "concepto": "Tubería y accesorios",
      "valor": 342400000
    },
    {
      "id": "EJ-0008",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-08-07",
      "concepto": "Cubierta y perfilería",
      "valor": 313900000
    },
    {
      "id": "EJ-0009",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-09-27",
      "concepto": "Acero de refuerzo",
      "valor": 294200000
    },
    {
      "id": "EJ-0010",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-10-18",
      "concepto": "Tubería y accesorios",
      "valor": 235500000
    },
    {
      "id": "EJ-0011",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-11-14",
      "concepto": "Concreto premezclado",
      "valor": 173800000
    },
    {
      "id": "EJ-0012",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "fecha": "2026-12-12",
      "concepto": "Agregados pétreos",
      "valor": 105900000
    },
    {
      "id": "EJ-0013",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-01-15",
      "concepto": "Cuadrilla de acabados",
      "valor": 67500000
    },
    {
      "id": "EJ-0014",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-02-14",
      "concepto": "Cuadrilla de estructura",
      "valor": 110200000
    },
    {
      "id": "EJ-0015",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-03-25",
      "concepto": "Horas extra de vaciado",
      "valor": 155200000
    },
    {
      "id": "EJ-0016",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-04-08",
      "concepto": "Nómina de obra",
      "valor": 176300000
    },
    {
      "id": "EJ-0017",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-05-18",
      "concepto": "Nómina de obra",
      "valor": 197000000
    },
    {
      "id": "EJ-0018",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-06-07",
      "concepto": "Cuadrilla de estructura",
      "valor": 206100000
    },
    {
      "id": "EJ-0019",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-07-16",
      "concepto": "Nómina de obra",
      "valor": 213500000
    },
    {
      "id": "EJ-0020",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-08-15",
      "concepto": "Cuadrilla de estructura",
      "valor": 195700000
    },
    {
      "id": "EJ-0021",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-09-08",
      "concepto": "Horas extra de vaciado",
      "valor": 183500000
    },
    {
      "id": "EJ-0022",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-10-10",
      "concepto": "Cuadrilla de estructura",
      "valor": 146900000
    },
    {
      "id": "EJ-0023",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-11-19",
      "concepto": "Nómina de obra",
      "valor": 108400000
    },
    {
      "id": "EJ-0024",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "fecha": "2026-12-12",
      "concepto": "Horas extra de vaciado",
      "valor": 65900000
    },
    {
      "id": "EJ-0025",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-01-23",
      "concepto": "Vibro-compactador",
      "valor": 24500000
    },
    {
      "id": "EJ-0026",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-02-13",
      "concepto": "Vibro-compactador",
      "valor": 40000000
    },
    {
      "id": "EJ-0027",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-03-12",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 56300000
    },
    {
      "id": "EJ-0028",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-04-26",
      "concepto": "Alquiler de grúa torre",
      "valor": 63900000
    },
    {
      "id": "EJ-0029",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-05-09",
      "concepto": "Alquiler de grúa torre",
      "valor": 71400000
    },
    {
      "id": "EJ-0030",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-06-27",
      "concepto": "Vibro-compactador",
      "valor": 74800000
    },
    {
      "id": "EJ-0031",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-07-23",
      "concepto": "Alquiler de grúa torre",
      "valor": 77400000
    },
    {
      "id": "EJ-0032",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-08-14",
      "concepto": "Alquiler de grúa torre",
      "valor": 71000000
    },
    {
      "id": "EJ-0033",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-09-22",
      "concepto": "Formaleta metálica",
      "valor": 66600000
    },
    {
      "id": "EJ-0034",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-10-05",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 53300000
    },
    {
      "id": "EJ-0035",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-11-21",
      "concepto": "Alquiler de grúa torre",
      "valor": 39300000
    },
    {
      "id": "EJ-0036",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-12-12",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 23900000
    },
    {
      "id": "EJ-0037",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-01-09",
      "concepto": "Estudio de suelos",
      "valor": 69400000
    },
    {
      "id": "EJ-0038",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-02-05",
      "concepto": "Instalaciones eléctricas",
      "valor": 113400000
    },
    {
      "id": "EJ-0039",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-03-15",
      "concepto": "Instalaciones hidrosanitarias",
      "valor": 159600000
    },
    {
      "id": "EJ-0040",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-04-09",
      "concepto": "Carpintería metálica",
      "valor": 181300000
    },
    {
      "id": "EJ-0041",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-05-20",
      "concepto": "Estudio de suelos",
      "valor": 202600000
    },
    {
      "id": "EJ-0042",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-06-14",
      "concepto": "Carpintería metálica",
      "valor": 212000000
    },
    {
      "id": "EJ-0043",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-07-17",
      "concepto": "Instalaciones eléctricas",
      "valor": 219600000
    },
    {
      "id": "EJ-0044",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-08-25",
      "concepto": "Instalaciones eléctricas",
      "valor": 201300000
    },
    {
      "id": "EJ-0045",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-09-17",
      "concepto": "Instalaciones eléctricas",
      "valor": 188700000
    },
    {
      "id": "EJ-0046",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-10-13",
      "concepto": "Instalaciones eléctricas",
      "valor": 151000000
    },
    {
      "id": "EJ-0047",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-11-25",
      "concepto": "Instalaciones hidrosanitarias",
      "valor": 111500000
    },
    {
      "id": "EJ-0048",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "fecha": "2026-12-12",
      "concepto": "Instalaciones hidrosanitarias",
      "valor": 67800000
    },
    {
      "id": "EJ-0049",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-01-16",
      "concepto": "Campamento y servicios",
      "valor": 21500000
    },
    {
      "id": "EJ-0050",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-02-18",
      "concepto": "Pólizas y licencias",
      "valor": 35100000
    },
    {
      "id": "EJ-0051",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-03-12",
      "concepto": "Pólizas y licencias",
      "valor": 49400000
    },
    {
      "id": "EJ-0052",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-04-05",
      "concepto": "Pólizas y licencias",
      "valor": 56200000
    },
    {
      "id": "EJ-0053",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-05-14",
      "concepto": "Topografía",
      "valor": 62700000
    },
    {
      "id": "EJ-0054",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-06-25",
      "concepto": "Campamento y servicios",
      "valor": 65700000
    },
    {
      "id": "EJ-0055",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-07-26",
      "concepto": "Topografía",
      "valor": 68000000
    },
    {
      "id": "EJ-0056",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-08-25",
      "concepto": "Campamento y servicios",
      "valor": 62300000
    },
    {
      "id": "EJ-0057",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-09-14",
      "concepto": "Seguridad y vigilancia",
      "valor": 58400000
    },
    {
      "id": "EJ-0058",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-10-10",
      "concepto": "Pólizas y licencias",
      "valor": 46800000
    },
    {
      "id": "EJ-0059",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-11-20",
      "concepto": "Campamento y servicios",
      "valor": 34500000
    },
    {
      "id": "EJ-0060",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "fecha": "2026-12-12",
      "concepto": "Campamento y servicios",
      "valor": 21100000
    },
    {
      "id": "EJ-0061",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-02-06",
      "concepto": "Concreto premezclado",
      "valor": 84400000
    },
    {
      "id": "EJ-0062",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-03-11",
      "concepto": "Acero de refuerzo",
      "valor": 166100000
    },
    {
      "id": "EJ-0063",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-04-14",
      "concepto": "Cubierta y perfilería",
      "valor": 209200000
    },
    {
      "id": "EJ-0064",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-05-17",
      "concepto": "Acero de refuerzo",
      "valor": 253600000
    },
    {
      "id": "EJ-0065",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-06-17",
      "concepto": "Bloque y mortero",
      "valor": 271900000
    },
    {
      "id": "EJ-0066",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-07-21",
      "concepto": "Tubería y accesorios",
      "valor": 279200000
    },
    {
      "id": "EJ-0067",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-08-23",
      "concepto": "Bloque y mortero",
      "valor": 280600000
    },
    {
      "id": "EJ-0068",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-09-20",
      "concepto": "Concreto premezclado",
      "valor": 245100000
    },
    {
      "id": "EJ-0069",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-10-21",
      "concepto": "Tubería y accesorios",
      "valor": 215400000
    },
    {
      "id": "EJ-0070",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-11-13",
      "concepto": "Agregados pétreos",
      "valor": 159000000
    },
    {
      "id": "EJ-0071",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "fecha": "2026-12-12",
      "concepto": "Concreto premezclado",
      "valor": 87600000
    },
    {
      "id": "EJ-0072",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-02-09",
      "concepto": "Horas extra de vaciado",
      "valor": 52200000
    },
    {
      "id": "EJ-0073",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-03-20",
      "concepto": "Cuadrilla de estructura",
      "valor": 102800000
    },
    {
      "id": "EJ-0074",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-04-14",
      "concepto": "Cuadrilla de estructura",
      "valor": 129400000
    },
    {
      "id": "EJ-0075",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-05-18",
      "concepto": "Nómina de obra",
      "valor": 156900000
    },
    {
      "id": "EJ-0076",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-06-07",
      "concepto": "Horas extra de vaciado",
      "valor": 168200000
    },
    {
      "id": "EJ-0077",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-07-18",
      "concepto": "Cuadrilla de estructura",
      "valor": 172700000
    },
    {
      "id": "EJ-0078",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-08-18",
      "concepto": "Nómina de obra",
      "valor": 173600000
    },
    {
      "id": "EJ-0079",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-09-08",
      "concepto": "Cuadrilla de estructura",
      "valor": 151700000
    },
    {
      "id": "EJ-0080",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-10-19",
      "concepto": "Cuadrilla de estructura",
      "valor": 133300000
    },
    {
      "id": "EJ-0081",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-11-22",
      "concepto": "Cuadrilla de acabados",
      "valor": 98400000
    },
    {
      "id": "EJ-0082",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "fecha": "2026-12-12",
      "concepto": "Cuadrilla de estructura",
      "valor": 54300000
    },
    {
      "id": "EJ-0083",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-02-07",
      "concepto": "Alquiler de grúa torre",
      "valor": 53300000
    },
    {
      "id": "EJ-0084",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-03-24",
      "concepto": "Formaleta metálica",
      "valor": 105000000
    },
    {
      "id": "EJ-0085",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-04-18",
      "concepto": "Formaleta metálica",
      "valor": 132200000
    },
    {
      "id": "EJ-0086",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-05-12",
      "concepto": "Alquiler de grúa torre",
      "valor": 160300000
    },
    {
      "id": "EJ-0087",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-06-26",
      "concepto": "Formaleta metálica",
      "valor": 171800000
    },
    {
      "id": "EJ-0088",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-07-20",
      "concepto": "Vibro-compactador",
      "valor": 176400000
    },
    {
      "id": "EJ-0089",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-08-14",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 177300000
    },
    {
      "id": "EJ-0090",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-09-18",
      "concepto": "Alquiler de grúa torre",
      "valor": 154900000
    },
    {
      "id": "EJ-0091",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-10-21",
      "concepto": "Formaleta metálica",
      "valor": 136100000
    },
    {
      "id": "EJ-0092",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-11-15",
      "concepto": "Alquiler de grúa torre",
      "valor": 100500000
    },
    {
      "id": "EJ-0093",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-12-12",
      "concepto": "Vibro-compactador",
      "valor": 55500000
    },
    {
      "id": "EJ-0094",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-02-26",
      "concepto": "Instalaciones eléctricas",
      "valor": 61300000
    },
    {
      "id": "EJ-0095",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-03-06",
      "concepto": "Carpintería metálica",
      "valor": 120600000
    },
    {
      "id": "EJ-0096",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-04-17",
      "concepto": "Carpintería metálica",
      "valor": 151800000
    },
    {
      "id": "EJ-0097",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-05-24",
      "concepto": "Instalaciones hidrosanitarias",
      "valor": 184100000
    },
    {
      "id": "EJ-0098",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-06-26",
      "concepto": "Estudio de suelos",
      "valor": 197300000
    },
    {
      "id": "EJ-0099",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-07-11",
      "concepto": "Instalaciones eléctricas",
      "valor": 202600000
    },
    {
      "id": "EJ-0100",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-08-23",
      "concepto": "Estudio de suelos",
      "valor": 203700000
    },
    {
      "id": "EJ-0101",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-09-17",
      "concepto": "Instalaciones eléctricas",
      "valor": 177900000
    },
    {
      "id": "EJ-0102",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-10-24",
      "concepto": "Instalaciones hidrosanitarias",
      "valor": 156400000
    },
    {
      "id": "EJ-0103",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-11-16",
      "concepto": "Estudio de suelos",
      "valor": 115400000
    },
    {
      "id": "EJ-0104",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "fecha": "2026-12-12",
      "concepto": "Estudio de suelos",
      "valor": 63600000
    },
    {
      "id": "EJ-0105",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-02-20",
      "concepto": "Pólizas y licencias",
      "valor": 19000000
    },
    {
      "id": "EJ-0106",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-03-18",
      "concepto": "Pólizas y licencias",
      "valor": 37300000
    },
    {
      "id": "EJ-0107",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-04-19",
      "concepto": "Pólizas y licencias",
      "valor": 47000000
    },
    {
      "id": "EJ-0108",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-05-07",
      "concepto": "Seguridad y vigilancia",
      "valor": 57000000
    },
    {
      "id": "EJ-0109",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-06-23",
      "concepto": "Pólizas y licencias",
      "valor": 61100000
    },
    {
      "id": "EJ-0110",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-07-21",
      "concepto": "Pólizas y licencias",
      "valor": 62700000
    },
    {
      "id": "EJ-0111",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-08-10",
      "concepto": "Topografía",
      "valor": 63000000
    },
    {
      "id": "EJ-0112",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-09-11",
      "concepto": "Pólizas y licencias",
      "valor": 55000000
    },
    {
      "id": "EJ-0113",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-10-21",
      "concepto": "Seguridad y vigilancia",
      "valor": 48400000
    },
    {
      "id": "EJ-0114",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-11-19",
      "concepto": "Seguridad y vigilancia",
      "valor": 35700000
    },
    {
      "id": "EJ-0115",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "fecha": "2026-12-12",
      "concepto": "Seguridad y vigilancia",
      "valor": 19600000
    },
    {
      "id": "EJ-0116",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "fecha": "2026-05-07",
      "concepto": "Concreto premezclado",
      "valor": 28300000
    },
    {
      "id": "EJ-0117",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "fecha": "2026-06-07",
      "concepto": "Tubería y accesorios",
      "valor": 42200000
    },
    {
      "id": "EJ-0118",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "fecha": "2026-07-24",
      "concepto": "Bloque y mortero",
      "valor": 58900000
    },
    {
      "id": "EJ-0119",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "fecha": "2026-08-23",
      "concepto": "Agregados pétreos",
      "valor": 61000000
    },
    {
      "id": "EJ-0120",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "fecha": "2026-09-13",
      "concepto": "Concreto premezclado",
      "valor": 64800000
    },
    {
      "id": "EJ-0121",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "fecha": "2026-10-06",
      "concepto": "Agregados pétreos",
      "valor": 55700000
    },
    {
      "id": "EJ-0122",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "fecha": "2026-11-08",
      "concepto": "Agregados pétreos",
      "valor": 46100000
    },
    {
      "id": "EJ-0123",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "fecha": "2026-12-12",
      "concepto": "Tubería y accesorios",
      "valor": 26500000
    },
    {
      "id": "EJ-0124",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "fecha": "2026-05-14",
      "concepto": "Horas extra de vaciado",
      "valor": 18900000
    },
    {
      "id": "EJ-0125",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "fecha": "2026-06-22",
      "concepto": "Horas extra de vaciado",
      "valor": 28000000
    },
    {
      "id": "EJ-0126",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "fecha": "2026-07-25",
      "concepto": "Nómina de obra",
      "valor": 39200000
    },
    {
      "id": "EJ-0127",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "fecha": "2026-08-14",
      "concepto": "Horas extra de vaciado",
      "valor": 40600000
    },
    {
      "id": "EJ-0128",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "fecha": "2026-09-24",
      "concepto": "Nómina de obra",
      "valor": 43100000
    },
    {
      "id": "EJ-0129",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "fecha": "2026-10-21",
      "concepto": "Cuadrilla de acabados",
      "valor": 37100000
    },
    {
      "id": "EJ-0130",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "fecha": "2026-11-18",
      "concepto": "Nómina de obra",
      "valor": 30700000
    },
    {
      "id": "EJ-0131",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "fecha": "2026-12-12",
      "concepto": "Horas extra de vaciado",
      "valor": 17500000
    },
    {
      "id": "EJ-0132",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-05-05",
      "concepto": "Vibro-compactador",
      "valor": 25700000
    },
    {
      "id": "EJ-0133",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-06-21",
      "concepto": "Alquiler de grúa torre",
      "valor": 38300000
    },
    {
      "id": "EJ-0134",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-07-17",
      "concepto": "Formaleta metálica",
      "valor": 53500000
    },
    {
      "id": "EJ-0135",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-08-10",
      "concepto": "Vibro-compactador",
      "valor": 55400000
    },
    {
      "id": "EJ-0136",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-09-10",
      "concepto": "Vibro-compactador",
      "valor": 58800000
    },
    {
      "id": "EJ-0137",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-10-22",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 50600000
    },
    {
      "id": "EJ-0138",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-11-26",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 41800000
    },
    {
      "id": "EJ-0139",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-12-12",
      "concepto": "Vibro-compactador",
      "valor": 24100000
    },
    {
      "id": "EJ-0140",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "fecha": "2026-05-09",
      "concepto": "Instalaciones eléctricas",
      "valor": 13100000
    },
    {
      "id": "EJ-0141",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "fecha": "2026-06-24",
      "concepto": "Carpintería metálica",
      "valor": 19400000
    },
    {
      "id": "EJ-0142",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "fecha": "2026-07-10",
      "concepto": "Estudio de suelos",
      "valor": 27200000
    },
    {
      "id": "EJ-0143",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "fecha": "2026-08-23",
      "concepto": "Instalaciones eléctricas",
      "valor": 28100000
    },
    {
      "id": "EJ-0144",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "fecha": "2026-09-12",
      "concepto": "Carpintería metálica",
      "valor": 29900000
    },
    {
      "id": "EJ-0145",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "fecha": "2026-10-05",
      "concepto": "Estudio de suelos",
      "valor": 25700000
    },
    {
      "id": "EJ-0146",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "fecha": "2026-11-05",
      "concepto": "Estudio de suelos",
      "valor": 21200000
    },
    {
      "id": "EJ-0147",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "fecha": "2026-12-12",
      "concepto": "Instalaciones hidrosanitarias",
      "valor": 12200000
    },
    {
      "id": "EJ-0148",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "fecha": "2026-05-17",
      "concepto": "Campamento y servicios",
      "valor": 7400000
    },
    {
      "id": "EJ-0149",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "fecha": "2026-06-23",
      "concepto": "Topografía",
      "valor": 11100000
    },
    {
      "id": "EJ-0150",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "fecha": "2026-07-23",
      "concepto": "Topografía",
      "valor": 15500000
    },
    {
      "id": "EJ-0151",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "fecha": "2026-08-11",
      "concepto": "Seguridad y vigilancia",
      "valor": 16000000
    },
    {
      "id": "EJ-0152",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "fecha": "2026-09-17",
      "concepto": "Seguridad y vigilancia",
      "valor": 17000000
    },
    {
      "id": "EJ-0153",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "fecha": "2026-10-26",
      "concepto": "Seguridad y vigilancia",
      "valor": 14600000
    },
    {
      "id": "EJ-0154",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "fecha": "2026-11-21",
      "concepto": "Topografía",
      "valor": 12100000
    },
    {
      "id": "EJ-0155",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "fecha": "2026-12-12",
      "concepto": "Campamento y servicios",
      "valor": 7000000
    },
    {
      "id": "EJ-0156",
      "proyecto": "HZ-2404",
      "rubro": "Materiales",
      "fecha": "2026-10-15",
      "concepto": "Bloque y mortero",
      "valor": 29500000
    },
    {
      "id": "EJ-0157",
      "proyecto": "HZ-2404",
      "rubro": "Materiales",
      "fecha": "2026-11-25",
      "concepto": "Cubierta y perfilería",
      "valor": 33600000
    },
    {
      "id": "EJ-0158",
      "proyecto": "HZ-2404",
      "rubro": "Materiales",
      "fecha": "2026-12-12",
      "concepto": "Concreto premezclado",
      "valor": 30100000
    },
    {
      "id": "EJ-0159",
      "proyecto": "HZ-2404",
      "rubro": "Mano de obra",
      "fecha": "2026-10-21",
      "concepto": "Nómina de obra",
      "valor": 18300000
    },
    {
      "id": "EJ-0160",
      "proyecto": "HZ-2404",
      "rubro": "Mano de obra",
      "fecha": "2026-11-24",
      "concepto": "Cuadrilla de estructura",
      "valor": 20900000
    },
    {
      "id": "EJ-0161",
      "proyecto": "HZ-2404",
      "rubro": "Mano de obra",
      "fecha": "2026-12-12",
      "concepto": "Horas extra de vaciado",
      "valor": 18700000
    },
    {
      "id": "EJ-0162",
      "proyecto": "HZ-2404",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-10-07",
      "concepto": "Alquiler de grúa torre",
      "valor": 7900000
    },
    {
      "id": "EJ-0163",
      "proyecto": "HZ-2404",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-11-07",
      "concepto": "Alquiler de grúa torre",
      "valor": 9000000
    },
    {
      "id": "EJ-0164",
      "proyecto": "HZ-2404",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-12-12",
      "concepto": "Alquiler de grúa torre",
      "valor": 8000000
    },
    {
      "id": "EJ-0165",
      "proyecto": "HZ-2404",
      "rubro": "Subcontratos",
      "fecha": "2026-10-23",
      "concepto": "Estudio de suelos",
      "valor": 18200000
    },
    {
      "id": "EJ-0166",
      "proyecto": "HZ-2404",
      "rubro": "Subcontratos",
      "fecha": "2026-11-13",
      "concepto": "Carpintería metálica",
      "valor": 20700000
    },
    {
      "id": "EJ-0167",
      "proyecto": "HZ-2404",
      "rubro": "Subcontratos",
      "fecha": "2026-12-12",
      "concepto": "Carpintería metálica",
      "valor": 18400000
    },
    {
      "id": "EJ-0168",
      "proyecto": "HZ-2404",
      "rubro": "Gastos generales",
      "fecha": "2026-10-25",
      "concepto": "Campamento y servicios",
      "valor": 4000000
    },
    {
      "id": "EJ-0169",
      "proyecto": "HZ-2404",
      "rubro": "Gastos generales",
      "fecha": "2026-11-14",
      "concepto": "Campamento y servicios",
      "valor": 4500000
    },
    {
      "id": "EJ-0170",
      "proyecto": "HZ-2404",
      "rubro": "Gastos generales",
      "fecha": "2026-12-12",
      "concepto": "Topografía",
      "valor": 4100000
    },
    {
      "id": "EJ-0171",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-01-25",
      "concepto": "Acero de refuerzo",
      "valor": 107400000
    },
    {
      "id": "EJ-0172",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-02-16",
      "concepto": "Bloque y mortero",
      "valor": 186100000
    },
    {
      "id": "EJ-0173",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-03-23",
      "concepto": "Tubería y accesorios",
      "valor": 236600000
    },
    {
      "id": "EJ-0174",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-04-06",
      "concepto": "Bloque y mortero",
      "valor": 280000000
    },
    {
      "id": "EJ-0175",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-05-25",
      "concepto": "Concreto premezclado",
      "valor": 281800000
    },
    {
      "id": "EJ-0176",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-06-22",
      "concepto": "Tubería y accesorios",
      "valor": 278800000
    },
    {
      "id": "EJ-0177",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-07-27",
      "concepto": "Cubierta y perfilería",
      "valor": 242800000
    },
    {
      "id": "EJ-0178",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-08-17",
      "concepto": "Acero de refuerzo",
      "valor": 181600000
    },
    {
      "id": "EJ-0179",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "fecha": "2026-09-21",
      "concepto": "Concreto premezclado",
      "valor": 102200000
    },
    {
      "id": "EJ-0180",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-01-13",
      "concepto": "Cuadrilla de acabados",
      "valor": 53900000
    },
    {
      "id": "EJ-0181",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-02-10",
      "concepto": "Cuadrilla de acabados",
      "valor": 93400000
    },
    {
      "id": "EJ-0182",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-03-19",
      "concepto": "Horas extra de vaciado",
      "valor": 118800000
    },
    {
      "id": "EJ-0183",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-04-24",
      "concepto": "Nómina de obra",
      "valor": 140600000
    },
    {
      "id": "EJ-0184",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-05-20",
      "concepto": "Horas extra de vaciado",
      "valor": 141500000
    },
    {
      "id": "EJ-0185",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-06-22",
      "concepto": "Horas extra de vaciado",
      "valor": 140000000
    },
    {
      "id": "EJ-0186",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-07-24",
      "concepto": "Cuadrilla de acabados",
      "valor": 121900000
    },
    {
      "id": "EJ-0187",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-08-24",
      "concepto": "Horas extra de vaciado",
      "valor": 91200000
    },
    {
      "id": "EJ-0188",
      "proyecto": "HZ-2405",
      "rubro": "Mano de obra",
      "fecha": "2026-09-19",
      "concepto": "Nómina de obra",
      "valor": 51200000
    },
    {
      "id": "EJ-0189",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-01-07",
      "concepto": "Vibro-compactador",
      "valor": 22500000
    },
    {
      "id": "EJ-0190",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-02-10",
      "concepto": "Formaleta metálica",
      "valor": 38900000
    },
    {
      "id": "EJ-0191",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-03-15",
      "concepto": "Formaleta metálica",
      "valor": 49500000
    },
    {
      "id": "EJ-0192",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-04-27",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 58600000
    },
    {
      "id": "EJ-0193",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-05-11",
      "concepto": "Formaleta metálica",
      "valor": 59000000
    },
    {
      "id": "EJ-0194",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-06-13",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 58300000
    },
    {
      "id": "EJ-0195",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-07-11",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 50800000
    },
    {
      "id": "EJ-0196",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-08-20",
      "concepto": "Alquiler de grúa torre",
      "valor": 38000000
    },
    {
      "id": "EJ-0197",
      "proyecto": "HZ-2405",
      "rubro": "Equipos y maquinaria",
      "fecha": "2026-09-21",
      "concepto": "Alquiler de retroexcavadora",
      "valor": 21300000
    },
    {
      "id": "EJ-0198",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-01-23",
      "concepto": "Estudio de suelos",
      "valor": 40500000
    },
    {
      "id": "EJ-0199",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-02-24",
      "concepto": "Carpintería metálica",
      "valor": 70100000
    },
    {
      "id": "EJ-0200",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-03-12",
      "concepto": "Estudio de suelos",
      "valor": 89100000
    },
    {
      "id": "EJ-0201",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-04-13",
      "concepto": "Instalaciones eléctricas",
      "valor": 105400000
    },
    {
      "id": "EJ-0202",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-05-09",
      "concepto": "Instalaciones eléctricas",
      "valor": 106100000
    },
    {
      "id": "EJ-0203",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-06-10",
      "concepto": "Instalaciones hidrosanitarias",
      "valor": 105000000
    },
    {
      "id": "EJ-0204",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-07-06",
      "concepto": "Instalaciones eléctricas",
      "valor": 91400000
    },
    {
      "id": "EJ-0205",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-08-19",
      "concepto": "Estudio de suelos",
      "valor": 68400000
    },
    {
      "id": "EJ-0206",
      "proyecto": "HZ-2405",
      "rubro": "Subcontratos",
      "fecha": "2026-09-27",
      "concepto": "Estudio de suelos",
      "valor": 38400000
    },
    {
      "id": "EJ-0207",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-01-06",
      "concepto": "Pólizas y licencias",
      "valor": 18000000
    },
    {
      "id": "EJ-0208",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-02-19",
      "concepto": "Pólizas y licencias",
      "valor": 31100000
    },
    {
      "id": "EJ-0209",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-03-05",
      "concepto": "Campamento y servicios",
      "valor": 39600000
    },
    {
      "id": "EJ-0210",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-04-19",
      "concepto": "Pólizas y licencias",
      "valor": 46900000
    },
    {
      "id": "EJ-0211",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-05-24",
      "concepto": "Seguridad y vigilancia",
      "valor": 47200000
    },
    {
      "id": "EJ-0212",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-06-11",
      "concepto": "Seguridad y vigilancia",
      "valor": 46700000
    },
    {
      "id": "EJ-0213",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-07-17",
      "concepto": "Seguridad y vigilancia",
      "valor": 40600000
    },
    {
      "id": "EJ-0214",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-08-09",
      "concepto": "Topografía",
      "valor": 30400000
    },
    {
      "id": "EJ-0215",
      "proyecto": "HZ-2405",
      "rubro": "Gastos generales",
      "fecha": "2026-09-08",
      "concepto": "Campamento y servicios",
      "valor": 17000000
    }
  ],
  "compromisos": [
    {
      "id": "CO-001",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "descripcion": "Orden/contrato vigente – agregados pétreos",
      "valor": 865400000
    },
    {
      "id": "CO-002",
      "proyecto": "HZ-2401",
      "rubro": "Mano de obra",
      "descripcion": "Orden/contrato vigente – cuadrilla de acabados",
      "valor": 465700000
    },
    {
      "id": "CO-003",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "descripcion": "Orden/contrato vigente – vibro-compactador",
      "valor": 177000000
    },
    {
      "id": "CO-004",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "descripcion": "Orden/contrato vigente – instalaciones eléctricas",
      "valor": 461200000
    },
    {
      "id": "CO-005",
      "proyecto": "HZ-2401",
      "rubro": "Gastos generales",
      "descripcion": "Orden/contrato vigente – seguridad y vigilancia",
      "valor": 146200000
    },
    {
      "id": "CO-006",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "descripcion": "Orden/contrato vigente – bloque y mortero",
      "valor": 581500000
    },
    {
      "id": "CO-007",
      "proyecto": "HZ-2402",
      "rubro": "Mano de obra",
      "descripcion": "Orden/contrato vigente – cuadrilla de estructura",
      "valor": 425800000
    },
    {
      "id": "CO-008",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "descripcion": "Orden/contrato vigente – vibro-compactador",
      "valor": 480300000
    },
    {
      "id": "CO-009",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "descripcion": "Orden/contrato vigente – carpintería metálica",
      "valor": 811100000
    },
    {
      "id": "CO-010",
      "proyecto": "HZ-2402",
      "rubro": "Gastos generales",
      "descripcion": "Orden/contrato vigente – campamento y servicios",
      "valor": 155600000
    },
    {
      "id": "CO-011",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "descripcion": "Orden/contrato vigente – concreto premezclado",
      "valor": 206100000
    },
    {
      "id": "CO-012",
      "proyecto": "HZ-2403",
      "rubro": "Mano de obra",
      "descripcion": "Orden/contrato vigente – cuadrilla de estructura",
      "valor": 141900000
    },
    {
      "id": "CO-013",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "descripcion": "Orden/contrato vigente – formaleta metálica",
      "valor": 217000000
    },
    {
      "id": "CO-014",
      "proyecto": "HZ-2403",
      "rubro": "Subcontratos",
      "descripcion": "Orden/contrato vigente – carpintería metálica",
      "valor": 97500000
    },
    {
      "id": "CO-015",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "descripcion": "Orden/contrato vigente – pólizas y licencias",
      "valor": 61400000
    },
    {
      "id": "CO-016",
      "proyecto": "HZ-2404",
      "rubro": "Materiales",
      "descripcion": "Orden/contrato vigente – bloque y mortero",
      "valor": 189700000
    },
    {
      "id": "CO-017",
      "proyecto": "HZ-2404",
      "rubro": "Mano de obra",
      "descripcion": "Orden/contrato vigente – cuadrilla de acabados",
      "valor": 129000000
    },
    {
      "id": "CO-018",
      "proyecto": "HZ-2404",
      "rubro": "Equipos y maquinaria",
      "descripcion": "Orden/contrato vigente – vibro-compactador",
      "valor": 45800000
    },
    {
      "id": "CO-019",
      "proyecto": "HZ-2404",
      "rubro": "Subcontratos",
      "descripcion": "Orden/contrato vigente – instalaciones hidrosanitarias",
      "valor": 89600000
    },
    {
      "id": "CO-020",
      "proyecto": "HZ-2404",
      "rubro": "Gastos generales",
      "descripcion": "Orden/contrato vigente – campamento y servicios",
      "valor": 22600000
    }
  ],
  "compras": [
    {
      "numero": "SC-0101",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "solicitante": "Andrea Gómez",
      "descripcion": "Acero de refuerzo 1/2\" – piso 9",
      "valor": 186400000,
      "fecha": "2026-12-01",
      "estado": "Pendiente de aprobación",
      "historial": [
        {
          "fecha": "2026-12-01",
          "estado": "Borrador",
          "usuario": "Andrea Gómez",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-12-01",
          "estado": "Pendiente de aprobación",
          "usuario": "Andrea Gómez",
          "nota": "Enviada a aprobación"
        }
      ]
    },
    {
      "numero": "SC-0102",
      "proyecto": "HZ-2401",
      "rubro": "Equipos y maquinaria",
      "solicitante": "Andrea Gómez",
      "descripcion": "Extensión alquiler grúa torre (enero)",
      "valor": 48000000,
      "fecha": "2026-12-03",
      "estado": "Borrador",
      "historial": [
        {
          "fecha": "2026-12-03",
          "estado": "Borrador",
          "usuario": "Andrea Gómez",
          "nota": "Solicitud creada"
        }
      ]
    },
    {
      "numero": "SC-0103",
      "proyecto": "HZ-2401",
      "rubro": "Subcontratos",
      "solicitante": "Felipe Ospina",
      "descripcion": "Suministro e instalación de ascensores – anticipo",
      "valor": 420000000,
      "fecha": "2026-11-14",
      "estado": "Aprobada",
      "historial": [
        {
          "fecha": "2026-11-14",
          "estado": "Borrador",
          "usuario": "Felipe Ospina",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-11-14",
          "estado": "Pendiente de aprobación",
          "usuario": "Felipe Ospina",
          "nota": "Enviada a aprobación"
        },
        {
          "fecha": "2026-11-14",
          "estado": "Aprobada",
          "usuario": "Coordinación de compras",
          "nota": "Aprobación registrada en la demo"
        }
      ]
    },
    {
      "numero": "SC-0104",
      "proyecto": "HZ-2401",
      "rubro": "Materiales",
      "solicitante": "Andrea Gómez",
      "descripcion": "Cerámica para zonas comunes",
      "valor": 92700000,
      "fecha": "2026-10-22",
      "estado": "Ejecutada",
      "historial": [
        {
          "fecha": "2026-10-22",
          "estado": "Borrador",
          "usuario": "Andrea Gómez",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-10-22",
          "estado": "Pendiente de aprobación",
          "usuario": "Andrea Gómez",
          "nota": "Enviada a aprobación"
        },
        {
          "fecha": "2026-10-22",
          "estado": "Aprobada",
          "usuario": "Coordinación de compras",
          "nota": "Aprobación registrada en la demo"
        },
        {
          "fecha": "2026-10-22",
          "estado": "Ejecutada",
          "usuario": "Coordinación de compras",
          "nota": "Recepción a satisfacción registrada"
        }
      ]
    },
    {
      "numero": "SC-0105",
      "proyecto": "HZ-2402",
      "rubro": "Subcontratos",
      "solicitante": "Sandra Lozano",
      "descripcion": "Montaje de estructura metálica nave 2",
      "valor": 265000000,
      "fecha": "2026-12-05",
      "estado": "Pendiente de aprobación",
      "historial": [
        {
          "fecha": "2026-12-05",
          "estado": "Borrador",
          "usuario": "Sandra Lozano",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-12-05",
          "estado": "Pendiente de aprobación",
          "usuario": "Sandra Lozano",
          "nota": "Enviada a aprobación"
        }
      ]
    },
    {
      "numero": "SC-0106",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "solicitante": "Sandra Lozano",
      "descripcion": "Panel sándwich para cerramiento lateral",
      "valor": 143200000,
      "fecha": "2026-12-09",
      "estado": "Pendiente de aprobación",
      "historial": [
        {
          "fecha": "2026-12-09",
          "estado": "Borrador",
          "usuario": "Sandra Lozano",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-12-09",
          "estado": "Pendiente de aprobación",
          "usuario": "Sandra Lozano",
          "nota": "Enviada a aprobación"
        }
      ]
    },
    {
      "numero": "SC-0107",
      "proyecto": "HZ-2402",
      "rubro": "Equipos y maquinaria",
      "solicitante": "Camilo Herrera",
      "descripcion": "Alquiler de manipulador telescópico",
      "valor": 36500000,
      "fecha": "2026-11-20",
      "estado": "Rechazada",
      "historial": [
        {
          "fecha": "2026-11-20",
          "estado": "Borrador",
          "usuario": "Camilo Herrera",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-11-20",
          "estado": "Pendiente de aprobación",
          "usuario": "Camilo Herrera",
          "nota": "Enviada a aprobación"
        },
        {
          "fecha": "2026-11-20",
          "estado": "Rechazada",
          "usuario": "Coordinación de compras",
          "nota": "Se solicita cotización comparativa"
        }
      ]
    },
    {
      "numero": "SC-0108",
      "proyecto": "HZ-2402",
      "rubro": "Materiales",
      "solicitante": "Sandra Lozano",
      "descripcion": "Concreto 4000 psi – placa de piso",
      "valor": 210800000,
      "fecha": "2026-10-30",
      "estado": "Ejecutada",
      "historial": [
        {
          "fecha": "2026-10-30",
          "estado": "Borrador",
          "usuario": "Sandra Lozano",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-10-30",
          "estado": "Pendiente de aprobación",
          "usuario": "Sandra Lozano",
          "nota": "Enviada a aprobación"
        },
        {
          "fecha": "2026-10-30",
          "estado": "Aprobada",
          "usuario": "Coordinación de compras",
          "nota": "Aprobación registrada en la demo"
        },
        {
          "fecha": "2026-10-30",
          "estado": "Ejecutada",
          "usuario": "Coordinación de compras",
          "nota": "Recepción a satisfacción registrada"
        }
      ]
    },
    {
      "numero": "SC-0109",
      "proyecto": "HZ-2403",
      "rubro": "Materiales",
      "solicitante": "Camilo Herrera",
      "descripcion": "Mezcla asfáltica tramo K2+100 – K3+400",
      "valor": 312000000,
      "fecha": "2026-12-10",
      "estado": "Pendiente de aprobación",
      "historial": [
        {
          "fecha": "2026-12-10",
          "estado": "Borrador",
          "usuario": "Camilo Herrera",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-12-10",
          "estado": "Pendiente de aprobación",
          "usuario": "Camilo Herrera",
          "nota": "Enviada a aprobación"
        }
      ]
    },
    {
      "numero": "SC-0110",
      "proyecto": "HZ-2403",
      "rubro": "Equipos y maquinaria",
      "solicitante": "Camilo Herrera",
      "descripcion": "Alquiler motoniveladora (30 días)",
      "valor": 58600000,
      "fecha": "2026-11-25",
      "estado": "Aprobada",
      "historial": [
        {
          "fecha": "2026-11-25",
          "estado": "Borrador",
          "usuario": "Camilo Herrera",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-11-25",
          "estado": "Pendiente de aprobación",
          "usuario": "Camilo Herrera",
          "nota": "Enviada a aprobación"
        },
        {
          "fecha": "2026-11-25",
          "estado": "Aprobada",
          "usuario": "Coordinación de compras",
          "nota": "Aprobación registrada en la demo"
        }
      ]
    },
    {
      "numero": "SC-0111",
      "proyecto": "HZ-2403",
      "rubro": "Gastos generales",
      "solicitante": "Mónica Salazar",
      "descripcion": "Señalización temporal de obra",
      "valor": 14900000,
      "fecha": "2026-12-11",
      "estado": "Borrador",
      "historial": [
        {
          "fecha": "2026-12-11",
          "estado": "Borrador",
          "usuario": "Mónica Salazar",
          "nota": "Solicitud creada"
        }
      ]
    },
    {
      "numero": "SC-0112",
      "proyecto": "HZ-2404",
      "rubro": "Subcontratos",
      "solicitante": "Diego Cárdenas",
      "descripcion": "Estudio de suelos complementario",
      "valor": 38400000,
      "fecha": "2026-11-28",
      "estado": "Pendiente de aprobación",
      "historial": [
        {
          "fecha": "2026-11-28",
          "estado": "Borrador",
          "usuario": "Diego Cárdenas",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-11-28",
          "estado": "Pendiente de aprobación",
          "usuario": "Diego Cárdenas",
          "nota": "Enviada a aprobación"
        }
      ]
    },
    {
      "numero": "SC-0113",
      "proyecto": "HZ-2404",
      "rubro": "Gastos generales",
      "solicitante": "Diego Cárdenas",
      "descripcion": "Cerramiento provisional y campamento",
      "valor": 61000000,
      "fecha": "2026-11-06",
      "estado": "Aprobada",
      "historial": [
        {
          "fecha": "2026-11-06",
          "estado": "Borrador",
          "usuario": "Diego Cárdenas",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-11-06",
          "estado": "Pendiente de aprobación",
          "usuario": "Diego Cárdenas",
          "nota": "Enviada a aprobación"
        },
        {
          "fecha": "2026-11-06",
          "estado": "Aprobada",
          "usuario": "Coordinación de compras",
          "nota": "Aprobación registrada en la demo"
        }
      ]
    },
    {
      "numero": "SC-0114",
      "proyecto": "HZ-2405",
      "rubro": "Materiales",
      "solicitante": "Natalia Quintero",
      "descripcion": "Pintura epóxica de piso – remate final",
      "valor": 27300000,
      "fecha": "2026-09-12",
      "estado": "Ejecutada",
      "historial": [
        {
          "fecha": "2026-09-12",
          "estado": "Borrador",
          "usuario": "Natalia Quintero",
          "nota": "Solicitud creada"
        },
        {
          "fecha": "2026-09-12",
          "estado": "Pendiente de aprobación",
          "usuario": "Natalia Quintero",
          "nota": "Enviada a aprobación"
        },
        {
          "fecha": "2026-09-12",
          "estado": "Aprobada",
          "usuario": "Coordinación de compras",
          "nota": "Aprobación registrada en la demo"
        },
        {
          "fecha": "2026-09-12",
          "estado": "Ejecutada",
          "usuario": "Coordinación de compras",
          "nota": "Recepción a satisfacción registrada"
        }
      ]
    }
  ],
  "actividades": [
    {
      "id": "AC-001",
      "proyecto": "HZ-2401",
      "titulo": "Vaciado de placa piso 9",
      "responsable": "Felipe Ospina",
      "vencimiento": "2026-12-10",
      "prioridad": "Alta",
      "estado": "Completada"
    },
    {
      "id": "AC-002",
      "proyecto": "HZ-2401",
      "titulo": "Instalación de redes hidrosanitarias pisos 5–7",
      "responsable": "Felipe Ospina",
      "vencimiento": "2026-12-12",
      "prioridad": "Media",
      "estado": "En curso"
    },
    {
      "id": "AC-003",
      "proyecto": "HZ-2401",
      "titulo": "Revisión de planos de fachada con interventoría",
      "responsable": "Carolina Restrepo",
      "vencimiento": "2026-12-20",
      "prioridad": "Media",
      "estado": "Pendiente"
    },
    {
      "id": "AC-004",
      "proyecto": "HZ-2401",
      "titulo": "Entrega de informe mensual al cliente",
      "responsable": "Carolina Restrepo",
      "vencimiento": "2026-12-05",
      "prioridad": "Alta",
      "estado": "Completada"
    },
    {
      "id": "AC-005",
      "proyecto": "HZ-2402",
      "titulo": "Montaje de cerchas nave 2",
      "responsable": "Sandra Lozano",
      "vencimiento": "2026-12-08",
      "prioridad": "Alta",
      "estado": "Bloqueada"
    },
    {
      "id": "AC-006",
      "proyecto": "HZ-2402",
      "titulo": "Reprogramación de cronograma por mayores cantidades",
      "responsable": "Julián Arboleda",
      "vencimiento": "2026-12-11",
      "prioridad": "Alta",
      "estado": "En curso"
    },
    {
      "id": "AC-007",
      "proyecto": "HZ-2402",
      "titulo": "Pruebas hidrostáticas red contra incendios",
      "responsable": "Camilo Herrera",
      "vencimiento": "2026-12-28",
      "prioridad": "Media",
      "estado": "Pendiente"
    },
    {
      "id": "AC-008",
      "proyecto": "HZ-2402",
      "titulo": "Conciliación de cantidades con subcontratista",
      "responsable": "Julián Arboleda",
      "vencimiento": "2026-11-30",
      "prioridad": "Alta",
      "estado": "Pendiente"
    },
    {
      "id": "AC-009",
      "proyecto": "HZ-2403",
      "titulo": "Fresado y bacheo tramo K1+000 – K2+100",
      "responsable": "Camilo Herrera",
      "vencimiento": "2026-12-14",
      "prioridad": "Alta",
      "estado": "En curso"
    },
    {
      "id": "AC-010",
      "proyecto": "HZ-2403",
      "titulo": "Socialización con la comunidad de la vereda",
      "responsable": "Mónica Salazar",
      "vencimiento": "2026-12-18",
      "prioridad": "Media",
      "estado": "Pendiente"
    },
    {
      "id": "AC-011",
      "proyecto": "HZ-2403",
      "titulo": "Ensayos de densidad de base granular",
      "responsable": "Camilo Herrera",
      "vencimiento": "2026-12-02",
      "prioridad": "Media",
      "estado": "Completada"
    },
    {
      "id": "AC-012",
      "proyecto": "HZ-2404",
      "titulo": "Radicación de licencia de construcción",
      "responsable": "Diego Cárdenas",
      "vencimiento": "2026-12-09",
      "prioridad": "Alta",
      "estado": "En curso"
    },
    {
      "id": "AC-013",
      "proyecto": "HZ-2404",
      "titulo": "Contratación de estudio de suelos complementario",
      "responsable": "Diego Cárdenas",
      "vencimiento": "2026-12-22",
      "prioridad": "Media",
      "estado": "Pendiente"
    },
    {
      "id": "AC-014",
      "proyecto": "HZ-2404",
      "titulo": "Plan de manejo de tráfico",
      "responsable": "Mónica Salazar",
      "vencimiento": "2027-01-15",
      "prioridad": "Baja",
      "estado": "Pendiente"
    },
    {
      "id": "AC-015",
      "proyecto": "HZ-2405",
      "titulo": "Liquidación del contrato con el cliente",
      "responsable": "Natalia Quintero",
      "vencimiento": "2026-12-19",
      "prioridad": "Media",
      "estado": "En curso"
    },
    {
      "id": "AC-016",
      "proyecto": "HZ-2405",
      "titulo": "Entrega de manuales de operación",
      "responsable": "Natalia Quintero",
      "vencimiento": "2026-10-15",
      "prioridad": "Baja",
      "estado": "Completada"
    },
    {
      "id": "AC-017",
      "proyecto": "HZ-2401",
      "titulo": "Actualizar flujo de caja del proyecto",
      "responsable": "Carolina Restrepo",
      "vencimiento": "2026-12-13",
      "prioridad": "Media",
      "estado": "Pendiente"
    },
    {
      "id": "AC-018",
      "proyecto": "HZ-2403",
      "titulo": "Gestión de permiso de ocupación de cauce",
      "responsable": "Mónica Salazar",
      "vencimiento": "2026-12-23",
      "prioridad": "Alta",
      "estado": "Bloqueada"
    }
  ]
};
