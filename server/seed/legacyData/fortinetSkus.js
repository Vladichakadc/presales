'use strict';
// Referencias de pedido de cada equipo FortiGate, FortiWiFi y FortiExtender: hardware, bundles de
// FortiCare/FortiGuard, licencias y SaaS, con su descripcion y su precio de lista.
//
// GENERADO por scripts/importar-skus-fortinet.js desde la price list oficial
// "2026Q4 Mid Price list_AMER_FINAL_EFF 120726.xlsx". NO SE EDITA A MANO: se regenera pasando la lista nueva al
// importador, que ancla cada bloque antes de aceptarlo (FortiGate: hwSku y precio ya verificados;
// FortiGate fuera de venta: nombre y codigo de sus licencias; FortiWiFi y FortiExtender: nombre y
// SKU de su ficha).
//
// El precio (`p`) es de lista y excluye descuentos de canal, impuestos y promociones — la misma
// advertencia que el resto del catalogo. `t` es el tipo que declara el documento: HW, Service
// o SaaS.
//
// Fecha de extraccion: 2026-12-15 · 8164 referencias sobre 71 equipos.

module.exports = {
 "FortiGate 30G": [
  {
   "sku": "FG-30G",
   "d": "HW FG-30G",
   "p": 732,
   "t": "HW"
  },
  {
   "sku": "FG-30G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1178.25,
   "t": "HW"
  },
  {
   "sku": "FG-30G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1936.88,
   "t": "HW"
  },
  {
   "sku": "FG-30G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2628.56,
   "t": "HW"
  },
  {
   "sku": "FG-30G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1099.5,
   "t": "HW"
  },
  {
   "sku": "FG-30G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1724.25,
   "t": "HW"
  },
  {
   "sku": "FG-30G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2293.88,
   "t": "HW"
  },
  {
   "sku": "FC-10-FG30G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 446.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1204.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1896.56,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 367.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 992.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1561.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 236.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 637.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1004.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 105,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 315,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 525,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 157.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 472.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 787.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 105,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 315,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 525,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 157.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 472.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 787.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 105,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 315,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 525,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 78.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 236.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 393.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 262.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 787.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1312.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 183.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 551.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 918.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 105,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 315,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 525,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 157.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 472.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 787.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 301.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 905.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1509.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 1815,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 2445,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 3075,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG30G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 78.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 236.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 393.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 105,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 315,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 525,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 131.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 393.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 656.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 26.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 78.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 131.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 118.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG30G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 196.88,
   "t": "Service"
  }
 ],
 "FortiGate 31G": [
  {
   "sku": "FG-31G",
   "d": "HW FG-31G",
   "p": 920,
   "t": "HW"
  },
  {
   "sku": "FG-31G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1434.25,
   "t": "HW"
  },
  {
   "sku": "FG-31G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2308.47,
   "t": "HW"
  },
  {
   "sku": "FG-31G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3105.56,
   "t": "HW"
  },
  {
   "sku": "FG-31G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1343.5,
   "t": "HW"
  },
  {
   "sku": "FG-31G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2063.45,
   "t": "HW"
  },
  {
   "sku": "FG-31G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2719.88,
   "t": "HW"
  },
  {
   "sku": "FC-10-GT31G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 514.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1388.47,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2185.56,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 423.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1143.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1799.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 272.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 735.08,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1157.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 121,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 363,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 605,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 181.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 544.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 907.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 121,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 363,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 605,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 181.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 544.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 907.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 121,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 363,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 605,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 90.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 272.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 302.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 907.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1512.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 211.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 635.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1058.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 121,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 363,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 605,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 181.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 544.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 907.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 347.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1043.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1739.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 1863,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 2589,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 3315,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT31G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 90.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 272.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 121,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 363,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 605,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 151.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 756.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 30.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 90.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 151.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 136.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT31G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 226.88,
   "t": "Service"
  }
 ],
 "FortiGate 50G": [
  {
   "sku": "FG-50G",
   "d": "HW FG-50G",
   "p": 1148,
   "t": "HW"
  },
  {
   "sku": "FG-50G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1792.3,
   "t": "HW"
  },
  {
   "sku": "FG-50G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2887.61,
   "t": "HW"
  },
  {
   "sku": "FG-50G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3886.28,
   "t": "HW"
  },
  {
   "sku": "FG-50G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1678.6,
   "t": "HW"
  },
  {
   "sku": "FG-50G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2580.62,
   "t": "HW"
  },
  {
   "sku": "FG-50G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3403.05,
   "t": "HW"
  },
  {
   "sku": "FC-10-GT50G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 644.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1739.61,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2738.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 530.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1432.62,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2255.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 341.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 920.97,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1449.67,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 151.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 454.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 758,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 227.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 682.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1137,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 151.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 454.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 758,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 227.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 682.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1137,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 151.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 454.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 758,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 113.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 341.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 568.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 379,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1137,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1895,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 265.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 795.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1326.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 265.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 795.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1326.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 151.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 454.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 758,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 227.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 682.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1137,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 435.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1307.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 2179.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 1954.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 2864.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 3774,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT50G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 113.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 341.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 568.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 151.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 454.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 758,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 189.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 568.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 947.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 37.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 113.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 189.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 56.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 170.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT50G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 284.25,
   "t": "Service"
  },
  {
   "sku": "FG-50G-5G",
   "d": "HW FG-50G-5G",
   "p": 2499,
   "t": "HW"
  },
  {
   "sku": "FG-50G-5G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3898.95,
   "t": "HW"
  },
  {
   "sku": "FG-50G-5G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6278.86,
   "t": "HW"
  },
  {
   "sku": "FG-50G-5G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 8448.79,
   "t": "HW"
  },
  {
   "sku": "FG-50G-5G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 3651.9,
   "t": "HW"
  },
  {
   "sku": "FG-50G-5G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 5611.83,
   "t": "HW"
  },
  {
   "sku": "FG-50G-5G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 7398.82,
   "t": "HW"
  },
  {
   "sku": "FC-10-F50G5-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1399.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 3779.86,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 5949.79,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1152.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 3112.83,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 4899.82,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 741.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 2001.11,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 3149.89,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 329.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 988.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1647,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 494.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1482.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 2470.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 329.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 988.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1647,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 494.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1482.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 2470.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-159-02-12",
   "d": "1 Year IS SVC",
   "p": 329.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-159-02-36",
   "d": "3 Year IS SVC",
   "p": 988.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1647,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 247.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 741.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1235.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 823.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2470.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 4117.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 576.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1729.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2882.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 576.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1729.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2882.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 329.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 988.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1647,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 494.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1482.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 2470.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 947.02,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2841.07,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 4735.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2488.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 4464.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 6441,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50G5-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 82.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 247.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 741.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1235.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 329.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 988.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1647,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 411.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1235.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 2058.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 82.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 247.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 411.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 123.53,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 370.57,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50G5-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 617.63,
   "t": "Service"
  },
  {
   "sku": "FG-50G-DSL",
   "d": "HW FG-50G-DSL",
   "p": 1543,
   "t": "HW"
  },
  {
   "sku": "FG-50G-DSL-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2407.45,
   "t": "HW"
  },
  {
   "sku": "FG-50G-DSL-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3877.01,
   "t": "HW"
  },
  {
   "sku": "FG-50G-DSL-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 5216.91,
   "t": "HW"
  },
  {
   "sku": "FG-50G-DSL-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2254.9,
   "t": "HW"
  },
  {
   "sku": "FG-50G-DSL-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3465.13,
   "t": "HW"
  },
  {
   "sku": "FG-50G-DSL-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4568.57,
   "t": "HW"
  },
  {
   "sku": "FC-10-F50GD-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 864.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2334.01,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 3673.91,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 711.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1922.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 3025.57,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 457.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1235.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1945.01,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 203.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 610.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1017,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 305.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 915.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1525.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 203.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 610.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1017,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 305.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 915.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1525.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-159-02-12",
   "d": "1 Year IS SVC",
   "p": 203.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-159-02-36",
   "d": "3 Year IS SVC",
   "p": 610.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1017,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 152.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 457.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 762.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 508.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1525.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2542.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 355.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1067.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1779.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 355.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1067.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1779.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 203.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 610.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1017,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 305.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 915.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1525.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 584.77,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1754.33,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 2923.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2110.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3330.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 4551,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GD-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 152.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 457.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 762.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 203.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 610.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1017,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 254.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 762.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1271.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 50.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 152.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 254.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 76.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 228.82,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GD-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 381.38,
   "t": "Service"
  },
  {
   "sku": "FG-50G-SFP",
   "d": "HW FG-50G-SFP",
   "p": 1255,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1957.95,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3152.97,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4242.54,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1833.9,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2818.03,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3715.32,
   "t": "HW"
  },
  {
   "sku": "FC-10-F50GS-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 702.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1897.96,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2987.54,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 578.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1563.03,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2460.32,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 372.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1004.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1581.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 248.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 744.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1240.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 248.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 744.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1240.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-159-02-12",
   "d": "1 Year IS SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-159-02-36",
   "d": "3 Year IS SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-159-02-60",
   "d": "5 Year IS SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 124.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 372.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 620.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 413.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1240.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2067.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 289.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 868.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1447.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 289.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 868.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1447.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 248.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 744.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1240.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 475.52,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1426.58,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 2377.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 1996.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 2988.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 3981,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GS-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 124.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 372.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 620.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 206.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 620.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1033.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 41.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 124.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 206.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 62.02,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 186.07,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GS-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 310.13,
   "t": "Service"
  },
  {
   "sku": "FG-50G-SFP-POE",
   "d": "HW FG-50G-SFP-POE",
   "p": 1929,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-POE-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3009.35,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-POE-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4845.94,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-POE-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6520.49,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-POE-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2818.7,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-POE-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4331.19,
   "t": "HW"
  },
  {
   "sku": "FG-50G-SFP-POE-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5710.23,
   "t": "HW"
  },
  {
   "sku": "FC-10-F50GP-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1080.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2916.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 4591.49,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 889.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2402.19,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 3781.22,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 571.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1544.27,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2430.79,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 254.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 762.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1271,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 381.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1143.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1906.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 254.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 762.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1271,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 381.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1143.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1906.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-159-02-12",
   "d": "1 Year IS SVC",
   "p": 254.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-159-02-36",
   "d": "3 Year IS SVC",
   "p": 762.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1271,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 190.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 571.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 953.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 635.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1906.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3177.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 444.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1334.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2224.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 444.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1334.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2224.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 254.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 762.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1271,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 381.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1143.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1906.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 730.83,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2192.47,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 3654.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2262.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3787.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 5313,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F50GP-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 63.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 190.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 571.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 953.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 254.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 762.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1271,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 317.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 953.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1588.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 63.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 190.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 317.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 95.33,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 285.98,
   "t": "Service"
  },
  {
   "sku": "FC-10-F50GP-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 476.63,
   "t": "Service"
  }
 ],
 "FortiGate 51G": [
  {
   "sku": "FG-51G",
   "d": "HW FG-51G",
   "p": 1309,
   "t": "HW"
  },
  {
   "sku": "FG-51G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2011.95,
   "t": "HW"
  },
  {
   "sku": "FG-51G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3206.97,
   "t": "HW"
  },
  {
   "sku": "FG-51G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4296.54,
   "t": "HW"
  },
  {
   "sku": "FG-51G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1887.9,
   "t": "HW"
  },
  {
   "sku": "FG-51G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2872.03,
   "t": "HW"
  },
  {
   "sku": "FG-51G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3769.32,
   "t": "HW"
  },
  {
   "sku": "FC-10-GT51G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 702.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1897.96,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2987.54,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 578.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1563.03,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2460.32,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 372.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1004.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1581.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 248.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 744.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1240.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 248.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 744.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1240.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 124.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 372.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 620.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 413.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1240.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2067.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 289.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 868.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1447.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 289.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 868.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1447.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 248.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 744.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1240.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 475.52,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1426.58,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 2377.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 1996.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 2988.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 3981,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT51G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 124.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 372.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 620.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 165.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 496.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 827,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 206.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 620.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1033.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 41.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 124.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 206.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 62.02,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 186.07,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT51G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 310.13,
   "t": "Service"
  },
  {
   "sku": "FG-51G-5G",
   "d": "HW FG-51G-5G",
   "p": 2798,
   "t": "HW"
  },
  {
   "sku": "FG-51G-5G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4299.95,
   "t": "HW"
  },
  {
   "sku": "FG-51G-5G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6853.27,
   "t": "HW"
  },
  {
   "sku": "FG-51G-5G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 9181.29,
   "t": "HW"
  },
  {
   "sku": "FG-51G-5G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 4034.9,
   "t": "HW"
  },
  {
   "sku": "FG-51G-5G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 6137.63,
   "t": "HW"
  },
  {
   "sku": "FG-51G-5G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 8054.82,
   "t": "HW"
  },
  {
   "sku": "FC-10-F51G5-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1501.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 4055.26,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 6383.29,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1236.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 3339.63,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 5256.82,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 795.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 2146.91,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 3379.39,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 353.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 1060.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1767,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 530.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1590.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 2650.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 353.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 1060.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1767,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 530.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1590.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 2650.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-159-02-12",
   "d": "1 Year IS SVC",
   "p": 353.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-159-02-36",
   "d": "3 Year IS SVC",
   "p": 1060.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1767,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 265.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 795.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1325.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 883.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2650.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 4417.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 618.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1855.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3092.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 618.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1855.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 3092.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 353.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 1060.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1767,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 530.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1590.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 2650.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1016.02,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 3048.07,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 5080.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2560.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 4680.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 6801,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51G5-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 88.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 265.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 795.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1325.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 353.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 1060.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1767,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 441.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1325.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 2208.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 88.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 265.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 441.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 132.53,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 397.57,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51G5-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 662.63,
   "t": "Service"
  },
  {
   "sku": "FG-51G-SFP-POE",
   "d": "HW FG-51G-SFP-POE",
   "p": 2214,
   "t": "HW"
  },
  {
   "sku": "FG-51G-SFP-POE-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3402.3,
   "t": "HW"
  },
  {
   "sku": "FG-51G-SFP-POE-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 5422.41,
   "t": "HW"
  },
  {
   "sku": "FG-51G-SFP-POE-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 7264.27,
   "t": "HW"
  },
  {
   "sku": "FG-51G-SFP-POE-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 3192.6,
   "t": "HW"
  },
  {
   "sku": "FG-51G-SFP-POE-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4856.22,
   "t": "HW"
  },
  {
   "sku": "FG-51G-SFP-POE-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 6373.05,
   "t": "HW"
  },
  {
   "sku": "FC-10-F51GP-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1188.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 3208.41,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 5050.27,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 978.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2642.22,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 4159.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 629.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1698.57,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2673.68,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 279.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 838.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1398,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 419.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1258.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 2097,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 279.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 838.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1398,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 419.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1258.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 2097,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-159-02-12",
   "d": "1 Year IS SVC",
   "p": 279.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-159-02-36",
   "d": "3 Year IS SVC",
   "p": 838.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1398,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 209.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 629.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1048.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 699,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2097,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3495,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 489.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1467.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2446.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 489.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1467.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2446.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 279.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 838.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1398,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 419.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1258.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 2097,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 803.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2411.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 4019.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2338.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 4016.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 5694,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F51GP-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 69.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 209.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 629.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1048.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 279.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 838.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1398,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 349.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1048.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1747.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 69.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 209.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 349.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 104.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 314.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F51GP-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 524.25,
   "t": "Service"
  }
 ],
 "FortiGate 70G": [
  {
   "sku": "FG-70G",
   "d": "HW FG-70G",
   "p": 1641,
   "t": "HW"
  },
  {
   "sku": "FG-70G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2625.3,
   "t": "HW"
  },
  {
   "sku": "FG-70G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4298.61,
   "t": "HW"
  },
  {
   "sku": "FG-70G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 5824.27,
   "t": "HW"
  },
  {
   "sku": "FG-70G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2451.6,
   "t": "HW"
  },
  {
   "sku": "FG-70G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3829.62,
   "t": "HW"
  },
  {
   "sku": "FG-70G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5086.05,
   "t": "HW"
  },
  {
   "sku": "FC-10-GT70G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 984.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2657.61,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 4183.27,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 810.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2188.62,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 3445.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 521.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1406.97,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2214.68,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 231.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 694.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1158,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 347.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1042.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1737,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 231.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 694.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1158,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 347.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1042.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1737,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 231.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 694.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1158,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 173.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 521.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 868.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 347.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 1042.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 1737,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 579,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1737,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2895,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 405.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1215.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2026.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 405.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1215.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2026.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 231.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 694.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1158,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 347.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1042.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1737,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 665.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1997.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 3329.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2194.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3584.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 4974,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT70G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 57.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 173.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 521.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 868.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 231.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 694.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1158,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 289.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 868.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1447.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 57.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 173.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 289.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 86.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 260.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT70G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 434.25,
   "t": "Service"
  },
  {
   "sku": "FG-70G-POE",
   "d": "HW FG-70G-POE",
   "p": 2082,
   "t": "HW"
  },
  {
   "sku": "FG-70G-POE-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3329.8,
   "t": "HW"
  },
  {
   "sku": "FG-70G-POE-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 5451.06,
   "t": "HW"
  },
  {
   "sku": "FG-70G-POE-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 7385.15,
   "t": "HW"
  },
  {
   "sku": "FG-70G-POE-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 3109.6,
   "t": "HW"
  },
  {
   "sku": "FG-70G-POE-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4856.52,
   "t": "HW"
  },
  {
   "sku": "FG-70G-POE-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 6449.3,
   "t": "HW"
  },
  {
   "sku": "FC-10-G70GP-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1247.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 3369.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 5303.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1027.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2774.52,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 4367.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 660.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1783.62,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2807.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 293.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 880.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1468,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 440.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1321.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 2202,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 293.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 880.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1468,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 440.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1321.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 2202,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-159-02-12",
   "d": "1 Year IS SVC",
   "p": 293.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-159-02-36",
   "d": "3 Year IS SVC",
   "p": 880.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1468,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 220.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 660.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1101,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 440.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 1321.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 2202,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 734,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2202,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3670,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 513.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1541.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2569,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 513.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1541.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2569,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 293.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 880.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1468,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 440.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1321.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 2202,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 844.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2532.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 4220.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2380.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 4142.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 5904,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G70GP-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 73.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 220.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 660.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1101,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 293.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 880.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1468,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 367,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1101,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1835,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 73.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 220.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 367,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 110.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 330.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G70GP-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 550.5,
   "t": "Service"
  }
 ],
 "FortiGate 71G": [
  {
   "sku": "FG-71G",
   "d": "HW FG-71G",
   "p": 1915,
   "t": "HW"
  },
  {
   "sku": "FG-71G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3063.35,
   "t": "HW"
  },
  {
   "sku": "FG-71G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 5015.55,
   "t": "HW"
  },
  {
   "sku": "FG-71G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6795.49,
   "t": "HW"
  },
  {
   "sku": "FG-71G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2860.7,
   "t": "HW"
  },
  {
   "sku": "FG-71G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4468.39,
   "t": "HW"
  },
  {
   "sku": "FG-71G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5934.23,
   "t": "HW"
  },
  {
   "sku": "FC-10-GT71G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1148.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 3100.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 4880.49,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 945.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2553.39,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 4019.22,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 607.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1641.46,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2583.79,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 270.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 810.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1351,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 405.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1215.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 2026.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 270.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 810.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1351,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 405.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1215.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 2026.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 270.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 810.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1351,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 202.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 607.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1013.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 405.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 1215.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 2026.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 675.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2026.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3377.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 472.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1418.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2364.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 472.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1418.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2364.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 270.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 810.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1351,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 405.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1215.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 2026.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 776.83,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2330.47,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 3884.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2310.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3931.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 5553,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-GT71G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 67.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 202.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 607.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1013.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 270.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 810.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1351,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 337.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1013.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1688.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 67.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 202.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 337.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 101.33,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 303.98,
   "t": "Service"
  },
  {
   "sku": "FC-10-GT71G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 506.63,
   "t": "Service"
  },
  {
   "sku": "FG-71G-POE",
   "d": "HW FG-71G-POE",
   "p": 2372,
   "t": "HW"
  },
  {
   "sku": "FG-71G-POE-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3794.9,
   "t": "HW"
  },
  {
   "sku": "FG-71G-POE-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6213.83,
   "t": "HW"
  },
  {
   "sku": "FG-71G-POE-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 8419.33,
   "t": "HW"
  },
  {
   "sku": "FG-71G-POE-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 3543.8,
   "t": "HW"
  },
  {
   "sku": "FG-71G-POE-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 5535.86,
   "t": "HW"
  },
  {
   "sku": "FG-71G-POE-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 7352.15,
   "t": "HW"
  },
  {
   "sku": "FC-10-G71GP-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1422.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 3841.83,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 6047.32,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1171.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 3163.86,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 4980.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 753.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 2033.91,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 3201.53,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 334.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 1004.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1674,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 502.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1506.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 2511,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 334.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 1004.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1674,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 502.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1506.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 2511,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-159-02-12",
   "d": "1 Year IS SVC",
   "p": 334.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-159-02-36",
   "d": "3 Year IS SVC",
   "p": 1004.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1674,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 251.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 753.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1255.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 502.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 1506.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 2511,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 837,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2511,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 4185,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 585.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1757.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2929.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 585.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1757.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2929.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 334.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 1004.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1674,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 502.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1506.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 2511,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 962.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2887.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 4812.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2504.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 4513.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 6522,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G71GP-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 83.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 251.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 753.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1255.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 334.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 1004.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1674,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 418.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1255.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 2092.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 83.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 251.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 418.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 125.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 376.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-G71GP-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 627.75,
   "t": "Service"
  }
 ],
 "FortiGate 90G": [
  {
   "sku": "FG-90G",
   "d": "HW FG-90G",
   "p": 3820,
   "t": "HW"
  },
  {
   "sku": "FC-10-0090G-1082-02-12",
   "d": "1 Year  Sovereign SASE Security",
   "p": 1291.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-1082-02-36",
   "d": "3 Year  Sovereign SASE Security",
   "p": 3873.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-1082-02-60",
   "d": "5 Year  Sovereign SASE Security",
   "p": 6455.25,
   "t": "Service"
  },
  {
   "sku": "FG-90G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 5111.05,
   "t": "HW"
  },
  {
   "sku": "FG-90G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 7693.15,
   "t": "HW"
  },
  {
   "sku": "FG-90G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 10275.25,
   "t": "HW"
  },
  {
   "sku": "FG-90G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6258.65,
   "t": "HW"
  },
  {
   "sku": "FG-90G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 11135.95,
   "t": "HW"
  },
  {
   "sku": "FG-90G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 16013.25,
   "t": "HW"
  },
  {
   "sku": "FG-90G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 5828.3,
   "t": "HW"
  },
  {
   "sku": "FG-90G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 9844.9,
   "t": "HW"
  },
  {
   "sku": "FG-90G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 13861.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-0090G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 2438.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 7315.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 12193.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 2008.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 6024.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 10041.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 1291.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 3873.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 6455.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 573.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 1721.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 2869,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 860.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 2582.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 4303.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 573.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 1721.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 2869,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 860.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 2582.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 4303.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 573.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 1721.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 2869,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 430.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 1291.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 2151.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 860.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 2582.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 4303.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1434.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 4303.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 7172.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1004.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 3012.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 5020.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 1004.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 3012.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 5020.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 573.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 1721.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 2869,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 860.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 2582.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 4303.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1649.67,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 4949.02,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 8248.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 3221.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 6664.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 10107,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0090G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 143.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 430.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 1291.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 2151.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 573.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 1721.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 2869,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 717.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 2151.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 3586.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 143.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 430.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 717.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 631.18,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1893.54,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 3155.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 215.18,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 645.52,
   "t": "Service"
  },
  {
   "sku": "FC-10-0090G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 1075.88,
   "t": "Service"
  }
 ],
 "FortiGate 91G": [
  {
   "sku": "FC1-10-G091G-1161-02-12",
   "d": "1 Year FGaaS Enterprise",
   "p": 9652.79,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1161-02-36",
   "d": "3 Year FGaaS Enterprise",
   "p": 28958.36,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1161-02-60",
   "d": "5 Year FGaaS Enterprise",
   "p": 48263.93,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1162-02-12",
   "d": "1 Year FGaaS UTP",
   "p": 9251.16,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1162-02-36",
   "d": "3 Year FGaaS UTP",
   "p": 27753.48,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1162-02-60",
   "d": "5 Year FGaaS UTP",
   "p": 46255.81,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1160-02-12",
   "d": "1 Year FGaaS FC with Bandwidth IP 2",
   "p": 7912.41,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1160-02-36",
   "d": "3 Year FGaaS FC with Bandwidth IP 2",
   "p": 23737.23,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1160-02-60",
   "d": "5 Year FGaaS FC with Bandwidth IP 2",
   "p": 39562.06,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1164-02-12",
   "d": "1 Year FGaaS Enterprise IP 3",
   "p": 17468.06,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1164-02-36",
   "d": "3 Year FGaaS Enterprise IP 3",
   "p": 52404.19,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1164-02-60",
   "d": "5 Year FGaaS Enterprise IP 3",
   "p": 87340.31,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1165-02-12",
   "d": "1 Year FGaaS UTP IP 3",
   "p": 16664.81,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1165-02-36",
   "d": "3 Year FGaaS UTP IP 3",
   "p": 49994.44,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1165-02-60",
   "d": "5 Year FGaaS UTP IP 3",
   "p": 83324.06,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1163-02-12",
   "d": "1 Year FGaaS FC with Bandwidth IP 3",
   "p": 13987.31,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1163-02-36",
   "d": "3 Year FGaaS FC with Bandwidth IP 3",
   "p": 41961.94,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1163-02-60",
   "d": "5 Year FGaaS FC with Bandwidth IP 3",
   "p": 69936.56,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1182-02-12",
   "d": "1 Year FortiCare Premium Upgrade for FGAAS",
   "p": 134.4,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1182-02-36",
   "d": "3 Year FortiCare Premium Upgrade for FGAAS",
   "p": 403.2,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1182-02-60",
   "d": "5 Year FortiCare Premium Upgrade for FGAAS",
   "p": 672,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1185-02-12",
   "d": "1 Year FortiCare Premium Upgrade for FGAAS",
   "p": 268.8,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1185-02-36",
   "d": "3 Year FortiCare Premium Upgrade for FGAAS",
   "p": 806.4,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G091G-1185-02-60",
   "d": "5 Year FortiCare Premium Upgrade for FGAAS",
   "p": 1344,
   "t": "Service"
  },
  {
   "sku": "FG-91G",
   "d": "HW FG-91G",
   "p": 4530,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 7423.4,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 13210.2,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 18997,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 6912.8,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 11678.4,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 16444,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 6061.8,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 9125.4,
   "t": "HW"
  },
  {
   "sku": "FG-91G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 12189,
   "t": "HW"
  },
  {
   "sku": "FC-10-0091G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 2893.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 8680.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 14467,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 2382.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 7148.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 11914,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 1531.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 4595.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 7659,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 1531.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 4595.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 7659,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 680.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 2042.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 3404,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 1021.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 3063.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 5106,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 680.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 2042.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 3404,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 1021.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 3063.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 5106,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 680.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 2042.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 3404,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 510.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 1531.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 2553,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 1021.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 3063.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 5106,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1702,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 5106,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 8510,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1191.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 3574.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 5957,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 1191.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 3574.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 5957,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 680.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 2042.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 3404,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 1021.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 3063.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 5106,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1957.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 5871.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 9786.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 3542.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 7627.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 11712,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0091G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 170.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 510.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 1531.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 2553,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 680.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 2042.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 3404,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 851,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 2553,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 4255,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 170.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 510.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 851,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 408.48,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1225.44,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 2042.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 748.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 2246.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 3744.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 255.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 765.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0091G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 1276.5,
   "t": "Service"
  }
 ],
 "FortiGate 120G": [
  {
   "sku": "FG-120G",
   "d": "HW FG-120G",
   "p": 5787,
   "t": "HW"
  },
  {
   "sku": "FG-120G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 9321.3,
   "t": "HW"
  },
  {
   "sku": "FG-120G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 16389.9,
   "t": "HW"
  },
  {
   "sku": "FG-120G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 23458.5,
   "t": "HW"
  },
  {
   "sku": "FG-120G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 8697.6,
   "t": "HW"
  },
  {
   "sku": "FG-120G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 14518.8,
   "t": "HW"
  },
  {
   "sku": "FG-120G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 20340,
   "t": "HW"
  },
  {
   "sku": "FC-10-F120G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 3534.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 10602.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 17671.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 2910.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 8731.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 14553,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 1871.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 5613.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 9355.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 831.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 2494.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 4158,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 1247.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 3742.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 6237,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 831.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 2494.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 4158,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 1247.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 3742.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 6237,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 831.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 2494.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 4158,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 623.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 1871.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 3118.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 1247.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 3742.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 6237,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 2079,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 6237,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 10395,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1455.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 4365.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 7276.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 831.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 2494.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 4158,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 1247.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 3742.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 6237,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 2390.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 7172.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 11954.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 3994.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 8984.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 13974,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F120G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 207.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 831.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 2494.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 4158,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 1039.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 3118.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 5197.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 207.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 623.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1039.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 498.96,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1496.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 2494.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 914.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 2744.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 4573.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 311.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 935.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F120G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 1559.25,
   "t": "Service"
  }
 ],
 "FortiGate 121G": [
  {
   "sku": "FG-121G",
   "d": "HW FG-121G",
   "p": 6654,
   "t": "HW"
  },
  {
   "sku": "FG-121G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 10541.9,
   "t": "HW"
  },
  {
   "sku": "FG-121G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 18317.7,
   "t": "HW"
  },
  {
   "sku": "FG-121G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 26093.5,
   "t": "HW"
  },
  {
   "sku": "FG-121G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 9855.8,
   "t": "HW"
  },
  {
   "sku": "FG-121G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 16259.4,
   "t": "HW"
  },
  {
   "sku": "FG-121G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 22663,
   "t": "HW"
  },
  {
   "sku": "FC-10-F121G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 3887.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 11663.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 19439.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 3201.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 9605.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 16009,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 2058.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 6174.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 10291.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 914.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 2744.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 4574,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 1372.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 4116.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 6861,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 914.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 2744.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 4574,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 1372.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 4116.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 6861,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 914.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 2744.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 4574,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 686.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 2058.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 3430.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 1372.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 4116.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 6861,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 2287,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 6861,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 11435,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1600.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 4802.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 8004.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 914.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 2744.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 4574,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 1372.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 4116.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 6861,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 2630.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 7890.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 13150.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 4244.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 9733.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 15222,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F121G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 228.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 914.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 2744.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 4574,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 1143.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 3430.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 5717.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 228.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 686.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1143.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 548.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1646.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 2744.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 1006.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 3018.84,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 5031.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 343.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 1029.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F121G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 1715.25,
   "t": "Service"
  },
  {
   "sku": "FG-121G-LENC",
   "d": "HW FG-121G-LENC",
   "p": 6987,
   "t": "HW"
  }
 ],
 "FortiGate 200G": [
  {
   "sku": "FG-200G",
   "d": "HW FG-200G",
   "p": 12051,
   "t": "HW"
  },
  {
   "sku": "FG-200G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 19473.2,
   "t": "HW"
  },
  {
   "sku": "FG-200G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 34317.6,
   "t": "HW"
  },
  {
   "sku": "FG-200G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 49162,
   "t": "HW"
  },
  {
   "sku": "FG-200G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 18163.4,
   "t": "HW"
  },
  {
   "sku": "FG-200G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 30388.2,
   "t": "HW"
  },
  {
   "sku": "FG-200G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 42613,
   "t": "HW"
  },
  {
   "sku": "FC-10-FG2HG-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 7422.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 22266.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 37111,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 6112.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 18337.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 30562,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 3929.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 11788.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 19647,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 1746.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 5239.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 8732,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 2619.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 7858.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 13098,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 1746.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 5239.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 8732,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 2619.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 7858.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 13098,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-159-02-12",
   "d": "1 Year IS SVC",
   "p": 1746.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-159-02-36",
   "d": "3 Year IS SVC",
   "p": 5239.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-159-02-60",
   "d": "5 Year IS SVC",
   "p": 8732,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 1309.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 3929.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 6549,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 2619.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 7858.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 13098,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 4366,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 13098,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 21830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 3056.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 9168.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 15281,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 1746.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 5239.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 8732,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 2619.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 7858.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 13098,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 5020.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 15062.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 25104.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 5929.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 13788.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 21647,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG2HG-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 436.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 1746.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 5239.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 8732,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 2183,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 6549,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 10915,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 436.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1309.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2183,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 436.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 1309.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 2183,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 1047.84,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 3143.52,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 5239.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 1921.04,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 5763.12,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 9605.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 654.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 1964.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG2HG-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 3274.5,
   "t": "Service"
  }
 ],
 "FortiGate 201G": [
  {
   "sku": "FG-201G",
   "d": "HW FG-201G",
   "p": 13328,
   "t": "HW"
  },
  {
   "sku": "FG-201G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 21537.3,
   "t": "HW"
  },
  {
   "sku": "FG-201G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 37955.9,
   "t": "HW"
  },
  {
   "sku": "FG-201G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 54374.5,
   "t": "HW"
  },
  {
   "sku": "FG-201G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 20088.6,
   "t": "HW"
  },
  {
   "sku": "FG-201G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 33609.8,
   "t": "HW"
  },
  {
   "sku": "FG-201G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 47131,
   "t": "HW"
  },
  {
   "sku": "FC-10-F2H1G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 8209.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 24627.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 41046.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 6760.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 20281.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 33803,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 4346.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 13038.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 21730.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 1931.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 5794.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 9658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 2897.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 8692.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 14487,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 1931.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 5794.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 9658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 2897.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 8692.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 14487,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 1931.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 5794.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 9658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 1448.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 4346.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 7243.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 2897.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 8692.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 14487,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 4829,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 14487,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 24145,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 3380.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 10140.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 16901.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 1931.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 5794.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 9658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 2897.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 8692.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 14487,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 5553.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 16660.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 27766.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 6346.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 15038.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 23730.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F2H1G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 482.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 1931.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 5794.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 9658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 2414.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 7243.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 12072.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 482.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1448.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2414.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 482.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 1448.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 2414.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 1158.96,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 3476.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 5794.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 2124.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 6374.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 10623.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 724.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 2173.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F2H1G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 3621.75,
   "t": "Service"
  }
 ],
 "FortiGate 400G": [
  {
   "sku": "FG-400G",
   "d": "HW FG-400G",
   "p": 25931,
   "t": "HW"
  },
  {
   "sku": "FG-400G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 45611.05,
   "t": "HW"
  },
  {
   "sku": "FG-400G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 84971.15,
   "t": "HW"
  },
  {
   "sku": "FG-400G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 124331.25,
   "t": "HW"
  },
  {
   "sku": "FG-400G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 42138.1,
   "t": "HW"
  },
  {
   "sku": "FG-400G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 74552.3,
   "t": "HW"
  },
  {
   "sku": "FG-400G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 106966.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-FG4H0-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 19680.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 59040.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 98400.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 16207.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 48621.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 81035.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 10418.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 31256.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 52094.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 4630.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 13891.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 23153,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 6945.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 20837.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 34729.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 4630.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 13891.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 23153,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 6945.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 20837.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 34729.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-159-02-12",
   "d": "1 Year IS SVC",
   "p": 4630.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-159-02-36",
   "d": "3 Year IS SVC",
   "p": 13891.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-159-02-60",
   "d": "5 Year IS SVC",
   "p": 23153,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 3472.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 10418.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 17364.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 6945.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 20837.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 34729.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 11576.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 34729.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 57882.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 8103.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 24310.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 40517.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 4630.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 13891.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 23153,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 6945.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 20837.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 34729.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 13312.98,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 39938.93,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 66564.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 12418.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 33256.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 54094.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H0-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 1157.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 4630.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 13891.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 23153,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 5788.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 17364.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 28941.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1157.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 3472.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 5788.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 1157.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 3472.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 5788.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 2778.36,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 8335.08,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 13891.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 5093.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 15280.98,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 25468.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 1736.47,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 5209.43,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H0-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 8682.38,
   "t": "Service"
  }
 ],
 "FortiGate 401G": [
  {
   "sku": "FG-401G",
   "d": "HW FG-401G",
   "p": 29162,
   "t": "HW"
  },
  {
   "sku": "FG-401G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 50716.3,
   "t": "HW"
  },
  {
   "sku": "FG-401G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 93824.9,
   "t": "HW"
  },
  {
   "sku": "FG-401G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 136933.5,
   "t": "HW"
  },
  {
   "sku": "FG-401G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 46912.6,
   "t": "HW"
  },
  {
   "sku": "FG-401G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 82413.8,
   "t": "HW"
  },
  {
   "sku": "FG-401G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 117915,
   "t": "HW"
  },
  {
   "sku": "FC-10-FG4H1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 21554.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 64662.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 107771.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 17750.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 53251.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 88753,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 11411.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 34233.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 57055.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 5071.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 15214.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 25358,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 7607.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 22822.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 38037,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 5071.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 15214.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 25358,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 7607.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 22822.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 38037,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 5071.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 15214.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 25358,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 3803.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 11411.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 19018.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 7607.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 22822.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 38037,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 12679,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 38037,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 63395,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 8875.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 26625.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 44376.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 5071.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 15214.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 25358,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 7607.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 22822.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 38037,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 14580.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 43742.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 72904.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 13411.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 36233.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 59055.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG4H1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 1267.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 5071.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 15214.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 25358,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 6339.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 19018.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 31697.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1267.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 3803.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 6339.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 1267.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 3803.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 6339.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 3042.96,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 9128.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 15214.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 5578.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 16736.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 27893.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 1901.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 5705.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG4H1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 9509.25,
   "t": "Service"
  }
 ],
 "FortiGate 700G": [
  {
   "sku": "FG-700G",
   "d": "HW FG-700G",
   "p": 36820,
   "t": "HW"
  },
  {
   "sku": "FG-700G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 61560.1,
   "t": "HW"
  },
  {
   "sku": "FG-700G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 111040.3,
   "t": "HW"
  },
  {
   "sku": "FG-700G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 160520.5,
   "t": "HW"
  },
  {
   "sku": "FG-700G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 57194.2,
   "t": "HW"
  },
  {
   "sku": "FG-700G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 97942.6,
   "t": "HW"
  },
  {
   "sku": "FG-700G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 138691,
   "t": "HW"
  },
  {
   "sku": "FC-10-G7H0G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 24740.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 74220.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 123700.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 20374.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 61122.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 101871,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 13097.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 39293.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 65488.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 5821.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 17463.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 29106,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 8731.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 26195.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 43659,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 5821.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 17463.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 29106,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 8731.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 26195.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 43659,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 5821.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 17463.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 29106,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 4365.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 13097.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 21829.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 8731.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 26195.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 43659,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 14553,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 43659,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 72765,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 10187.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 30561.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 50935.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 5821.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 17463.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 29106,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 8731.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 26195.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 43659,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 16735.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 50207.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 83679.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 15097.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 41293.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 67488.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H0G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 1455.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 5821.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 17463.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 29106,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 7276.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 21829.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 36382.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1455.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 4365.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 7276.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 1455.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 4365.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 7276.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 3492.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 10478.16,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 17463.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 6403.32,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 19209.96,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 32016.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 2182.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 6548.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H0G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 10914.75,
   "t": "Service"
  }
 ],
 "FortiGate 701G": [
  {
   "sku": "FG-701G",
   "d": "HW FG-701G",
   "p": 40167,
   "t": "HW"
  },
  {
   "sku": "FG-701G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 67156.2,
   "t": "HW"
  },
  {
   "sku": "FG-701G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 121134.6,
   "t": "HW"
  },
  {
   "sku": "FG-701G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 175113,
   "t": "HW"
  },
  {
   "sku": "FG-701G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 62393.4,
   "t": "HW"
  },
  {
   "sku": "FG-701G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 106846.2,
   "t": "HW"
  },
  {
   "sku": "FG-701G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 151299,
   "t": "HW"
  },
  {
   "sku": "FC-10-G7H1G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 26989.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 80967.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 134946,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 22226.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 66679.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 111132,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 14288.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 42865.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 71442,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 6350.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 19051.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 31752,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 9525.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 28576.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 47628,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 6350.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 19051.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 31752,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 9525.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 28576.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 47628,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 6350.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 19051.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 31752,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 4762.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 14288.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 9525.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 28576.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 47628,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 15876,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 47628,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 79380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 11113.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 33339.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 55566,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 6350.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 19051.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 31752,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 9525.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 28576.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 47628,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 18257.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 54772.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 91287,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 16288.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 44865.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 73442,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G7H1G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 1587.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 6350.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 19051.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 31752,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1587.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 4762.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 1587.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 4762.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 3810.24,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 11430.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 19051.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 6985.44,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 20956.32,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 34927.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 2381.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 7144.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G7H1G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 11907,
   "t": "Service"
  }
 ],
 "FortiGate 900G": [
  {
   "sku": "FG-900G",
   "d": "HW FG-900G",
   "p": 43659,
   "t": "HW"
  },
  {
   "sku": "FC-10-FG9H0-1082-02-12",
   "d": "1 Year  Sovereign SASE Security",
   "p": 17860.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-1082-02-36",
   "d": "3 Year  Sovereign SASE Security",
   "p": 53581.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-1082-02-60",
   "d": "5 Year  Sovereign SASE Security",
   "p": 89302.5,
   "t": "Service"
  },
  {
   "sku": "FG-900G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 61519.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 97240.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 132961.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 77395.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 144868.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 212341.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 71442,
   "t": "HW"
  },
  {
   "sku": "FG-900G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 127008,
   "t": "HW"
  },
  {
   "sku": "FG-900G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 182574,
   "t": "HW"
  },
  {
   "sku": "FC-10-FG9H0-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 33736.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 101209.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 168682.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 27783,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 83349,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 138915,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 17860.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 53581.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 89302.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 11907,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 35721,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 59535,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 11907,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 35721,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 59535,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-159-02-12",
   "d": "1 Year IS SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-159-02-36",
   "d": "3 Year IS SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-159-02-60",
   "d": "5 Year IS SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 5953.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 17860.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 29767.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 11907,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 35721,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 59535,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 19845,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 59535,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 99225,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 13891.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 41674.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 69457.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 11907,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 35721,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 59535,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 22821.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 68465.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 114108.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 19860.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 55581.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 91302.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H0-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 1984.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 9922.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 29767.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 49612.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1984.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 5953.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 9922.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 1984.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 5953.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 9922.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 4762.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 14288.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 8731.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 26195.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 43659,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 2976.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 8930.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H0-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 14883.75,
   "t": "Service"
  },
  {
   "sku": "FG-900G-DC",
   "d": "HW FG-900G",
   "p": 43659,
   "t": "HW"
  },
  {
   "sku": "FG-900G-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 77395.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 144868.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 212341.5,
   "t": "HW"
  },
  {
   "sku": "FG-900G-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 71442,
   "t": "HW"
  },
  {
   "sku": "FG-900G-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 127008,
   "t": "HW"
  },
  {
   "sku": "FG-900G-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 182574,
   "t": "HW"
  },
  {
   "sku": "FC-10-FD9H0-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 33736.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 101209.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 168682.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 27783,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 83349,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 138915,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 17860.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 53581.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 89302.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 11907,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 35721,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 59535,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 11907,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 35721,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 59535,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-159-02-12",
   "d": "1 Year IS SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-159-02-36",
   "d": "3 Year IS SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-159-02-60",
   "d": "5 Year IS SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 11907,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 35721,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 59535,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 19845,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 59535,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 99225,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 13891.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 41674.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 69457.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 5953.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 17860.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 29767.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 11907,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 35721,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 59535,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 22821.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 68465.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 114108.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 19860.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 55581.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 91302.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H0-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 1984.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 7938,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 9922.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 29767.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 49612.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1984.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 5953.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 9922.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 1984.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 5953.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 9922.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 4762.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 14288.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 23814,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 8731.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 26195.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 43659,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 2976.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 8930.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H0-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 14883.75,
   "t": "Service"
  },
  {
   "sku": "FG-900G-LENC",
   "d": "HW FG-900G-LENC",
   "p": 45842,
   "t": "HW"
  }
 ],
 "FortiGate 901G": [
  {
   "sku": "FC1-10-G0H1G-1161-02-12",
   "d": "1 Year FGaaS Enterprise",
   "p": 46556.01,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1161-02-36",
   "d": "3 Year FGaaS Enterprise",
   "p": 139668.04,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1161-02-60",
   "d": "5 Year FGaaS Enterprise",
   "p": 232780.07,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1162-02-12",
   "d": "1 Year FGaaS UTP",
   "p": 41673.51,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1162-02-36",
   "d": "3 Year FGaaS UTP",
   "p": 125020.54,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1162-02-60",
   "d": "5 Year FGaaS UTP",
   "p": 208367.57,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1160-02-12",
   "d": "1 Year FGaaS FC with Bandwidth IP 2",
   "p": 25398.51,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1160-02-36",
   "d": "3 Year FGaaS FC with Bandwidth IP 2",
   "p": 76195.54,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1160-02-60",
   "d": "5 Year FGaaS FC with Bandwidth IP 2",
   "p": 126992.57,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1164-02-12",
   "d": "1 Year FGaaS Enterprise IP 3",
   "p": 91274.54,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1164-02-36",
   "d": "3 Year FGaaS Enterprise IP 3",
   "p": 273823.61,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1164-02-60",
   "d": "5 Year FGaaS Enterprise IP 3",
   "p": 456372.68,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1165-02-12",
   "d": "1 Year FGaaS UTP IP 3",
   "p": 81509.54,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1165-02-36",
   "d": "3 Year FGaaS UTP IP 3",
   "p": 244528.61,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1165-02-60",
   "d": "5 Year FGaaS UTP IP 3",
   "p": 407547.68,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1163-02-12",
   "d": "1 Year FGaaS FC with Bandwidth IP 3",
   "p": 48959.54,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1163-02-36",
   "d": "3 Year FGaaS FC with Bandwidth IP 3",
   "p": 146878.61,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1163-02-60",
   "d": "5 Year FGaaS FC with Bandwidth IP 3",
   "p": 244797.68,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1182-02-12",
   "d": "1 Year FortiCare Premium Upgrade for FGAAS",
   "p": 1627.5,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1182-02-36",
   "d": "3 Year FortiCare Premium Upgrade for FGAAS",
   "p": 4882.5,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1182-02-60",
   "d": "5 Year FortiCare Premium Upgrade for FGAAS",
   "p": 8137.5,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1185-02-12",
   "d": "1 Year FortiCare Premium Upgrade for FGAAS",
   "p": 3255,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1185-02-36",
   "d": "3 Year FortiCare Premium Upgrade for FGAAS",
   "p": 9765,
   "t": "Service"
  },
  {
   "sku": "FC1-10-G0H1G-1185-02-60",
   "d": "5 Year FortiCare Premium Upgrade for FGAAS",
   "p": 16275,
   "t": "Service"
  },
  {
   "sku": "FG-901G",
   "d": "HW FG-901G",
   "p": 51882,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 86743.05,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 156465.15,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 226187.25,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 80591.1,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 138009.3,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 195427.5,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 70337.85,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 107249.55,
   "t": "HW"
  },
  {
   "sku": "FG-901G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 144161.25,
   "t": "HW"
  },
  {
   "sku": "FC-10-FG9H1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 34861.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 104583.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 174305.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 28709.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 86127.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 143545.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 18455.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 55367.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 92279.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 18455.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 55367.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 92279.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 12303.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 36911.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 61519.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 12303.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 36911.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 61519.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 6151.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 18455.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 30759.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 12303.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 36911.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 61519.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 20506.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 61519.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 102532.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 14354.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 43063.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 71772.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 12303.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 36911.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 61519.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 23582.47,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 70747.43,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 117912.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 20455.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 57367.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 94279.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FG9H1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 2050.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 10253.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 30759.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 51266.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2050.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 6151.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 10253.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 2050.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 6151.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 10253.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 4921.56,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 14764.68,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 9022.86,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 27068.58,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 45114.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 3075.97,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 9227.92,
   "t": "Service"
  },
  {
   "sku": "FC-10-FG9H1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 15379.88,
   "t": "Service"
  },
  {
   "sku": "FG-901G-DC",
   "d": "HW FG-901G",
   "p": 51882,
   "t": "HW"
  },
  {
   "sku": "FG-901G-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 86743.05,
   "t": "HW"
  },
  {
   "sku": "FG-901G-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 156465.15,
   "t": "HW"
  },
  {
   "sku": "FG-901G-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 226187.25,
   "t": "HW"
  },
  {
   "sku": "FG-901G-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 80591.1,
   "t": "HW"
  },
  {
   "sku": "FG-901G-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 138009.3,
   "t": "HW"
  },
  {
   "sku": "FG-901G-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 195427.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-FD9H1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 34861.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 104583.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 174305.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 28709.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 86127.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 143545.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 18455.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 55367.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 92279.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 12303.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 36911.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 61519.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 12303.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 36911.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 61519.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 12303.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 36911.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 61519.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 20506.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 61519.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 102532.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 14354.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 43063.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 71772.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 6151.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 18455.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 30759.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 12303.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 36911.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 61519.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 23582.47,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 70747.43,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 117912.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 20455.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 57367.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 94279.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD9H1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 2050.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 8202.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 41013,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 10253.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 30759.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 51266.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2050.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 6151.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 10253.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 2050.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 6151.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 10253.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 4921.56,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 14764.68,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 24607.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 9022.86,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 27068.58,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 45114.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 3075.97,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 9227.92,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD9H1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 15379.88,
   "t": "Service"
  }
 ],
 "FortiGate 3000G": [
  {
   "sku": "FG-3000G",
   "d": "HWFG-3000G",
   "p": 207679,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 285074.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 439865.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 594656.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 353870.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 646253.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 938636.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 328072,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 568858,
   "t": "HW"
  },
  {
   "sku": "FG-3000G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 809644,
   "t": "HW"
  },
  {
   "sku": "FC-10-G3K0G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 146191.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 438574.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 730957.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 77395.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 232186.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 386977.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 120393,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 361179,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 601965,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 77395.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 232186.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 386977.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 34398,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 103194,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 171990,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 51597,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 154791,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 257985,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 34398,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 103194,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 171990,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 51597,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 154791,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 34398,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 103194,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 171990,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 25798.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 77395.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 128992.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 51597,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 154791,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 257985,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 85995,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 257985,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 429975,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 60196.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 180589.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 300982.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 34398,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 103194,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 171990,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 51597,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 154791,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 257985,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 98894.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 296682.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 494471.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 73796,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 211388,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 348980,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K0G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 34398,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 103194,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 171990,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 42997.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 128992.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 214987.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 8599.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 25798.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 42997.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 8599.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 25798.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 42997.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 20638.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 61916.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 103194,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 37837.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 113513.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 189189,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 12899.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 38697.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K0G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 64496.25,
   "t": "Service"
  }
 ],
 "FortiGate 3001G": [
  {
   "sku": "FG-3001G",
   "d": "HW FG-3001G",
   "p": 223429,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 304381.75,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 466287.25,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 628192.75,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 376339.75,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 682161.25,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 987982.75,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 349355.5,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 601208.5,
   "t": "HW"
  },
  {
   "sku": "FG-3001G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 853061.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-G3K1G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 152910.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 458732.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 764553.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 80952.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 242858.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 404763.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 125926.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 377779.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 629632.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 80952.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 242858.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 404763.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 35979,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 107937,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 179895,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 53968.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 161905.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 269842.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 35979,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 107937,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 179895,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 53968.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 161905.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 269842.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 35979,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 107937,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 179895,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 26984.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 80952.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 134921.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 53968.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 161905.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 269842.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 89947.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 269842.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 449737.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 62963.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 188889.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 314816.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 35979,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 107937,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 179895,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 53968.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 161905.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 269842.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 103439.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 310318.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 517198.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 76958,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 220874,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 364790,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K1G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 35979,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 107937,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 179895,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 44973.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 134921.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 224868.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 8994.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 26984.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 44973.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 8994.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 26984.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 44973.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 21587.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 64762.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 107937,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 39576.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 118730.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 197884.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 13492.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 40476.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K1G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 67460.63,
   "t": "Service"
  }
 ],
 "FortiGate 3500G": [
  {
   "sku": "FG-3500G",
   "d": "HW FG-3500G",
   "p": 317838,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 575135.55,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1089730.65,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1604325.75,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 529730.1,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 953514.3,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1377298.5,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 454054.35,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 726487.05,
   "t": "HW"
  },
  {
   "sku": "FG-3500G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 998919.75,
   "t": "HW"
  },
  {
   "sku": "FC-10-G3K5G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 257297.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 771892.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1286487.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 211892.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 635676.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1059460.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 136216.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 408649.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 681081.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 136216.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 408649.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 681081.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 60540.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 181621.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 302703,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 90810.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 272432.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 454054.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 60540.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 181621.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 302703,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 90810.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 272432.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 454054.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 60540.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 181621.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 302703,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 45405.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 136216.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 227027.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 90810.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 272432.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 454054.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 151351.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 454054.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 756757.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 105946.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 317838.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 529730.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 60540.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 181621.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 302703,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 90810.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 272432.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 454054.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 174054.23,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 522162.67,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 870271.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 126081.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 368243.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 610406,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G3K5G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 60540.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 181621.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 302703,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 75675.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 227027.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 378378.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 15135.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 45405.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 75675.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 15135.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 45405.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 75675.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 36324.36,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 108973.08,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 181621.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 66594.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 199783.98,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 332973.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 22702.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 68108.18,
   "t": "Service"
  },
  {
   "sku": "FC-10-G3K5G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 113513.63,
   "t": "Service"
  }
 ],
 "FortiGate 3501G": [
  {
   "sku": "FG-3501G",
   "d": "HW FG-3501G",
   "p": 333588,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 596134.3,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1121226.9,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1646319.5,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 549802.6,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 982231.8,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1414661,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 472583.1,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 750573.3,
   "t": "HW"
  },
  {
   "sku": "FG-3501G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 1028563.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-G35G1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 262546.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 787638.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1312731.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 216214.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 648643.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1081073,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 138995.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 416985.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 694975.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 138995.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 416985.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 694975.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 61775.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 185326.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 308878,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 92663.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 277990.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 463317,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 61775.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 185326.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 308878,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 92663.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 277990.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 463317,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 61775.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 185326.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 308878,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 46331.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 138995.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 231658.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 92663.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 277990.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 463317,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 154439,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 463317,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 772195,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 108107.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 324321.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 540536.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 61775.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 185326.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 308878,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 92663.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 277990.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 463317,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 177604.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 532814.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 888024.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 128551.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 375653.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 622756,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G35G1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 61775.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 185326.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 308878,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 77219.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 231658.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 386097.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 15443.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 46331.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 77219.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 15443.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 46331.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 77219.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 37065.36,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 111196.08,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 185326.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 67953.16,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 203859.48,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 339765.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 23165.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 69497.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-G35G1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 115829.25,
   "t": "Service"
  }
 ],
 "FortiGate 3800G": [
  {
   "sku": "FG-3800G",
   "d": "HW FG-3800G",
   "p": 519195,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 884673.75,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1615631.25,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2346588.75,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 820177.5,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1422142.5,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2024107.5,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 712683.75,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 1099661.25,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 1486638.75,
   "t": "HW"
  },
  {
   "sku": "FC-10-3K80G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 365478.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1096436.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1827393.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 300982.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 902947.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1504912.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 193488.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 580466.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 967443.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 193488.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 580466.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 967443.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 128992.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 386977.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 644962.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 128992.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 386977.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 644962.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 64496.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 193488.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 322481.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 128992.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 386977.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 644962.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 214987.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 644962.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1074937.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 150491.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 451473.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 752456.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 128992.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 386977.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 644962.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 247235.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 741706.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1236178.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 176990,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 520970,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 864950,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K80G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 107493.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 322481.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 537468.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21498.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 64496.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 107493.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 21498.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 64496.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 107493.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 51597,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 154791,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 94594.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 283783.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 472972.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 32248.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 96744.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K80G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 161240.63,
   "t": "Service"
  },
  {
   "sku": "FG-3800G-DC",
   "d": "HW FG-3800G-DC",
   "p": 519195,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 884673.75,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1615631.25,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2346588.75,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 820177.5,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1422142.5,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2024107.5,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 712683.75,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 1099661.25,
   "t": "HW"
  },
  {
   "sku": "FG-3800G-DC-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 1486638.75,
   "t": "HW"
  },
  {
   "sku": "FC-10-D380G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 365478.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1096436.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1827393.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 193488.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 580466.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 967443.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 300982.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 902947.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1504912.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 193488.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 580466.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 967443.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 128992.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 386977.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 644962.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 128992.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 386977.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 644962.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 64496.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 193488.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 322481.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 128992.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 386977.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 644962.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 214987.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 644962.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1074937.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 150491.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 451473.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 752456.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 128992.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 386977.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 644962.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 247235.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 741706.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1236178.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 176990,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 520970,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 864950,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D380G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 85995,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 429975,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 107493.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 322481.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 537468.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21498.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 64496.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 107493.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 21498.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 64496.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 107493.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 51597,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 154791,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 257985,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 94594.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 283783.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 472972.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 32248.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 96744.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-D380G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 161240.63,
   "t": "Service"
  }
 ],
 "FortiGate 3801G": [
  {
   "sku": "FG-3801G",
   "d": "HW FG-3801G",
   "p": 534945,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 911511.15,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1664643.45,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2417775.75,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 845058.3,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1465284.9,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2085511.5,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 734303.55,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 1133020.65,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 1531737.75,
   "t": "HW"
  },
  {
   "sku": "FC-10-3K81G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 376566.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1129698.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1882830.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 310113.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 930339.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1550566.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 199358.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 598075.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 996792.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 199358.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 598075.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 996792.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 132905.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 398717.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 664528.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 132905.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 398717.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 664528.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 66452.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 199358.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 332264.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 132905.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 398717.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 664528.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 221509.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 664528.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1107547.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 155056.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 465169.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 775283.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 132905.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 398717.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 664528.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 254735.92,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 764207.78,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1273679.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 182207.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 536622.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 891038,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-3K81G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 110754.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 332264.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 553773.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 22150.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 66452.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 110754.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 22150.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 66452.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 110754.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 53162.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 159486.84,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 97464.18,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 292392.54,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 487320.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 33226.43,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 99679.27,
   "t": "Service"
  },
  {
   "sku": "FC-10-3K81G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 166132.13,
   "t": "Service"
  },
  {
   "sku": "FG-3801G-DC",
   "d": "HW FG-3801G-DC",
   "p": 534945,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-1082-12",
   "d": "1 Year HW, Sovereign SASE Security",
   "p": 734303.55,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-1082-36",
   "d": "3 Year HW, Sovereign SASE Security",
   "p": 1133020.65,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-1082-60",
   "d": "5 Year HW, Sovereign SASE Security",
   "p": 1531737.75,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 911511.15,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1664643.45,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2417775.75,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 845058.3,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1465284.9,
   "t": "HW"
  },
  {
   "sku": "FG-3801G-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2085511.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-D381G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 376566.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1129698.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1882830.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-1082-02-12",
   "d": "1 Year Sovereign SASE Security",
   "p": 199358.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-1082-02-36",
   "d": "3 Year Sovereign SASE Security",
   "p": 598075.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-1082-02-60",
   "d": "5 Year Sovereign SASE Security",
   "p": 996792.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 310113.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 930339.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1550566.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 199358.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 598075.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 996792.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 132905.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 398717.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 664528.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 132905.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 398717.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 664528.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 66452.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 199358.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 332264.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 132905.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 398717.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 664528.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 221509.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 664528.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1107547.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 155056.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 465169.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 775283.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 132905.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 398717.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 664528.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 254735.92,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 764207.78,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1273679.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 182207.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 536622.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 891038,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D381G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 88603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 443019,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 110754.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 332264.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 553773.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 22150.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 66452.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 110754.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 22150.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 66452.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 110754.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 53162.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 159486.84,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 265811.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 97464.18,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 292392.54,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 487320.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 33226.43,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 99679.27,
   "t": "Service"
  },
  {
   "sku": "FC-10-D381G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 166132.13,
   "t": "Service"
  }
 ],
 "FortiGate 40F": [
  {
   "sku": "FG-40F",
   "d": "HW FG-40F",
   "p": 917,
   "t": "HW"
  },
  {
   "sku": "FG-40F-HA",
   "d": "HA Pair HW",
   "p": 917,
   "t": "HW"
  },
  {
   "sku": "FG-40F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1452.5,
   "t": "HW"
  },
  {
   "sku": "FG-40F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2362.85,
   "t": "HW"
  },
  {
   "sku": "FG-40F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3192.88,
   "t": "HW"
  },
  {
   "sku": "FG-40F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1358,
   "t": "HW"
  },
  {
   "sku": "FG-40F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2107.7,
   "t": "HW"
  },
  {
   "sku": "FG-40F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2791.25,
   "t": "HW"
  },
  {
   "sku": "FC-10-0040F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 535.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1445.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2275.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 441,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1190.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1874.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 283.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 765.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1204.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 189,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 567,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 945,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 189,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 567,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 945,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 94.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 283.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 472.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 315,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 945,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1575,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 220.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 661.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1102.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 220.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 661.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1102.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 189,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 567,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 945,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 362.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1086.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1811.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 1878,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 2634,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 3390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0040F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 94.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 283.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 472.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 157.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 472.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 787.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 31.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 94.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 157.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 141.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-0040F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 236.25,
   "t": "Service"
  },
  {
   "sku": "FG-40F-3G4G",
   "d": "HW FG-40F-3G4G",
   "p": 1538,
   "t": "HW"
  },
  {
   "sku": "FG-40F-3G4G-HA",
   "d": "HA Pair HW",
   "p": 1538,
   "t": "HW"
  },
  {
   "sku": "FG-40F-3G4G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2569.9,
   "t": "HW"
  },
  {
   "sku": "FG-40F-3G4G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4324.13,
   "t": "HW"
  },
  {
   "sku": "FG-40F-3G4G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 5923.57,
   "t": "HW"
  },
  {
   "sku": "FG-40F-3G4G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2387.8,
   "t": "HW"
  },
  {
   "sku": "FG-40F-3G4G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3832.46,
   "t": "HW"
  },
  {
   "sku": "FG-40F-3G4G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5149.65,
   "t": "HW"
  },
  {
   "sku": "FC-10-F40FG-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1031.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2786.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 4385.57,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 849.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2294.46,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 3611.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 546.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1475.01,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2321.78,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 242.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 728.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1214,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 364.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1092.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1821,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 242.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 728.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1214,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 364.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1092.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1821,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-159-02-12",
   "d": "1 Year IS SVC",
   "p": 242.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-159-02-36",
   "d": "3 Year IS SVC",
   "p": 728.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1214,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 182.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 546.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 910.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 607,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1821,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3035,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 424.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1274.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2124.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 424.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1274.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2124.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 242.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 728.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1214,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 364.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1092.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1821,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 698.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2094.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 3490.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2228.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3685.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 5142,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F40FG-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 60.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 182.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 546.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 910.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 242.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 728.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1214,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 303.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 910.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1517.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 60.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 182.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 303.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 91.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 273.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F40FG-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 455.25,
   "t": "Service"
  }
 ],
 "FortiGate 60F": [
  {
   "sku": "FG-60F",
   "d": "HW FG-60F",
   "p": 1040,
   "t": "HW"
  },
  {
   "sku": "FG-60F-HA",
   "d": "HA Pair HW",
   "p": 1040,
   "t": "HW"
  },
  {
   "sku": "FG-60F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1757.4,
   "t": "HW"
  },
  {
   "sku": "FG-60F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2976.98,
   "t": "HW"
  },
  {
   "sku": "FG-60F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4088.95,
   "t": "HW"
  },
  {
   "sku": "FG-60F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1630.8,
   "t": "HW"
  },
  {
   "sku": "FG-60F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2635.16,
   "t": "HW"
  },
  {
   "sku": "FG-60F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3550.9,
   "t": "HW"
  },
  {
   "sku": "FC-10-0060F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 717.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1936.98,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 3048.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 590.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1595.16,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2510.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 379.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1025.46,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1614.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 168.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 506.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 844,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 253.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 759.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1266,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 168.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 506.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 844,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 253.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 759.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1266,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 168.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 506.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 844,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 126.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 379.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 633,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 422,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1266,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2110,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 295.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 886.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1477,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 295.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 886.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1477,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 168.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 506.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 844,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 253.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 759.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1266,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 485.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1455.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 2426.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2006.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3019.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 4032,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0060F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 126.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 379.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 633,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 168.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 506.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 844,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 211,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 633,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1055,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 42.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 126.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 211,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 63.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 189.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0060F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 316.5,
   "t": "Service"
  },
  {
   "sku": "FG-60F-LENC",
   "d": "HW FG-60F-LENC",
   "p": 1092,
   "t": "HW"
  }
 ],
 "FortiGate 61F": [
  {
   "sku": "FG-61F",
   "d": "HW FG-61F",
   "p": 1375,
   "t": "HW"
  },
  {
   "sku": "FG-61F-HA",
   "d": "HA Pair HW",
   "p": 1375,
   "t": "HW"
  },
  {
   "sku": "FG-61F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2298.1,
   "t": "HW"
  },
  {
   "sku": "FG-61F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3867.37,
   "t": "HW"
  },
  {
   "sku": "FG-61F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 5298.18,
   "t": "HW"
  },
  {
   "sku": "FG-61F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2135.2,
   "t": "HW"
  },
  {
   "sku": "FG-61F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3427.54,
   "t": "HW"
  },
  {
   "sku": "FG-61F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4605.85,
   "t": "HW"
  },
  {
   "sku": "FC-10-0061F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 923.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2492.37,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 3923.18,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 760.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2052.54,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 3230.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 488.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1319.49,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2076.97,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 217.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 651.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1086,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 325.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 977.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1629,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 217.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 651.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1086,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 325.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 977.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1629,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 217.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 651.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1086,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 162.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 488.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 814.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 543,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1629,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2715,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 380.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1140.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1900.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 380.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1140.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1900.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 217.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 651.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1086,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 325.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 977.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1629,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 624.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1873.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 3122.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2151.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3454.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 4758,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0061F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 54.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 162.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 488.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 814.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 217.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 651.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1086,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 271.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 814.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1357.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 54.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 162.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 271.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 81.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 244.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-0061F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 407.25,
   "t": "Service"
  },
  {
   "sku": "FG-61F-LENC",
   "d": "HW FG-61F-LENC",
   "p": 1444,
   "t": "HW"
  }
 ],
 "FortiGate 71F": [
  {
   "sku": "FG-71F",
   "d": "HW FG-71F",
   "p": 1416,
   "t": "HW"
  },
  {
   "sku": "FG-71F-HA",
   "d": "HA Pair HW",
   "p": 1416,
   "t": "HW"
  },
  {
   "sku": "FG-71F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2509.95,
   "t": "HW"
  },
  {
   "sku": "FG-71F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4369.66,
   "t": "HW"
  },
  {
   "sku": "FG-71F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6065.29,
   "t": "HW"
  },
  {
   "sku": "FG-71F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2316.9,
   "t": "HW"
  },
  {
   "sku": "FG-71F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3848.43,
   "t": "HW"
  },
  {
   "sku": "FG-71F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5244.82,
   "t": "HW"
  },
  {
   "sku": "FC-10-0071F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1093.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2953.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 4649.29,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 900.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2432.43,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 3828.82,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 579.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1563.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2461.39,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 257.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 772.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1287,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 386.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1158.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1930.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 257.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 772.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1287,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 386.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1158.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1930.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 257.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 772.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1287,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 193.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 579.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 965.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 643.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1930.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3217.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 450.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1351.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2252.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 450.45,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1351.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2252.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 257.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 772.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1287,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 386.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1158.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1930.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 740.02,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2220.07,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 3700.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2272.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3816.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 5361,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0071F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 64.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 193.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 579.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 965.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 257.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 772.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1287,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 321.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 965.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1608.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 64.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 193.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 321.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 96.53,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 289.57,
   "t": "Service"
  },
  {
   "sku": "FC-10-0071F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 482.63,
   "t": "Service"
  }
 ],
 "FortiGate 80F": [
  {
   "sku": "FG-80F",
   "d": "HW FG-80F",
   "p": 1945,
   "t": "HW"
  },
  {
   "sku": "FG-80F-HA",
   "d": "HA Pair HW",
   "p": 1945,
   "t": "HW"
  },
  {
   "sku": "FG-80F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3447.8,
   "t": "HW"
  },
  {
   "sku": "FG-80F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6002.56,
   "t": "HW"
  },
  {
   "sku": "FG-80F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 8331.9,
   "t": "HW"
  },
  {
   "sku": "FG-80F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 3182.6,
   "t": "HW"
  },
  {
   "sku": "FG-80F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 5286.52,
   "t": "HW"
  },
  {
   "sku": "FG-80F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 7204.8,
   "t": "HW"
  },
  {
   "sku": "FC-10-0080F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1502.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 4057.56,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 6386.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1237.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 3341.52,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 5259.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 795.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 2148.12,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 3381.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 353.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 1060.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1768,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 530.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1591.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 2652,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 353.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 1060.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1768,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 530.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1591.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 2652,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 353.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 1060.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1768,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 265.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 795.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1326,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 884,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2652,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 4420,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 618.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1856.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3094,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 618.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1856.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 3094,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 353.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 1060.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1768,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 530.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1591.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 2652,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1016.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 3049.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 5083,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2560.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 4682.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 6804,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0080F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 88.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 265.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 795.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1326,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 353.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 1060.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1768,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 442,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1326,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 2210,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 88.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 265.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 442,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 132.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 397.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0080F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 663,
   "t": "Service"
  },
  {
   "sku": "FG-80F-DSL",
   "d": "HW FG-80F-DSL",
   "p": 1970,
   "t": "HW"
  },
  {
   "sku": "FG-80F-DSL-HA",
   "d": "HA Pair HW",
   "p": 1970,
   "t": "HW"
  },
  {
   "sku": "FG-80F-DSL-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3492.35,
   "t": "HW"
  },
  {
   "sku": "FG-80F-DSL-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6080.35,
   "t": "HW"
  },
  {
   "sku": "FG-80F-DSL-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 8439.99,
   "t": "HW"
  },
  {
   "sku": "FG-80F-DSL-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 3223.7,
   "t": "HW"
  },
  {
   "sku": "FG-80F-DSL-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 5354.99,
   "t": "HW"
  },
  {
   "sku": "FG-80F-DSL-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 7298.23,
   "t": "HW"
  },
  {
   "sku": "FC-10-F80FD-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1522.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 4110.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 6469.99,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1253.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 3384.99,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 5328.23,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 805.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 2176.07,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 3425.29,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 358.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 1074.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1791,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 537.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1611.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 2686.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 358.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 1074.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1791,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 537.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1611.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 2686.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-159-02-12",
   "d": "1 Year IS SVC",
   "p": 358.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-159-02-36",
   "d": "3 Year IS SVC",
   "p": 1074.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1791,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 268.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 805.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1343.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 895.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2686.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 4477.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 626.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1880.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3134.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 626.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1880.55,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 3134.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 358.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 1074.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1791,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 537.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1611.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 2686.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1029.83,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 3089.47,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 5149.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2574.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 4723.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 6873,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FD-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 89.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 268.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 805.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1343.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 358.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 1074.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1791,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 447.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1343.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 2238.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 89.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 268.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 447.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 134.32,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 402.98,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FD-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 671.63,
   "t": "Service"
  },
  {
   "sku": "FG-80F-POE",
   "d": "HW FG-80F-POE",
   "p": 2267,
   "t": "HW"
  },
  {
   "sku": "FG-80F-POE-HA",
   "d": "HA Pair HW",
   "p": 2267,
   "t": "HW"
  },
  {
   "sku": "FG-80F-POE-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4018.85,
   "t": "HW"
  },
  {
   "sku": "FG-80F-POE-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6996.99,
   "t": "HW"
  },
  {
   "sku": "FG-80F-POE-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 9712.36,
   "t": "HW"
  },
  {
   "sku": "FG-80F-POE-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 3709.7,
   "t": "HW"
  },
  {
   "sku": "FG-80F-POE-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 6162.29,
   "t": "HW"
  },
  {
   "sku": "FG-80F-POE-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 8398.48,
   "t": "HW"
  },
  {
   "sku": "FC-10-F80FP-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1751.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 4729.99,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 7445.36,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1442.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 3895.29,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 6131.48,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 927.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 2504.11,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 3941.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 412.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 1236.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 2061,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 618.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1854.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 3091.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 412.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 1236.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 2061,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 618.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1854.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 3091.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-159-02-12",
   "d": "1 Year IS SVC",
   "p": 412.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-159-02-36",
   "d": "3 Year IS SVC",
   "p": 1236.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-159-02-60",
   "d": "5 Year IS SVC",
   "p": 2061,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 309.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 927.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1545.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1030.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 3091.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 5152.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 721.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2164.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3606.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 721.35,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 2164.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 3606.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 412.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 1236.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 2061,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 618.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1854.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 3091.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1185.08,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 3555.22,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 5925.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2736.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 5209.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 7683,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FP-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 103.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 309.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 927.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1545.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 412.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 1236.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 2061,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 515.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1545.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 2576.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 103.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 309.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 515.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 453.42,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1360.26,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2267.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 154.57,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 463.73,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FP-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 772.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1704.51,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1403.71,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 902.39,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 401.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 601.59,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FC-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 401.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 601.59,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-159-02-12",
   "d": "1 Year IS SVC",
   "p": 401.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1002.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FC-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 701.86,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FC-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 701.86,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FC-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 401.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 601.59,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FC-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1153.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FC-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2853.18,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F80FC-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 100.27,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 300.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 401.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 501.33,
   "t": "Service"
  },
  {
   "sku": "FC-10-F80FC-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 100.27,
   "t": "Service"
  },
  {
   "sku": "FG-80F-LENC",
   "d": "HW FG-80F-LENC",
   "p": 2043,
   "t": "HW"
  }
 ],
 "FortiGate 81F": [
  {
   "sku": "FG-81F",
   "d": "HW FG-81F",
   "p": 2513,
   "t": "HW"
  },
  {
   "sku": "FG-81F-HA",
   "d": "HA Pair HW",
   "p": 2513,
   "t": "HW"
  },
  {
   "sku": "FG-81F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4454.4,
   "t": "HW"
  },
  {
   "sku": "FG-81F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 7754.78,
   "t": "HW"
  },
  {
   "sku": "FG-81F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 10763.95,
   "t": "HW"
  },
  {
   "sku": "FG-81F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 4111.8,
   "t": "HW"
  },
  {
   "sku": "FG-81F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 6829.76,
   "t": "HW"
  },
  {
   "sku": "FG-81F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 9307.9,
   "t": "HW"
  },
  {
   "sku": "FC-10-0081F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1941.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 5241.78,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 8250.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1598.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 4316.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 6794.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 1027.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 2775.06,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 4368.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 456.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 1370.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 2284,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 685.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 2055.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 3426,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 456.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 1370.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 2284,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 685.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 2055.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 3426,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 456.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 1370.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 2284,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 342.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 1027.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1713,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1142,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 3426,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 5710,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 799.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2398.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3997,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 799.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 2398.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 3997,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 456.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 1370.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 2284,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 685.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 2055.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 3426,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1313.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 3939.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 6566.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2870.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 5611.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 8352,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0081F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 114.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 342.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 1027.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1713,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 456.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 1370.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 2284,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 571,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1713,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 2855,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 114.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 342.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 571,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 502.48,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1507.44,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2512.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 171.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 513.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0081F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 856.5,
   "t": "Service"
  },
  {
   "sku": "FG-81F-POE",
   "d": "HW FG-81F-POE",
   "p": 2593,
   "t": "HW"
  },
  {
   "sku": "FG-81F-POE-HA",
   "d": "HA Pair HW",
   "p": 2593,
   "t": "HW"
  },
  {
   "sku": "FG-81F-POE-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4596.45,
   "t": "HW"
  },
  {
   "sku": "FG-81F-POE-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 8002.31,
   "t": "HW"
  },
  {
   "sku": "FG-81F-POE-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 11107.66,
   "t": "HW"
  },
  {
   "sku": "FG-81F-POE-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 4242.9,
   "t": "HW"
  },
  {
   "sku": "FG-81F-POE-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 7047.73,
   "t": "HW"
  },
  {
   "sku": "FG-81F-POE-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 9605.08,
   "t": "HW"
  },
  {
   "sku": "FC-10-F81FP-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 2003.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 5409.31,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 8514.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 1649.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 4454.73,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 7012.07,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 1060.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 2863.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 4507.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 471.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 1414.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 2357,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 707.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 2121.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 3535.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 471.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 1414.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 2357,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 707.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 2121.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 3535.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-159-02-12",
   "d": "1 Year IS SVC",
   "p": 471.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-159-02-36",
   "d": "3 Year IS SVC",
   "p": 1414.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-159-02-60",
   "d": "5 Year IS SVC",
   "p": 2357,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 353.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 1060.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1767.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1178.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 3535.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 5892.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 824.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 2474.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 4124.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 824.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 2474.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 4124.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 471.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 1414.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 2357,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 707.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 2121.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 3535.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 1355.28,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 4065.82,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 6776.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2914.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 5742.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 8571,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F81FP-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 117.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 353.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 1060.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 1767.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 471.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 1414.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 2357,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 589.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 1767.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 2946.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 117.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 353.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 589.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 518.54,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1555.62,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2592.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 176.78,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 530.33,
   "t": "Service"
  },
  {
   "sku": "FC-10-F81FP-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 883.88,
   "t": "Service"
  }
 ],
 "FortiGate 400F": [
  {
   "sku": "FG-400F",
   "d": "HW FG-400F",
   "p": 18449,
   "t": "HW"
  },
  {
   "sku": "FG-400F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 32025.2,
   "t": "HW"
  },
  {
   "sku": "FG-400F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 59177.6,
   "t": "HW"
  },
  {
   "sku": "FG-400F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 86330,
   "t": "HW"
  },
  {
   "sku": "FG-400F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 29629.4,
   "t": "HW"
  },
  {
   "sku": "FG-400F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 51990.2,
   "t": "HW"
  },
  {
   "sku": "FG-400F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 74351,
   "t": "HW"
  },
  {
   "sku": "FC-10-0400F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 13576.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 40728.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 67881,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 11180.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 33541.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 55902,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 7187.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 21562.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 35937,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 4791.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 14374.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 23958,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 4791.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 14374.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 23958,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 2395.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 7187.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 11979,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 7986,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 23958,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 39930,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 5590.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 16770.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 27951,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 4791.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 14374.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 23958,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 9183.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 27551.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 45919.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 9187.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 23562.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 37937,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0400F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 798.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 3993,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 11979,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 19965,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 798.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2395.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 3993,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 798.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 2395.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 3993,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 1916.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 5749.92,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 3513.84,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 10541.52,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 17569.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 1197.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 3593.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-0400F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 5989.5,
   "t": "Service"
  },
  {
   "sku": "FG-400F-DC",
   "d": "HW FG-400F-DC",
   "p": 18449,
   "t": "HW"
  },
  {
   "sku": "FG-400F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 32025.2,
   "t": "HW"
  },
  {
   "sku": "FG-400F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 59177.6,
   "t": "HW"
  },
  {
   "sku": "FG-400F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 86330,
   "t": "HW"
  },
  {
   "sku": "FG-400F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 29629.4,
   "t": "HW"
  },
  {
   "sku": "FG-400F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 51990.2,
   "t": "HW"
  },
  {
   "sku": "FG-400F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 74351,
   "t": "HW"
  },
  {
   "sku": "FC-10-FD4H0-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 13576.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 40728.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 67881,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 11180.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 33541.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 55902,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 7187.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 21562.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 35937,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 4791.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 14374.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 23958,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 4791.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 14374.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 23958,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-159-02-12",
   "d": "1 Year IS SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-159-02-36",
   "d": "3 Year IS SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-159-02-60",
   "d": "5 Year IS SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 2395.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 7187.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 11979,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 7986,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 23958,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 39930,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 5590.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 16770.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 27951,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 4791.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 14374.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 23958,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 9183.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 27551.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 45919.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 9187.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 23562.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 37937,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H0-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 798.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 3194.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 15972,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 3993,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 11979,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 19965,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 798.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2395.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 3993,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 798.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 2395.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 3993,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 1916.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 5749.92,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 9583.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 3513.84,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 10541.52,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 17569.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 1197.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 3593.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H0-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 5989.5,
   "t": "Service"
  },
  {
   "sku": "FG-400F-LENC",
   "d": "HW FG-400F-LENC",
   "p": 19372,
   "t": "HW"
  }
 ],
 "FortiGate 401F": [
  {
   "sku": "FG-401F",
   "d": "HW FG-401F",
   "p": 22802,
   "t": "HW"
  },
  {
   "sku": "FG-401F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 38533.8,
   "t": "HW"
  },
  {
   "sku": "FG-401F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 69997.4,
   "t": "HW"
  },
  {
   "sku": "FG-401F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 101461,
   "t": "HW"
  },
  {
   "sku": "FG-401F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 35757.6,
   "t": "HW"
  },
  {
   "sku": "FG-401F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 61668.8,
   "t": "HW"
  },
  {
   "sku": "FG-401F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 87580,
   "t": "HW"
  },
  {
   "sku": "FC-10-0401F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 15731.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 47195.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 78659,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 12955.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 38866.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 64778,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 8328.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 24985.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 41643,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 5552.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 16657.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 27762,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 5552.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 16657.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 27762,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 2776.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 8328.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 13881,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 9254,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 27762,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 46270,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 6477.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 19433.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 32389,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 5552.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 16657.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 27762,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 10642.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 31926.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 53210.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 10328.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 26985.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 43643,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0401F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 925.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 4627,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 13881,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 23135,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 925.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2776.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 4627,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 925.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 2776.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 4627,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 2220.96,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 6662.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 4071.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 12215.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 20358.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 1388.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 4164.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-0401F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 6940.5,
   "t": "Service"
  },
  {
   "sku": "FG-401F-DC",
   "d": "HW FG-401F-DC",
   "p": 22802,
   "t": "HW"
  },
  {
   "sku": "FG-401F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 38533.8,
   "t": "HW"
  },
  {
   "sku": "FG-401F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 69997.4,
   "t": "HW"
  },
  {
   "sku": "FG-401F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 101461,
   "t": "HW"
  },
  {
   "sku": "FG-401F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 35757.6,
   "t": "HW"
  },
  {
   "sku": "FG-401F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 61668.8,
   "t": "HW"
  },
  {
   "sku": "FG-401F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 87580,
   "t": "HW"
  },
  {
   "sku": "FC-10-FD4H1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 15731.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 47195.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 78659,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 12955.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 38866.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 64778,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 8328.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 24985.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 41643,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 5552.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 16657.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 27762,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 5552.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 16657.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 27762,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 2776.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 8328.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 13881,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 9254,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 27762,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 46270,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 6477.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 19433.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 32389,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 5552.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 16657.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 27762,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 10642.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 31926.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 53210.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 10328.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 26985.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 43643,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD4H1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 925.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 3701.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 18508,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 4627,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 13881,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 23135,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 925.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2776.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 4627,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 925.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 2776.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 4627,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 2220.96,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 6662.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 11104.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 4071.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 12215.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 20358.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 1388.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 4164.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD4H1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 6940.5,
   "t": "Service"
  }
 ],
 "FortiGate 1200G": [
  {
   "sku": "FG-1200G",
   "d": "HW FG-1200G",
   "p": 85000,
   "t": "HW"
  },
  {
   "sku": "FG-1200G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 157250,
   "t": "HW"
  },
  {
   "sku": "FG-1200G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 301750,
   "t": "HW"
  },
  {
   "sku": "FG-1200G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 446250,
   "t": "HW"
  },
  {
   "sku": "FG-1200G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 144500,
   "t": "HW"
  },
  {
   "sku": "FG-1200G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 263500,
   "t": "HW"
  },
  {
   "sku": "FG-1200G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 382500,
   "t": "HW"
  },
  {
   "sku": "FC-10-G1K2G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 72250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 216750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 361250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 59500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 178500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 297500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 38250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 114750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 191250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 17000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 51000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 85000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 25500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 76500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 127500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 17000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 51000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 85000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 25500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 76500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 127500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 17000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 51000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 85000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 12750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 38250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 63750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 25500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 76500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 127500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 42500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 127500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 212500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 29750,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 89250,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 148750,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 17000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 51000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 85000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 25500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 76500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 127500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 48875,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 146625,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 244375,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 39000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 107000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 175000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G1K2G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 4250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 17000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 51000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 85000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 21250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 63750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 106250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 4250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 12750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 4250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 12750,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 21250,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 10200,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 30600,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 51000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 18700,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 56100,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 93500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 6375,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 19125,
   "t": "Service"
  },
  {
   "sku": "FC-10-G1K2G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 31875,
   "t": "Service"
  }
 ],
 "FortiGate 1201G": [
  {
   "sku": "FG-1201G",
   "d": "HW FG-1201G",
   "p": 100000,
   "t": "HW"
  },
  {
   "sku": "FG-1201G-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 185000,
   "t": "HW"
  },
  {
   "sku": "FG-1201G-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 355000,
   "t": "HW"
  },
  {
   "sku": "FG-1201G-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 525000,
   "t": "HW"
  },
  {
   "sku": "FG-1201G-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 170000,
   "t": "HW"
  },
  {
   "sku": "FG-1201G-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 310000,
   "t": "HW"
  },
  {
   "sku": "FG-1201G-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 450000,
   "t": "HW"
  },
  {
   "sku": "FC-10-G12G1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 85000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 255000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 425000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 70000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 210000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 350000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 45000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 135000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 225000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 20000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 60000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 100000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 30000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 90000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 150000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 20000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 60000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 100000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 30000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 90000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 150000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 20000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 60000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 100000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 15000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 45000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 75000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-1435-02-12",
   "d": "1 Year Inline AI SCT SVC",
   "p": 30000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-1435-02-36",
   "d": "3 Year Inline AI SCT SVC",
   "p": 90000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-1435-02-60",
   "d": "5 Year Inline AI SCT SVC",
   "p": 150000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 50000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 150000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 250000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 35000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 105000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 175000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 20000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 60000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 100000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 30000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 90000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 150000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 57500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 172500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 287500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 45000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 125000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 205000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G12G1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 20000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 60000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 100000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 25000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 75000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 125000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 15000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 25000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 15000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 25000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 12000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 36000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 60000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 22000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 66000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 110000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 7500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 22500,
   "t": "Service"
  },
  {
   "sku": "FC-10-G12G1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 37500,
   "t": "Service"
  }
 ],
 "FortiGate 1800F": [
  {
   "sku": "FG-1800F",
   "d": "HW FG-1800F",
   "p": 69136,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 118601.75,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 217533.25,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 316464.75,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 109872.5,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 191345.5,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 272818.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F18HF-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 49465.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 148397.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 247328.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 40736.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 122209.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 203682.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 26187.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 78563.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 130938.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 17458.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 52375.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 87292.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 17458.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 52375.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 87292.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-159-02-12",
   "d": "1 Year IS SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-159-02-36",
   "d": "3 Year IS SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-159-02-60",
   "d": "5 Year IS SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 8729.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 26187.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 43646.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 29097.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 87292.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 145487.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 20368.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 61104.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 101841.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 17458.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 52375.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 87292.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 33462.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 100386.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 167310.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 28278,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 74834,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 121390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18HF-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 2909.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 14548.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 43646.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 72743.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2909.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 8729.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 14548.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 2909.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 8729.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 14548.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 6983.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 20950.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 12802.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 38408.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 64014.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 4364.63,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 13093.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18HF-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 21823.13,
   "t": "Service"
  },
  {
   "sku": "FG-1800F-DC",
   "d": "HW FG-1800F-DC",
   "p": 69136,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 118601.75,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 217533.25,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 316464.75,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 109872.5,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 191345.5,
   "t": "HW"
  },
  {
   "sku": "FG-1800F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 272818.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-D18HF-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 49465.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 148397.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 247328.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 40736.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 122209.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 203682.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 26187.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 78563.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 130938.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 17458.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 52375.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 87292.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 17458.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 52375.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 87292.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-159-02-12",
   "d": "1 Year IS SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-159-02-36",
   "d": "3 Year IS SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-159-02-60",
   "d": "5 Year IS SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 29097.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 87292.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 145487.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 20368.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 61104.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 101841.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 8729.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 26187.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 43646.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 17458.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 52375.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 87292.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 33462.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 100386.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 167310.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 28278,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 74834,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 121390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18HF-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 2909.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 11639,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 58195,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 14548.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 43646.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 72743.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2909.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 8729.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 14548.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 2909.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 8729.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 14548.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 6983.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 20950.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 34917,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 12802.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 38408.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 64014.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 4364.63,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 13093.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18HF-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 21823.13,
   "t": "Service"
  },
  {
   "sku": "FG-1800F-LENC",
   "d": "HW FG-1800F-LENC",
   "p": 72593,
   "t": "HW"
  }
 ],
 "FortiGate 1801F": [
  {
   "sku": "FG-1801F",
   "d": "HW FG-1801F",
   "p": 74898,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 128486.25,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 235662.75,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 342839.25,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 119029.5,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 207292.5,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 295555.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F18F1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 53588.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 160764.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 267941.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 44131.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 132394.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 220657.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 28370.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 85110.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 141851.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 18913.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 56740.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 94567.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 18913.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 56740.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 94567.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 9456.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 28370.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 47283.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 31522.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 94567.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 157612.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 22065.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 66197.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 110328.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 18913.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 56740.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 94567.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 36250.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 108752.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 181254.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 30218,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 80654,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 131090,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F18F1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 3152.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 15761.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 47283.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 78806.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 3152.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 9456.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 15761.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 3152.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 9456.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 15761.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 7565.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 22696.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 13869.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 41609.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 69349.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 4728.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 14185.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-F18F1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 23641.88,
   "t": "Service"
  },
  {
   "sku": "FG-1801F-DC",
   "d": "HW FG-1801F-DC",
   "p": 74898,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 128486.25,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 235662.75,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 342839.25,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 119029.5,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 207292.5,
   "t": "HW"
  },
  {
   "sku": "FG-1801F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 295555.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-D18F1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 53588.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 160764.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 267941.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 44131.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 132394.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 220657.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 28370.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 85110.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 141851.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 18913.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 56740.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 94567.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 18913.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 56740.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 94567.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 31522.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 94567.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 157612.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 22065.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 66197.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 110328.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 9456.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 28370.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 47283.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 18913.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 56740.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 94567.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 36250.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 108752.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 181254.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 30218,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 80654,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 131090,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D18F1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 3152.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 12609,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 63045,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 15761.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 47283.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 78806.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 3152.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 9456.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 15761.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 3152.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 9456.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 15761.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 7565.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 22696.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 37827,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 13869.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 41609.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 69349.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 4728.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 14185.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-D18F1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 23641.88,
   "t": "Service"
  },
  {
   "sku": "FG-1801F-LENC",
   "d": "HW FG-1801F-LENC",
   "p": 78643,
   "t": "HW"
  }
 ],
 "FortiGate 2600F": [
  {
   "sku": "FG-2600F",
   "d": "HW FG-2600F",
   "p": 90741,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 157520.4,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 291079.2,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 424638,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 145735.8,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 255725.4,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 365715,
   "t": "HW"
  },
  {
   "sku": "FC-10-F26HF-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 66779.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 200338.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 333897,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 54994.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 164984.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 274974,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 35353.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 106061.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 176769,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 23569.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 70707.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 117846,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 23569.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 70707.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 117846,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-159-02-12",
   "d": "1 Year IS SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-159-02-36",
   "d": "3 Year IS SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-159-02-60",
   "d": "5 Year IS SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 11784.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 35353.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 58923,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 39282,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 117846,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 196410,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 27497.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 82492.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 137487,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 23569.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 70707.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 117846,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 45174.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 135522.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 225871.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 36425.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 99276.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 162128,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26HF-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 3928.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 19641,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 58923,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 98205,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 3928.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 11784.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 19641,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 3928.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 11784.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 19641,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 9427.68,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 28283.04,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 17284.08,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 51852.24,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 86420.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 5892.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 17676.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26HF-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 29461.5,
   "t": "Service"
  },
  {
   "sku": "FG-2600F-DC",
   "d": "HW FG-2600F-DC",
   "p": 90741,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 157520.4,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 291079.2,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 424638,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 145735.8,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 255725.4,
   "t": "HW"
  },
  {
   "sku": "FG-2600F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 365715,
   "t": "HW"
  },
  {
   "sku": "FC-10-FD26F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 66779.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 200338.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 333897,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 54994.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 164984.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 274974,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 35353.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 106061.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 176769,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 23569.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 70707.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 117846,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 23569.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 70707.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 117846,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 39282,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 117846,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 196410,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 27497.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 82492.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 137487,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 11784.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 35353.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 58923,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 23569.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 70707.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 117846,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 45174.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 135522.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 225871.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 36425.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 99276.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 162128,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD26F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 3928.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 15712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 78564,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 19641,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 58923,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 98205,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 3928.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 11784.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 19641,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 3928.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 11784.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 19641,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 9427.68,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 28283.04,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 47138.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 17284.08,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 51852.24,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 86420.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 5892.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 17676.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD26F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 29461.5,
   "t": "Service"
  }
 ],
 "FortiGate 2601F": [
  {
   "sku": "FG-2601F",
   "d": "HW FG-2601F",
   "p": 98519,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 169007.8,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 309985.4,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 450963,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 156568.6,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 272667.8,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 388767,
   "t": "HW"
  },
  {
   "sku": "FC-10-F26F1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 70488.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 211466.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 352444,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 58049.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 174148.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 290248,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 37317.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 111952.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 186588,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 24878.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 74635.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 124392,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 24878.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 74635.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 124392,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 12439.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 37317.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 62196,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 41464,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 124392,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 207320,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 29024.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 87074.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 145124,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 24878.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 74635.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 124392,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 47683.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 143050.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 238418,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 38171.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 104513.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 170856,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F26F1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 4146.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 20732,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 62196,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 103660,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 4146.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 12439.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 20732,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 4146.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 12439.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 20732,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 9951.36,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 29854.08,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 18244.16,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 54732.48,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 91220.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 6219.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 18658.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F26F1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 31098,
   "t": "Service"
  },
  {
   "sku": "FG-2601F-DC",
   "d": "HW FG-2601F-DC",
   "p": 98519,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 169007.8,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 309985.4,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 450963,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 156568.6,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 272667.8,
   "t": "HW"
  },
  {
   "sku": "FG-2601F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 388767,
   "t": "HW"
  },
  {
   "sku": "FC-10-FD261-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 70488.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 211466.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 352444,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 58049.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 174148.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 290248,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 37317.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 111952.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 186588,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 24878.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 74635.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 124392,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 24878.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 74635.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 124392,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-159-02-12",
   "d": "1 Year IS SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-159-02-36",
   "d": "3 Year IS SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-159-02-60",
   "d": "5 Year IS SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 41464,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 124392,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 207320,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 29024.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 87074.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 145124,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 12439.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 37317.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 62196,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 24878.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 74635.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 124392,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 47683.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 143050.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 238418,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 38171.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 104513.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 170856,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD261-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 4146.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 16585.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 82928,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 20732,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 62196,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 103660,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 4146.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 12439.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 20732,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 4146.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 12439.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 20732,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 9951.36,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 29854.08,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 49756.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 18244.16,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 54732.48,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 91220.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 6219.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 18658.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD261-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 31098,
   "t": "Service"
  },
  {
   "sku": "FG-2601F-LENC",
   "d": "HW FG-2601F-LENC",
   "p": 103445,
   "t": "HW"
  }
 ],
 "FortiGate 3000F": [
  {
   "sku": "FG-3000F",
   "d": "HW FG-3000F",
   "p": 136076,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 236218.75,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 436504.25,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 636789.75,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 218546.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 383487.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 548428.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F3K0F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 100142.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 300428.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 500713.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 82470.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 247411.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 412352.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 53016.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 159050.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 265083.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 35344.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 106033.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 176722.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 35344.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 106033.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 176722.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 17672.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 53016.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 88361.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 58907.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 176722.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 294537.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 41235.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 123705.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 206176.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 35344.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 106033.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 176722.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 67743.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 203230.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 338718.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 52126,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 146378,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 240630,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K0F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 29453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 88361.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 147268.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 5890.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 17672.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 29453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 5890.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 17672.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 29453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 14137.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 42413.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 25919.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 77757.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 129596.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 8836.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 26508.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K0F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 44180.63,
   "t": "Service"
  },
  {
   "sku": "FG-3000F-DC",
   "d": "HW FG-3000F-DC",
   "p": 136076,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 236218.75,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 436504.25,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 636789.75,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 218546.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 383487.5,
   "t": "HW"
  },
  {
   "sku": "FG-3000F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 548428.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-FD3K0-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 100142.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 300428.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 500713.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 82470.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 247411.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 412352.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 53016.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 159050.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 265083.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 35344.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 106033.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 176722.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 35344.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 106033.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 176722.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-159-02-12",
   "d": "1 Year IS SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-159-02-36",
   "d": "3 Year IS SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-159-02-60",
   "d": "5 Year IS SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 58907.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 176722.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 294537.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 41235.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 123705.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 206176.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 17672.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 53016.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 88361.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 35344.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 106033.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 176722.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 67743.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 203230.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 338718.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 52126,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 146378,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 240630,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K0-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 23563,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 117815,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 29453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 88361.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 147268.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 5890.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 17672.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 29453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 5890.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 17672.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 29453.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 14137.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 42413.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 70689,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 25919.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 77757.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 129596.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 8836.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 26508.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K0-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 44180.63,
   "t": "Service"
  }
 ],
 "FortiGate 3001F": [
  {
   "sku": "FG-3001F",
   "d": "HW FG-3001F",
   "p": 143717,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 249482.5,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 461013.5,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 672544.5,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 230818,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 405020,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 579222,
   "t": "HW"
  },
  {
   "sku": "FC-10-F3K1F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 105765.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 317296.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 528827.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 87101,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 261303,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 435505,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 55993.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 167980.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 279967.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 37329,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 111987,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 186645,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 37329,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 111987,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 186645,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 18664.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 55993.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 93322.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 62215,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 186645,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 311075,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 43550.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 130651.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 217752.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 37329,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 111987,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 186645,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 71547.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 214641.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 357736.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 54772,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 154316,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 253860,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K1F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 31107.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 93322.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 155537.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 6221.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18664.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 31107.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 6221.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 18664.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 31107.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 14931.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 44794.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 27374.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 82123.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 136873,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 9332.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 27996.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K1F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 46661.25,
   "t": "Service"
  },
  {
   "sku": "FG-3001F-DC",
   "d": "HW FG-3001F-DC",
   "p": 143717,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 249482.5,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 461013.5,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 672544.5,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 230818,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 405020,
   "t": "HW"
  },
  {
   "sku": "FG-3001F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 579222,
   "t": "HW"
  },
  {
   "sku": "FC-10-FD3K1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 105765.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 317296.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 528827.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 87101,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 261303,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 435505,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 55993.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 167980.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 279967.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 37329,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 111987,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 186645,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 37329,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 111987,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 186645,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 62215,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 186645,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 311075,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 43550.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 130651.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 217752.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 18664.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 55993.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 93322.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 37329,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 111987,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 186645,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 71547.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 214641.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 357736.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 54772,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 154316,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 253860,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FD3K1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 24886,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 124430,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 31107.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 93322.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 155537.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 6221.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18664.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 31107.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 6221.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 18664.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 31107.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 14931.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 44794.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 74658,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 27374.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 82123.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 136873,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 9332.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 27996.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FD3K1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 46661.25,
   "t": "Service"
  },
  {
   "sku": "FG-3001F-LENC",
   "d": "HW FG-3001F-LENC",
   "p": 150903,
   "t": "HW"
  }
 ],
 "FortiGate 3200F": [
  {
   "sku": "FG-3200F",
   "d": "HW FG-3200F",
   "p": 181913,
   "t": "HW"
  },
  {
   "sku": "FG-3200F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 315788,
   "t": "HW"
  },
  {
   "sku": "FG-3200F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 583538,
   "t": "HW"
  },
  {
   "sku": "FG-3200F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 851288,
   "t": "HW"
  },
  {
   "sku": "FG-3200F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 292163,
   "t": "HW"
  },
  {
   "sku": "FG-3200F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 512663,
   "t": "HW"
  },
  {
   "sku": "FG-3200F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 733163,
   "t": "HW"
  },
  {
   "sku": "FC-10-F3K2F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 133875,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 401625,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 669375,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 110250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 330750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 551250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 70875,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 212625,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 354375,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 31500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 94500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 157500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 47250,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 141750,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 236250,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 31500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 94500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 157500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 47250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 141750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 236250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 31500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 94500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 157500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 23625,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 70875,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 118125,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 78750,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 236250,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 393750,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 55125,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 165375,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 275625,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 31500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 94500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 157500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 47250,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 141750,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 236250,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 90562.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 271687.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 452812.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 68000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 194000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 320000,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K2F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 31500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 94500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 157500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-284-02-12",
   "d": "1 Year ASE FC SVC",
   "p": 39375,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-284-02-36",
   "d": "3 Year ASE FC SVC",
   "p": 118125,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-284-02-60",
   "d": "5 Year ASE FC SVC",
   "p": 196875,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 7875,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 23625,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 39375,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 7875,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 23625,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 39375,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 18900,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 56700,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 94500,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 34650,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 103950,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 173250,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 11812.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 35437.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K2F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 59062.5,
   "t": "Service"
  }
 ],
 "FortiGate 3201F": [
  {
   "sku": "FG-3201F",
   "d": "HW FG-3201F",
   "p": 189189,
   "t": "HW"
  },
  {
   "sku": "FG-3201F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 328419,
   "t": "HW"
  },
  {
   "sku": "FG-3201F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 606879,
   "t": "HW"
  },
  {
   "sku": "FG-3201F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 885339,
   "t": "HW"
  },
  {
   "sku": "FG-3201F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 303849,
   "t": "HW"
  },
  {
   "sku": "FG-3201F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 533169,
   "t": "HW"
  },
  {
   "sku": "FG-3201F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 762489,
   "t": "HW"
  },
  {
   "sku": "FC-10-F32F1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 139230,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 417690,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 696150,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 114660,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 343980,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 573300,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 73710,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 221130,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 368550,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 32760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 98280,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 163800,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 49140,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 147420,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 245700,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 32760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 98280,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 163800,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 49140,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 147420,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 245700,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 32760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 98280,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 163800,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 24570,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 73710,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 122850,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 81900,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 245700,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 409500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 57330,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 171990,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 286650,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 32760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 98280,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 163800,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 49140,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 147420,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 245700,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 94185,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 282555,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 470925,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 70520,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 201560,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 332600,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F32F1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 32760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 98280,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 163800,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 40950,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 122850,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 204750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 8190,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 24570,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 40950,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 8190,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 24570,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 40950,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 19656,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 58968,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 98280,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 36036,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 108108,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 180180,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 12285,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 36855,
   "t": "Service"
  },
  {
   "sku": "FC-10-F32F1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 61425,
   "t": "Service"
  }
 ],
 "FortiGate 3500F": [
  {
   "sku": "FG-3500F",
   "d": "HW FG-3500F",
   "p": 298337,
   "t": "HW"
  },
  {
   "sku": "FG-3500F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 517892,
   "t": "HW"
  },
  {
   "sku": "FG-3500F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 957002,
   "t": "HW"
  },
  {
   "sku": "FG-3500F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1396112,
   "t": "HW"
  },
  {
   "sku": "FG-3500F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 479147,
   "t": "HW"
  },
  {
   "sku": "FG-3500F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 840767,
   "t": "HW"
  },
  {
   "sku": "FG-3500F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1202387,
   "t": "HW"
  },
  {
   "sku": "FC-10-F3K5F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 219555,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 658665,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1097775,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 180810,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 542430,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 904050,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 116235,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 348705,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 581175,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 51660,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 154980,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 258300,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 77490,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 232470,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 387450,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 51660,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 154980,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 258300,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 77490,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 232470,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 387450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 51660,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 154980,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 258300,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 38745,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 116235,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 193725,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 129150,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 387450,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 645750,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 90405,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 271215,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 452025,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 51660,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 154980,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 258300,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 77490,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 232470,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 387450,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 148522.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 445567.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 742612.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 108320,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 314960,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 521600,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K5F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 51660,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 154980,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 258300,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 64575,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 193725,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 322875,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 12915,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 38745,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 64575,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 12915,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 38745,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 64575,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 30996,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 92988,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 154980,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 56826,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 170478,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 284130,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 19372.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 58117.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K5F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 96862.5,
   "t": "Service"
  },
  {
   "sku": "FG-3500F-LENC",
   "d": "HW FG-3500F-LENC",
   "p": 313254,
   "t": "HW"
  }
 ],
 "FortiGate 3501F": [
  {
   "sku": "FC1-10-S35F1-1161-02-12",
   "d": "1 Year FGaaS Enterprise",
   "p": 266552.35,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1161-02-36",
   "d": "3 Year FGaaS Enterprise",
   "p": 799657.05,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1161-02-60",
   "d": "5 Year FGaaS Enterprise",
   "p": 1332761.74,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1162-02-12",
   "d": "1 Year FGaaS UTP",
   "p": 233477.35,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1162-02-36",
   "d": "3 Year FGaaS UTP",
   "p": 700432.05,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1162-02-60",
   "d": "5 Year FGaaS UTP",
   "p": 1167386.74,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1160-02-12",
   "d": "1 Year FGaaS FC with Bandwidth IP 2",
   "p": 123227.35,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1160-02-36",
   "d": "3 Year FGaaS FC with Bandwidth IP 2",
   "p": 369682.05,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1160-02-60",
   "d": "5 Year FGaaS FC with Bandwidth IP 2",
   "p": 616136.74,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1164-02-12",
   "d": "1 Year FGaaS Enterprise IP 3",
   "p": 531267.19,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1164-02-36",
   "d": "3 Year FGaaS Enterprise IP 3",
   "p": 1593801.56,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1164-02-60",
   "d": "5 Year FGaaS Enterprise IP 3",
   "p": 2656335.94,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1165-02-12",
   "d": "1 Year FGaaS UTP IP 3",
   "p": 465117.19,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1165-02-36",
   "d": "3 Year FGaaS UTP IP 3",
   "p": 1395351.56,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1165-02-60",
   "d": "5 Year FGaaS UTP IP 3",
   "p": 2325585.94,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1163-02-12",
   "d": "1 Year FGaaS FC with Bandwidth IP 3",
   "p": 244617.19,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1163-02-36",
   "d": "3 Year FGaaS FC with Bandwidth IP 3",
   "p": 733851.56,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1163-02-60",
   "d": "5 Year FGaaS FC with Bandwidth IP 3",
   "p": 1223085.94,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1182-02-12",
   "d": "1 Year FortiCare Premium Upgrade for FGAAS",
   "p": 11025,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1182-02-36",
   "d": "3 Year FortiCare Premium Upgrade for FGAAS",
   "p": 33075,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1182-02-60",
   "d": "5 Year FortiCare Premium Upgrade for FGAAS",
   "p": 55125,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1185-02-12",
   "d": "1 Year FortiCare Premium Upgrade for FGAAS",
   "p": 22050,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1185-02-36",
   "d": "3 Year FortiCare Premium Upgrade for FGAAS",
   "p": 66150,
   "t": "Service"
  },
  {
   "sku": "FC1-10-S35F1-1185-02-60",
   "d": "5 Year FortiCare Premium Upgrade for FGAAS",
   "p": 110250,
   "t": "Service"
  },
  {
   "sku": "FG-3501F",
   "d": "HW FG-3501F",
   "p": 305613,
   "t": "HW"
  },
  {
   "sku": "FG-3501F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 530523,
   "t": "HW"
  },
  {
   "sku": "FG-3501F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 980343,
   "t": "HW"
  },
  {
   "sku": "FG-3501F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1430163,
   "t": "HW"
  },
  {
   "sku": "FG-3501F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 490833,
   "t": "HW"
  },
  {
   "sku": "FG-3501F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 861273,
   "t": "HW"
  },
  {
   "sku": "FG-3501F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1231713,
   "t": "HW"
  },
  {
   "sku": "FC-10-F35F1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 224910,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 674730,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1124550,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 185220,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 555660,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 926100,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 119070,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 357210,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 595350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 52920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 158760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 264600,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 79380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 238140,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 396900,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 52920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 158760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 264600,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 79380,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 238140,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 396900,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 52920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 158760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 264600,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 119070,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 198450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 132300,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 396900,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 661500,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 92610,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 277830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 463050,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 52920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 158760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 264600,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 79380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 238140,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 396900,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 152145,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 456435,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 760725,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 110840,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 322520,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 534200,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F35F1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 52920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 158760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 264600,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 66150,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 198450,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 330750,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 13230,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 66150,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 13230,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 39690,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 66150,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 31752,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 95256,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 158760,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 58212,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 174636,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 291060,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 19845,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 59535,
   "t": "Service"
  },
  {
   "sku": "FC-10-F35F1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 99225,
   "t": "Service"
  }
 ],
 "FortiGate 3700F": [
  {
   "sku": "FG-3700F",
   "d": "HW FG-3700F",
   "p": 318711,
   "t": "HW"
  },
  {
   "sku": "FG-3700F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 564987.45,
   "t": "HW"
  },
  {
   "sku": "FG-3700F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1057540.35,
   "t": "HW"
  },
  {
   "sku": "FG-3700F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1550093.25,
   "t": "HW"
  },
  {
   "sku": "FG-3700F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 521526.9,
   "t": "HW"
  },
  {
   "sku": "FG-3700F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 927158.7,
   "t": "HW"
  },
  {
   "sku": "FG-3700F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1332790.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F3K7F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 246276.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 738829.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1231382.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 202815.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 608447.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1014079.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 130381.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 391144.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 651908.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 57947.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 173842.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 289737,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 86921.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 260763.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 434605.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 57947.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 173842.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 289737,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 86921.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 260763.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 434605.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 57947.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 173842.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 289737,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 43460.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 130381.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 217302.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 144868.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 434605.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 724342.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 101407.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 304223.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 507039.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 57947.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 173842.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 289737,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 86921.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 260763.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 434605.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 166598.77,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 499796.33,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 832993.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 120894.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 352684.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 584474,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F3K7F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 57947.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 173842.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 289737,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 72434.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 217302.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 362171.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 14486.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 43460.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 72434.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 14486.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 43460.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 72434.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 34768.44,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 104305.32,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 173842.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 63742.14,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 191226.42,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 318710.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 21730.28,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 65190.82,
   "t": "Service"
  },
  {
   "sku": "FC-10-F3K7F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 108651.38,
   "t": "Service"
  }
 ],
 "FortiGate 3701F": [
  {
   "sku": "FG-3701F",
   "d": "HW FG-3701F",
   "p": 325988,
   "t": "HW"
  },
  {
   "sku": "FG-3701F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 577887.2,
   "t": "HW"
  },
  {
   "sku": "FG-3701F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1081685.6,
   "t": "HW"
  },
  {
   "sku": "FG-3701F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1585484,
   "t": "HW"
  },
  {
   "sku": "FG-3701F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 533434.4,
   "t": "HW"
  },
  {
   "sku": "FG-3701F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 948327.2,
   "t": "HW"
  },
  {
   "sku": "FG-3701F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1363220,
   "t": "HW"
  },
  {
   "sku": "FC-10-F37F1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 251899.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 755697.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1259496,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 207446.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 622339.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1037232,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 133358.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 400075.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 666792,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 59270.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 177811.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 296352,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 88905.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 266716.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 444528,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 59270.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 177811.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 296352,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 88905.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 266716.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 444528,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 59270.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 177811.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 296352,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 44452.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 133358.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 222264,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 148176,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 444528,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 740880,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 103723.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 311169.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 518616,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 59270.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 177811.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 296352,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 88905.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 266716.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 444528,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 170402.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 511207.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 852012,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 123540.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 360622.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 597704,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F37F1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 59270.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 177811.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 296352,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 74088,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 222264,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 370440,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 14817.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 44452.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 74088,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 14817.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 44452.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 74088,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 35562.24,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 106686.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 177811.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 65197.44,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 195592.32,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 325987.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 22226.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 66679.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F37F1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 111132,
   "t": "Service"
  }
 ],
 "FortiGate 4200F": [
  {
   "sku": "FG-4200F",
   "d": "HW FG-4200F",
   "p": 337647,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 570600.55,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1036507.65,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1502414.75,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 529491.1,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 913179.3,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1296867.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F42HF-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 232953.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 698860.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1164767.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 191844.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 575532.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 959220.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 123328.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 369985.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 616641.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 82218.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 246656.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 411094.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 82218.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 246656.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 411094.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-159-02-12",
   "d": "1 Year IS SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-159-02-36",
   "d": "3 Year IS SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-159-02-60",
   "d": "5 Year IS SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 41109.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 123328.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 205547.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 137031.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 411094.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 685157.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 95922.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 287766.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 479610.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 82218.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 246656.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 411094.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 157586.23,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 472758.67,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 787931.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 114625.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 333875.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 553126,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F42HF-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 68515.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 205547.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 342578.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 13703.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 41109.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 68515.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 13703.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 41109.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 68515.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 32887.56,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 98662.68,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 60293.86,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 180881.58,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 301469.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 20554.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 61664.18,
   "t": "Service"
  },
  {
   "sku": "FC-10-F42HF-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 102773.63,
   "t": "Service"
  },
  {
   "sku": "FG-4200F-DC",
   "d": "HW FG-4200F-DC",
   "p": 337647,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 570600.55,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1036507.65,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1502414.75,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 529491.1,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 913179.3,
   "t": "HW"
  },
  {
   "sku": "FG-4200F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1296867.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-D42HF-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 232953.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 698860.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1164767.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 191844.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 575532.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 959220.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 123328.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 369985.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 616641.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 82218.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 246656.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 411094.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 82218.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 246656.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 411094.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-159-02-12",
   "d": "1 Year IS SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-159-02-36",
   "d": "3 Year IS SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-159-02-60",
   "d": "5 Year IS SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 41109.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 123328.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 205547.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 137031.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 411094.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 685157.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 95922.05,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 287766.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 479610.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 82218.9,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 246656.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 411094.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 157586.23,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 472758.68,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 787931.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 114625.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 333875.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 553126,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D42HF-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 54812.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 274063,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 68515.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 205547.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 342578.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 13703.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 41109.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 68515.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 13703.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 41109.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 68515.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 32887.56,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 98662.68,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 164437.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 60293.86,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 180881.58,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 301469.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 20554.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 61664.18,
   "t": "Service"
  },
  {
   "sku": "FC-10-D42HF-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 102773.63,
   "t": "Service"
  }
 ],
 "FortiGate 4201F": [
  {
   "sku": "FG-4201F",
   "d": "HW FG-4201F",
   "p": 348902,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 589621.15,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1071059.45,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1552497.75,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 547141.3,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 943619.9,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1340098.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F421F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 240719.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 722157.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1203595.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 198239.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 594717.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 991196.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 127439.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 382318.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 637197.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 84959.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 254879.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 424798.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 84959.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 254879.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 424798.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 42479.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 127439.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 212399.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 141599.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 424798.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 707997.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 99119.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 297358.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 495598.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 84959.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 254879.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 424798.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 162839.42,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 488518.28,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 814197.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 118279.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 344838.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 571398,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F421F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 70799.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 212399.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 353998.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 14159.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 42479.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 70799.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 14159.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 42479.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 70799.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 33983.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 101951.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 62303.78,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 186911.34,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 311518.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 21239.92,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 63719.78,
   "t": "Service"
  },
  {
   "sku": "FC-10-F421F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 106199.63,
   "t": "Service"
  },
  {
   "sku": "FG-4201F-DC",
   "d": "HW FG-4201F-DC",
   "p": 348902,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 589621.15,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1071059.45,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1552497.75,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 547141.3,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 943619.9,
   "t": "HW"
  },
  {
   "sku": "FG-4201F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1340098.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-D421F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 240719.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 722157.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1203595.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 198239.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 594717.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 991196.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 127439.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 382318.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 637197.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 84959.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 254879.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 424798.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 84959.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 254879.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 424798.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 42479.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 127439.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 212399.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 141599.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 424798.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 707997.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 99119.65,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 297358.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 495598.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 84959.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 254879.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 424798.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 162839.42,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 488518.28,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 814197.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 118279.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 344838.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 571398,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D421F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 56639.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 283199,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 70799.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 212399.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 353998.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 14159.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 42479.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 70799.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 14159.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 42479.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 70799.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 33983.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 101951.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 169919.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 62303.78,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 186911.34,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 311518.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 21239.92,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 63719.78,
   "t": "Service"
  },
  {
   "sku": "FC-10-D421F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 106199.63,
   "t": "Service"
  },
  {
   "sku": "FG-4201F-LENC",
   "d": "HW FG-4201F-LENC",
   "p": 366347,
   "t": "HW"
  }
 ],
 "FortiGate 4400F": [
  {
   "sku": "FG-4400F",
   "d": "HW FG-4400F",
   "p": 438587,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 752390,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1379996,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2007602,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 697013,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1213865,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1730717,
   "t": "HW"
  },
  {
   "sku": "FC-10-F44HF-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 313803,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 941409,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1569015,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 258426,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 775278,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1292130,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 166131,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 498393,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 830655,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 110754,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 332262,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 553770,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 110754,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 332262,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 553770,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-159-02-12",
   "d": "1 Year IS SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-159-02-36",
   "d": "3 Year IS SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-159-02-60",
   "d": "5 Year IS SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 55377,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 166131,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 276885,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 184590,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 553770,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 922950,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 129213,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 387639,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 646065,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 110754,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 332262,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 553770,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 212278.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 636835.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1061392.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 152672,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 448016,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 743360,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F44HF-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 92295,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 276885,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 461475,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18459,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 55377,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 92295,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 18459,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 55377,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 92295,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 44301.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 132904.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 81219.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 243658.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 406098,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 27688.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 83065.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F44HF-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 138442.5,
   "t": "Service"
  },
  {
   "sku": "FG-4400F-DC",
   "d": "HW FG-4400F-DC",
   "p": 438587,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 752390,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1379996,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2007602,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 697013,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1213865,
   "t": "HW"
  },
  {
   "sku": "FG-4400F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1730717,
   "t": "HW"
  },
  {
   "sku": "FC-10-D44HF-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 313803,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 941409,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1569015,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 258426,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 775278,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1292130,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 166131,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 498393,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 830655,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 110754,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 332262,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 553770,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 110754,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 332262,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 553770,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-159-02-12",
   "d": "1 Year IS SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-159-02-36",
   "d": "3 Year IS SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-159-02-60",
   "d": "5 Year IS SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 55377,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 166131,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 276885,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 184590,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 553770,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 922950,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 129213,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 387639,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 646065,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 110754,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 332262,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 553770,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 212278.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 636835.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1061392.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 152672,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 448016,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 743360,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D44HF-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 73836,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 369180,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 92295,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 276885,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 461475,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18459,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 55377,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 92295,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 18459,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 55377,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 92295,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 44301.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 132904.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 221508,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 81219.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 243658.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 406098,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 27688.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 83065.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D44HF-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 138442.5,
   "t": "Service"
  },
  {
   "sku": "FG-4400F-LENC",
   "d": "HW FG-4400F-LENC",
   "p": 460516,
   "t": "HW"
  }
 ],
 "FortiGate 4401F": [
  {
   "sku": "FG-4401F",
   "d": "HW FG-4401F",
   "p": 446071,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 765229,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1403545,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2041861,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 708907,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1234579,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1760251,
   "t": "HW"
  },
  {
   "sku": "FC-10-F441F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 319158,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 957474,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1595790,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 262836,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 788508,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1314180,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 168966,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 506898,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 844830,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 112644,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 337932,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 563220,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 112644,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 337932,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 563220,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 56322,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 168966,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 281610,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 187740,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 563220,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 938700,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 131418,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 394254,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 657090,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 112644,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 337932,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 563220,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 215901,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 647703,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1079505,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 155192,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 455576,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 755960,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F441F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 93870,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 281610,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 469350,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18774,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 56322,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 93870,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 18774,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 56322,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 93870,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 45057.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 135172.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 82605.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 247816.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 413028,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 28161,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 84483,
   "t": "Service"
  },
  {
   "sku": "FC-10-F441F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 140805,
   "t": "Service"
  },
  {
   "sku": "FG-4401F-DC",
   "d": "HW FG-4401F-DC",
   "p": 446071,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 765229,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1403545,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2041861,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 708907,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1234579,
   "t": "HW"
  },
  {
   "sku": "FG-4401F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1760251,
   "t": "HW"
  },
  {
   "sku": "FC-10-D441F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 319158,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 957474,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1595790,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 262836,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 788508,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1314180,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 168966,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 506898,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 844830,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 112644,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 337932,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 563220,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 112644,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 337932,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 563220,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 56322,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 168966,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 281610,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 187740,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 563220,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 938700,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 131418,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 394254,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 657090,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 112644,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 337932,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 563220,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 215901,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 647703,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1079505,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 155192,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 455576,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 755960,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D441F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 75096,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 375480,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 93870,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 281610,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 469350,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18774,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 56322,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 93870,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 18774,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 56322,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 93870,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 45057.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 135172.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 225288,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 82605.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 247816.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 413028,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 28161,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 84483,
   "t": "Service"
  },
  {
   "sku": "FC-10-D441F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 140805,
   "t": "Service"
  },
  {
   "sku": "FG-4401F-LENC",
   "d": "HW FG-4401F-LENC",
   "p": 468374,
   "t": "HW"
  }
 ],
 "FortiGate 4800F": [
  {
   "sku": "FG-4800F",
   "d": "HW FG-4800F",
   "p": 474012,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 840294,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1572858,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2305422,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 775656,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1378944,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1982232,
   "t": "HW"
  },
  {
   "sku": "FC-10-F48HF-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 366282,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1098846,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1831410,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 301644,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 904932,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1508220,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 193914,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 581742,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 969570,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 129276,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 387828,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 646380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 129276,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 387828,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 646380,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-159-02-12",
   "d": "1 Year IS SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-159-02-36",
   "d": "3 Year IS SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-159-02-60",
   "d": "5 Year IS SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 64638,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 193914,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 323190,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 215460,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 646380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1077300,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 150822,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 452466,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 754110,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 129276,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 387828,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 646380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 247779,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 743337,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1238895,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 177368,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 522104,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 866840,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F48HF-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 107730,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 323190,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 538650,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21546,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 64638,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 107730,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 21546,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 64638,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 107730,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 51710.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 155131.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 94802.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 284407.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 474012,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 32319,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 96957,
   "t": "Service"
  },
  {
   "sku": "FC-10-F48HF-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 161595,
   "t": "Service"
  },
  {
   "sku": "FG-4800F-DC",
   "d": "HW FG-4800F-DC",
   "p": 474012,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-DC-BDL-809-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 840294,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-DC-BDL-809-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1572858,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-DC-BDL-809-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2305422,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 775656,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1378944,
   "t": "HW"
  },
  {
   "sku": "FG-4800F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 1982232,
   "t": "HW"
  },
  {
   "sku": "FC-10-D480F-809-02-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 366282,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-809-02-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1098846,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-809-02-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1831410,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 301644,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 904932,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1508220,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 193914,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 581742,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 969570,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 129276,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 387828,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 646380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 129276,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 387828,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 646380,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 64638,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 193914,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 323190,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 215460,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 646380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1077300,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 150822,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 452466,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 754110,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 129276,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 387828,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 646380,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 247779,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 743337,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1238895,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 177368,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 522104,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 866840,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D480F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 86184,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 430920,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 107730,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 323190,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 538650,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21546,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 64638,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 107730,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 21546,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 64638,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 107730,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 51710.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 155131.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 258552,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 94802.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 284407.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 474012,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 32319,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 96957,
   "t": "Service"
  },
  {
   "sku": "FC-10-D480F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 161595,
   "t": "Service"
  }
 ],
 "FortiGate 4801F": [
  {
   "sku": "FG-4801F",
   "d": "HW FG-4801F",
   "p": 480942,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 852579,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1595853,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2339127,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 786996,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1399104,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2011212,
   "t": "HW"
  },
  {
   "sku": "FC-10-F481F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 371637,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1114911,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1858185,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 306054,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 918162,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1530270,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 196749,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 590247,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 983745,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 131166,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 393498,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 131166,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 393498,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 655830,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 196749,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 327915,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 218610,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1093050,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 153027,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 459081,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 765135,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 131166,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 393498,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 251401.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 754204.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1257007.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 179888,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 529664,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 879440,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F481F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 327915,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 546525,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21861,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 21861,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 52466.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 157399.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 96188.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 288565.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 480942,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 32791.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 98374.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F481F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 163957.5,
   "t": "Service"
  },
  {
   "sku": "FG-4801F-DC",
   "d": "HW FG-4801F-DC",
   "p": 480942,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-BDL-809-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 852579,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-BDL-809-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1595853,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-BDL-809-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2339127,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 786996,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1399104,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2011212,
   "t": "HW"
  },
  {
   "sku": "FC-10-D481F-809-02-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 371637,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-809-02-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1114911,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-809-02-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1858185,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 306054,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 918162,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1530270,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 196749,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 590247,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 983745,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 131166,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 393498,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 131166,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 393498,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 655830,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 196749,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 327915,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 218610,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1093050,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 153027,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 459081,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 765135,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 131166,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 393498,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 251401.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 754204.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1257007.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 179888,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 529664,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 879440,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-D481F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 327915,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 546525,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21861,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 21861,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 52466.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 157399.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 96188.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 288565.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 480942,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 32791.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 98374.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-D481F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 163957.5,
   "t": "Service"
  },
  {
   "sku": "FG-4801F-DC-NEBS",
   "d": "HW FG-4800F-DC-NEBS",
   "p": 480942,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-NEBS-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 852579,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-NEBS-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1595853,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-NEBS-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2339127,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-NEBS-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 786996,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-NEBS-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1399104,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-DC-NEBS-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2011212,
   "t": "HW"
  },
  {
   "sku": "FC-10-ND481-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 371637,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1114911,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1858185,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 306054,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 918162,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1530270,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 196749,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 590247,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 983745,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 131166,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 393498,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 131166,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 393498,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 655830,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-159-02-12",
   "d": "1 Year IS SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-159-02-36",
   "d": "3 Year IS SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-159-02-60",
   "d": "5 Year IS SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 196749,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 327915,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 218610,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1093050,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 153027,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 459081,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 765135,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 131166,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 393498,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 251401.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 754204.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1257007.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 179888,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 529664,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 879440,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-ND481-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 327915,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 546525,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21861,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 21861,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 52466.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 157399.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 96188.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 288565.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 480942,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 32791.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 98374.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-ND481-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 163957.5,
   "t": "Service"
  },
  {
   "sku": "FG-4801F-NEBS",
   "d": "HW FG-4801F-DC-NEBS",
   "p": 480942,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-NEBS-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 852579,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-NEBS-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1595853,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-NEBS-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2339127,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-NEBS-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 786996,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-NEBS-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 1399104,
   "t": "HW"
  },
  {
   "sku": "FG-4801F-NEBS-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2011212,
   "t": "HW"
  },
  {
   "sku": "FC-10-G481F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 371637,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1114911,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1858185,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 306054,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 918162,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1530270,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 196749,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 590247,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 983745,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 131166,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 393498,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 131166,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 393498,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 655830,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-159-02-36",
   "d": "3 Year IS SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-159-02-60",
   "d": "5 Year IS SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 196749,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 327915,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 218610,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1093050,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 153027,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 459081,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 765135,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 131166,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 393498,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 655830,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 251401.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 754204.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1257007.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 179888,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 529664,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 879440,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-G481F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 87444,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 437220,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 327915,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 546525,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 21861,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 21861,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 65583,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 109305,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 52466.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 157399.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 262332,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 96188.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 288565.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 480942,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 32791.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 98374.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-G481F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 163957.5,
   "t": "Service"
  }
 ],
 "FortiGate 7081F": [
  {
   "sku": "FG-7081F-DC-CH",
   "d": "HW FG-7081F-DC-CH",
   "p": 153300,
   "t": "HW"
  },
  {
   "sku": "FG-7081F",
   "d": "HW FG-7801F",
   "p": 467412,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 781482.75,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1409624.25,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2037765.75,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-BDL-950-12",
   "d": "1 Year HW, 1 YR FC Premium & UTP FG",
   "p": 726058.5,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-BDL-950-36",
   "d": "3 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1243351.5,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-BDL-950-60",
   "d": "5 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1760644.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F78F1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 314070.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 942212.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1570353.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 258646.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 775939.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1293232.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 166272.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 498818.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 831363.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-100-02-12",
   "d": "1 Year AV SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-100-02-36",
   "d": "3 Year AV SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-100-02-60",
   "d": "5 Year AV SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 110848.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 332545.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 554242.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-108-02-12",
   "d": "1 Year NGFW Service",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-108-02-36",
   "d": "3 Year NGFW Service",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-108-02-60",
   "d": "5 Year NGFW Service",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 110848.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 332545.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 554242.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 166272.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 277121.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 184747.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 554242.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 923737.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 129323.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 387969.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 646616.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 212459.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 637378.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1062298.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 152798,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 448394,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 743990,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 277121.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 461868.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18474.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 18474.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 44339.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 133018.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 81288.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 243866.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 406444.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 27712.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 83136.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 138560.63,
   "t": "Service"
  },
  {
   "sku": "FG-7081F-2",
   "d": "HW FG-7801F-2",
   "p": 447089,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 761159.75,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1389301.25,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2017442.75,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-BDL-950-12",
   "d": "1 Year HW, 1 YR FC Premium & UTP FG",
   "p": 705735.5,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-BDL-950-36",
   "d": "3 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1223028.5,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-BDL-950-60",
   "d": "5 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1740321.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F78F2-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 314070.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 942212.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 1570353.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 258646.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 775939.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1293232.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 166272.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 498818.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 831363.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-100-02-12",
   "d": "1 Year AV SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-100-02-36",
   "d": "3 Year AV SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-100-02-60",
   "d": "5 Year AV SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 110848.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 332545.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 554242.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-108-02-12",
   "d": "1 Year NGFW Service",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-108-02-36",
   "d": "3 Year NGFW Service",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-108-02-60",
   "d": "5 Year NGFW Service",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 110848.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 332545.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 554242.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 166272.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 277121.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-159-02-12",
   "d": "1 Year IS SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-159-02-36",
   "d": "3 Year IS SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-159-02-60",
   "d": "5 Year IS SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 184747.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 554242.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 923737.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 129323.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 387969.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 646616.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 212459.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 637378.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1062298.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 152798,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 448394,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 743990,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F78F2-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 277121.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 461868.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18474.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 18474.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 44339.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 133018.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 81288.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 243866.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 406444.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 27712.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 83136.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-F78F2-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 138560.63,
   "t": "Service"
  },
  {
   "sku": "FG-7081F-2-DC",
   "d": "HW FG-7081F-2-DC",
   "p": 447089,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-DC-BDL-809-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 761159.75,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-DC-BDL-809-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1389301.25,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-DC-BDL-809-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2017442.75,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-DC-BDL-950-12",
   "d": "1 Year HW, 1 YR FC Premium & UTP FG",
   "p": 705735.5,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-DC-BDL-950-36",
   "d": "3 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1223028.5,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-2-DC-BDL-950-60",
   "d": "5 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1740321.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F782D-809-02-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 314070.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-809-02-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 942212.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-809-02-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1570353.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 258646.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 775939.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1293232.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 166272.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 498818.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 831363.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-100-02-12",
   "d": "1 Year AV SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-100-02-36",
   "d": "3 Year AV SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-100-02-60",
   "d": "5 Year AV SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 110848.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 332545.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 554242.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-108-02-12",
   "d": "1 Year NGFW Service",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-108-02-36",
   "d": "3 Year NGFW Service",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-108-02-60",
   "d": "5 Year NGFW Service",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 110848.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 332545.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 554242.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-159-02-12",
   "d": "1 Year IS SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-159-02-36",
   "d": "3 Year IS SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-159-02-60",
   "d": "5 Year IS SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 184747.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 554242.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 923737.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 129323.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 387969.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 646616.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 212459.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 637378.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1062298.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 152798,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 448394,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 743990,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F782D-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 277121.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 461868.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18474.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 18474.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 44339.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 133018.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 81288.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 243866.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 406444.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 27712.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 83136.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-F782D-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 138560.63,
   "t": "Service"
  },
  {
   "sku": "FG-7081F-DC",
   "d": "HW FG-7081F-DC",
   "p": 447089,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-DC-BDL-809-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 761159.75,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-DC-BDL-809-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1389301.25,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-DC-BDL-809-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2017442.75,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-DC-BDL-950-12",
   "d": "1 Year HW, 1 YR FC Premium & UTP FG",
   "p": 705735.5,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-DC-BDL-950-36",
   "d": "3 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1223028.5,
   "t": "HW"
  },
  {
   "sku": "FG-7081F-DC-BDL-950-60",
   "d": "5 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1740321.5,
   "t": "HW"
  },
  {
   "sku": "FC-10-F781D-809-02-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 314070.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-809-02-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 942212.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-809-02-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1570353.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 258646.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 775939.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1293232.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 166272.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 498818.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 831363.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-100-02-12",
   "d": "1 Year AV SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-100-02-36",
   "d": "3 Year AV SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-100-02-60",
   "d": "5 Year AV SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 110848.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 332545.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 554242.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-108-02-12",
   "d": "1 Year NGFW Service",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-108-02-36",
   "d": "3 Year NGFW Service",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-108-02-60",
   "d": "5 Year NGFW Service",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 110848.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 332545.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 554242.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-159-02-12",
   "d": "1 Year IS SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-159-02-36",
   "d": "3 Year IS SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-159-02-60",
   "d": "5 Year IS SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 184747.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 554242.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 923737.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 129323.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 387969.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 646616.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 212459.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 637378.88,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1062298.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 152798,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 448394,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 743990,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F781D-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 73899,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 369495,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 277121.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 461868.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 18474.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 18474.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 55424.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 92373.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 44339.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 133018.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 221697,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 81288.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 243866.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 406444.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 27712.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 83136.38,
   "t": "Service"
  },
  {
   "sku": "FC-10-F781D-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 138560.63,
   "t": "Service"
  }
 ],
 "FortiGate 7121F": [
  {
   "sku": "FG-7121F-DC-CH",
   "d": "HW FG-7121F-DC-CH",
   "p": 194025,
   "t": "HW"
  },
  {
   "sku": "FG-7121F",
   "d": "HW FG-7121F",
   "p": 761487,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1349908,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2526750,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3703592,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-BDL-950-12",
   "d": "1 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1246069,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-BDL-950-36",
   "d": "3 Year HW, 1 YR FC Premium & UTP FG",
   "p": 2215233,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-BDL-950-60",
   "d": "5 Year HW, 1 YR FC Premium & UTP FG",
   "p": 3184397,
   "t": "HW"
  },
  {
   "sku": "FC-10-F7CF1-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 588421,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1765263,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2942105,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 484582,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1453746,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2422910,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 311517,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 934551,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1557585,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-100-02-12",
   "d": "1 Year AV SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-100-02-36",
   "d": "3 Year AV SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-100-02-60",
   "d": "5 Year AV SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 207678,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 623034,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1038390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-108-02-12",
   "d": "1 Year NGFW Service",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-108-02-36",
   "d": "3 Year NGFW Service",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-108-02-60",
   "d": "5 Year NGFW Service",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 207678,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 623034,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1038390,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 311517,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 519195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-159-02-12",
   "d": "1 Year IS SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-159-02-36",
   "d": "3 Year IS SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-159-02-60",
   "d": "5 Year IS SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 346130,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1038390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1730650,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 242291,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 726873,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1211455,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 398049.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1194148.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1990247.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 281904,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 835712,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 1389520,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF1-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 519195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 865325,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 34613,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 34613,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 83071.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 249213.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 152297.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 456891.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 761486,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 51919.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 155758.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF1-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 259597.5,
   "t": "Service"
  },
  {
   "sku": "FG-7121F-2",
   "d": "HW FG-7121F-2",
   "p": 761487,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1349908,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2526750,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3703592,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-BDL-950-12",
   "d": "1 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1246069,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-BDL-950-36",
   "d": "3 Year HW, 1 YR FC Premium & UTP FG",
   "p": 2215233,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-BDL-950-60",
   "d": "5 Year HW, 1 YR FC Premium & UTP FG",
   "p": 3184397,
   "t": "HW"
  },
  {
   "sku": "FC-10-F7CF2-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 588421,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1765263,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2942105,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 484582,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1453746,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2422910,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 311517,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 934551,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1557585,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-100-02-12",
   "d": "1 Year AV SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-100-02-36",
   "d": "3 Year AV SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-100-02-60",
   "d": "5 Year AV SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 207678,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 623034,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1038390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-108-02-12",
   "d": "1 Year NGFW Service",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-108-02-36",
   "d": "3 Year NGFW Service",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-108-02-60",
   "d": "5 Year NGFW Service",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 207678,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 623034,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1038390,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 311517,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 519195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-159-02-12",
   "d": "1 Year IS SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-159-02-36",
   "d": "3 Year IS SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-159-02-60",
   "d": "5 Year IS SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 346130,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1038390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1730650,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 242291,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 726873,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1211455,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 398049.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1194148.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1990247.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 281904,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 835712,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 1389520,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F7CF2-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 519195,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 865325,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 34613,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 34613,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 83071.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 249213.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 152297.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 456891.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 761486,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 51919.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 155758.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-F7CF2-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 259597.5,
   "t": "Service"
  },
  {
   "sku": "FG-7121F-2-DC",
   "d": "HW FG-7121F-2-DC",
   "p": 761487,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1349908,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2526750,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3703592,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-DC-BDL-950-12",
   "d": "1 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1246069,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-DC-BDL-950-36",
   "d": "3 Year HW, 1 YR FC Premium & UTP FG",
   "p": 2215233,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-2-DC-BDL-950-60",
   "d": "5 Year HW, 1 YR FC Premium & UTP FG",
   "p": 3184397,
   "t": "HW"
  },
  {
   "sku": "FC-10-7CF2D-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 588421,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1765263,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2942105,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 484582,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1453746,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2422910,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 311517,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 934551,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1557585,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-100-02-12",
   "d": "1 Year AV SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-100-02-36",
   "d": "3 Year AV SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-100-02-60",
   "d": "5 Year AV SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 207678,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 623034,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1038390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-108-02-12",
   "d": "1 Year NGFW Service",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-108-02-36",
   "d": "3 Year NGFW Service",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-108-02-60",
   "d": "5 Year NGFW Service",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 207678,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 623034,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1038390,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-159-02-12",
   "d": "1 Year IS SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-159-02-36",
   "d": "3 Year IS SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-159-02-60",
   "d": "5 Year IS SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 346130,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1038390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1730650,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 242291,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 726873,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1211455,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 398049.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1194148.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1990247.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 281904,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 835712,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 1389520,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF2D-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 519195,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 865325,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 34613,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 34613,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 83071.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 249213.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 152297.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 456891.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 761486,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 51919.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 155758.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF2D-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 259597.5,
   "t": "Service"
  },
  {
   "sku": "FG-7121F-DC",
   "d": "HW FG-7121F-DC",
   "p": 761487,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-DC-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1349908,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-DC-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2526750,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-DC-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3703592,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-DC-BDL-950-12",
   "d": "1 Year HW, 1 YR FC Premium & UTP FG",
   "p": 1246069,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-DC-BDL-950-36",
   "d": "3 Year HW, 1 YR FC Premium & UTP FG",
   "p": 2215233,
   "t": "HW"
  },
  {
   "sku": "FG-7121F-DC-BDL-950-60",
   "d": "5 Year HW, 1 YR FC Premium & UTP FG",
   "p": 3184397,
   "t": "HW"
  },
  {
   "sku": "FC-10-7CF1D-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 588421,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1765263,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2942105,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 484582,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1453746,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2422910,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 311517,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 934551,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1557585,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-100-02-12",
   "d": "1 Year AV SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-100-02-36",
   "d": "3 Year AV SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-100-02-60",
   "d": "5 Year AV SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 207678,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 623034,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1038390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-108-02-12",
   "d": "1 Year NGFW Service",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-108-02-36",
   "d": "3 Year NGFW Service",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-108-02-60",
   "d": "5 Year NGFW Service",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 207678,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 623034,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1038390,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-159-02-12",
   "d": "1 Year IS SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-159-02-36",
   "d": "3 Year IS SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-159-02-60",
   "d": "5 Year IS SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 346130,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-1329-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1038390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-1329-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1730650,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 242291,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-1389-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 726873,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-1389-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1211455,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 398049.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1194148.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1990247.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 281904,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 835712,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 1389520,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-7CF1D-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 5000,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 138452,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 692260,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 519195,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 865325,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 34613,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 34613,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 103839,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 173065,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 83071.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 249213.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 415356,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 152297.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 456891.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 761486,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 51919.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 155758.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-7CF1D-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 259597.5,
   "t": "Service"
  }
 ],
 "FortiGate 70F": [
  {
   "sku": "FC-10-0070F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 892.93,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 735.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 472.73,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 210.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 315.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0070F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 210.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 315.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 210.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 525.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0070F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 367.68,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0070F-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 367.68,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0070F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 210.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 315.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0070F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 604.04,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0070F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2280.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0070F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 55,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 157.58,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 210.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 262.63,
   "t": "Service"
  },
  {
   "sku": "FC-10-0070F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 52.53,
   "t": "Service"
  }
 ],
 "FortiGate 100F": [
  {
   "sku": "FC-10-F100F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 3029.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 2494.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 1603.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 1069.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F100F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 1069.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1782,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F100F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 1247.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F100F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 1069.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F100F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 2049.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F100F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 3788.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F100F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 178.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 712.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 891,
   "t": "Service"
  },
  {
   "sku": "FC-10-F100F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 178.2,
   "t": "Service"
  }
 ],
 "FortiGate 200F": [
  {
   "sku": "FC-10-F200F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 6220.56,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 5122.81,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 3293.24,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 1463.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 2195.49,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F200F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 1463.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 2195.49,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 1463.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 3659.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F200F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 2561.41,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F200F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 1463.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 2195.49,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F200F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 4208.03,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F200F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 5493.24,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F200F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 365.92,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 1463.66,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 1829.58,
   "t": "Service"
  },
  {
   "sku": "FC-10-F200F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 365.92,
   "t": "Service"
  }
 ],
 "FortiGate 600F": [
  {
   "sku": "FC-10-0600F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 20670.98,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 17023.16,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 10943.46,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 4863.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 7295.64,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0600F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 4863.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 7295.64,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 4863.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 12159.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0600F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 8511.58,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0600F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 4863.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 7295.64,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0600F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 13983.31,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0600F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 13143.46,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-0600F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 1215.94,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 4863.76,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 6079.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-0600F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 1215.94,
   "t": "Service"
  }
 ],
 "FortiGate 1000F": [
  {
   "sku": "FC-10-F1K0F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 45125.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 37162.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 23890.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 10617.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 15926.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K0F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 10617.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 15926.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 10617.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 26544.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K0F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 18581.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K0F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 10617.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 15926.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K0F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 30526.17,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K0F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 26235.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K0F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 2654.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 10617.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 13272.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K0F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2654.45,
   "t": "Service"
  }
 ],
 "FortiGate 1001F": [
  {
   "sku": "FC-10-F1K1F-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 48185.65,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 39682.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 25510.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 11337.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 17006.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K1F-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 11337.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 17006.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-159-02-12",
   "d": "1 Year IS SVC",
   "p": 11337.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-1329-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 28344.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K1F-1389-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 19841.15,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K1F-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 11337.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 17006.7,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K1F-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 32596.17,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K1F-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 27675.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-F1K1F-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 2834.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 11337.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 14172.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-F1K1F-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 2834.45,
   "t": "Service"
  }
 ],
 "FortiWiFi 30G": [
  {
   "sku": "FWF-30G-A",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-B",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-D",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-E",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-F",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-I",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-N",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-P",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-S",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-V",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-Y",
   "d": "HW FWF-30G",
   "p": 996,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-A-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-A-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-A-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-B-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-B-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-B-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-D-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-D-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-D-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-E-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-E-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-E-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-I-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-I-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-I-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-N-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-N-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-N-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-P-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-P-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-P-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-S-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-S-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-S-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-V-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-V-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-V-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-Y-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1531.5,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-Y-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2441.85,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-Y-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3271.88,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-A-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-A-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-A-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-B-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-B-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-B-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-D-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-D-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-D-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-E-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-E-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-E-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-I-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-I-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-I-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-N-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-N-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-N-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-P-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-P-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-P-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-S-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-S-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-S-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-V-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-V-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-V-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-Y-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1437,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-Y-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2186.7,
   "t": "HW"
  },
  {
   "sku": "FWF-30G-Y-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 2870.25,
   "t": "HW"
  },
  {
   "sku": "FC-10-FW30G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 535.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1445.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2275.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 441,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1190.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 1874.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 283.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 765.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1204.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 189,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 567,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 945,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 189,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 567,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 945,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 94.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 283.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 472.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 315,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 945,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1575,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 220.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 661.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1102.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 189,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 567,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 945,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 362.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1086.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 1811.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 1878,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 2634,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 3390,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW30G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 94.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 283.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 472.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 126,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 378,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 630,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 157.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 472.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 787.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 31.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 94.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 157.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 141.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW30G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 236.25,
   "t": "Service"
  }
 ],
 "FortiWiFi 31G": [
  {
   "sku": "FWF-31G-A",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-B",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-D",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-E",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-I",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-N",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-P",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-S",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-V",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-Y",
   "d": "HW FWF-31G",
   "p": 1118,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-A-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-A-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-A-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-B-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-B-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-B-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-D-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-D-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-D-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-E-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-E-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-E-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-I-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-I-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-I-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-N-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-N-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-N-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-P-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-P-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-P-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-S-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-S-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-S-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-V-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-V-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-V-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-Y-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 1718.1,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-Y-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2738.27,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-Y-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3668.43,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-A-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-A-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-A-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-B-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-B-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-B-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-D-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-D-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-D-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-E-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-E-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-E-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-I-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-I-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-I-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-N-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-N-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-N-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-P-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-P-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-P-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-S-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-S-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-S-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-V-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-V-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-V-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-Y-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1612.2,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-Y-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 2452.34,
   "t": "HW"
  },
  {
   "sku": "FWF-31G-Y-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3218.35,
   "t": "HW"
  },
  {
   "sku": "FC-10-WF31G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 600.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 1620.27,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 2550.43,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 494.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1334.34,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2100.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 317.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 857.79,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1350.22,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 141.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 423.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 706,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 211.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 635.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1059,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 141.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 423.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 706,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 211.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 635.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1059,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 105.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 317.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 529.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 141.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 423.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 706,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 353,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1059,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1765,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 247.1,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 741.3,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1235.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 141.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 423.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 706,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 211.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 635.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1059,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 405.95,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1217.85,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 2029.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 1923.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 2770.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 3618,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WF31G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 105.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 317.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 529.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 141.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 423.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 706,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 176.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 529.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 882.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 35.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 105.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 176.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 52.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 158.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-WF31G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 264.75,
   "t": "Service"
  }
 ],
 "FortiWiFi 51G": [
  {
   "sku": "FWF-51G-A",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-B",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-D",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-E",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-I",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-N",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-P",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-S",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-V",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-Y",
   "d": "HW FWF-51G",
   "p": 1390,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-A-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-A-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-A-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-P-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-P-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-P-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-B-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-B-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-B-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-D-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-D-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-D-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-E-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-E-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-E-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-I-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-I-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-I-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-N-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-N-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-N-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-S-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-S-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-S-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-V-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-V-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-V-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-Y-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2167.75,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-Y-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3489.93,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-Y-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4695.44,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-A-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-A-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-A-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-P-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-P-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-P-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-B-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-B-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-B-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-D-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-D-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-D-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-E-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-E-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-E-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-I-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-I-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-I-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-N-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-N-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-N-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-S-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-S-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-S-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-V-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-V-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-V-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-Y-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2030.5,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-Y-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3119.35,
   "t": "HW"
  },
  {
   "sku": "FWF-51G-Y-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 4112.13,
   "t": "HW"
  },
  {
   "sku": "FC-10-FW51G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 777.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2099.93,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 3305.44,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 640.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1729.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2722.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 411.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1111.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1749.94,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 183,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 549,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 915,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 274.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 823.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1372.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 183,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 549,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 915,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 274.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 823.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1372.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 137.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 411.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 686.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 183,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 549,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 915,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 457.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1372.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2287.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 320.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 960.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1601.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 320.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 960.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1601.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 183,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 549,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 915,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 274.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 823.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1372.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 526.13,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1578.38,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 2630.63,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2049,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3147,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 4245,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-FW51G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 137.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 411.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 686.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 183,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 549,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 915,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 228.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 686.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1143.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 45.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 137.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 228.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 68.63,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 205.88,
   "t": "Service"
  },
  {
   "sku": "FC-10-FW51G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 343.13,
   "t": "Service"
  }
 ],
 "FortiWiFi 50G-SFP": [
  {
   "sku": "FWF-50G-SFP-A",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-B",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-D",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-E",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-I",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-N",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-P",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-S",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-V",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-Y",
   "d": "HW FWF-50G-SFP",
   "p": 1351,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-A-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-A-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-A-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-B-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-B-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-B-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-D-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-D-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-D-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-E-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-E-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-E-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-I-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-I-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-I-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-N-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-N-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-N-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-P-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-P-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-P-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-S-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-S-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-S-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-V-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-V-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-V-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-Y-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2107.5,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-Y-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 3393.55,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-Y-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4566.13,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-A-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-A-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-A-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-B-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-B-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-B-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-D-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-D-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-D-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-E-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-E-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-E-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-I-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-I-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-I-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-N-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-N-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-N-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-P-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-P-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-P-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-S-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-S-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-S-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-V-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-V-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-V-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-Y-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 1974,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-Y-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 3033.1,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-SFP-Y-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 3998.75,
   "t": "HW"
  },
  {
   "sku": "FC-10-WS50G-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 756.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2042.55,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 3215.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 623,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 1682.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 2647.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 400.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1081.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 1702.13,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 178,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 534,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 890,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 267,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 801,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1335,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 178,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 534,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 890,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 267,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 801,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1335,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 133.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 400.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 667.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-159-02-12",
   "d": "1 Year IS SVC",
   "p": 178,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-159-02-36",
   "d": "3 Year IS SVC",
   "p": 534,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-159-02-60",
   "d": "5 Year IS SVC",
   "p": 890,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 445,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1335,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2225,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 311.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 934.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 1557.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 311.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 934.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 1557.5,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 178,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 534,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 890,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 267,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 801,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1335,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 511.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 1535.25,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 2558.75,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2034,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3102,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 4170,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-WS50G-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 133.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 400.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 667.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 178,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 534,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 890,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 222.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 667.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1112.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 44.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 133.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 222.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 66.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 200.25,
   "t": "Service"
  },
  {
   "sku": "FC-10-WS50G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 333.75,
   "t": "Service"
  }
 ],
 "FortiWiFi 50G-DSL": [
  {
   "sku": "FWF-50G-DSL-A",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-B",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-D",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-E",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-I",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-N",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-P",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-S",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-V",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-Y",
   "d": "HW FWF-50G-DSL",
   "p": 1833,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-A-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-A-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-A-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-B-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-B-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-B-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-D-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-D-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-D-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-E-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-E-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-E-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-I-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-I-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-I-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-N-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-N-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-N-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-P-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-P-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-P-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-S-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-S-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-S-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-V-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-V-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-V-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-Y-BDL-809-12",
   "d": "1 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 2859.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-Y-BDL-809-36",
   "d": "3 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 4605.36,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-Y-BDL-809-60",
   "d": "5 Year HW, FC Premium & ENT BDL SVC 7.4",
   "p": 6196.9,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-A-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-A-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-A-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-B-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-B-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-B-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-D-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-D-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-D-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-E-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-E-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-E-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-I-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-I-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-I-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-N-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-N-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-N-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-P-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-P-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-P-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-S-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-S-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-S-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-V-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-V-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-V-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-Y-BDL-950-12",
   "d": "1 Year HW, FC Premium & UTP BDL SVC",
   "p": 2678.6,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-Y-BDL-950-36",
   "d": "3 Year HW, FC Premium & UTP BDL SVC",
   "p": 4116.12,
   "t": "HW"
  },
  {
   "sku": "FWF-50G-DSL-Y-BDL-950-60",
   "d": "5 Year HW, FC Premium & UTP BDL SVC",
   "p": 5426.8,
   "t": "HW"
  },
  {
   "sku": "FC-10-W50GD-809-02-12",
   "d": "1 Year Enterprise Protection SVC 7.4",
   "p": 1026.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-809-02-36",
   "d": "3 Year Enterprise Protection SVC 7.4",
   "p": 2772.36,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-809-02-60",
   "d": "5 Year Enterprise Protection SVC 7.4",
   "p": 4363.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-950-02-12",
   "d": "1 Year FC Premium & UTP BDL SVC",
   "p": 845.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-950-02-36",
   "d": "3 Year FC Premium & UTP BDL SVC",
   "p": 2283.12,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-950-02-60",
   "d": "5 Year FC Premium & UTP BDL SVC",
   "p": 3593.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-928-02-12",
   "d": "1 Year FC Premium & ATP BDL SVC",
   "p": 543.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-928-02-36",
   "d": "3 Year FC Premium & ATP BDL SVC",
   "p": 1467.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-928-02-60",
   "d": "5 Year FC Premium & ATP BDL SVC",
   "p": 2310.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-100-02-12",
   "d": "1 Year AMP SVC",
   "p": 241.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-100-02-36",
   "d": "3 Year AMP SVC",
   "p": 724.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-100-02-60",
   "d": "5 Year AMP SVC",
   "p": 1208,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-577-02-12",
   "d": "1 Year FG AI based Sandbox SVC",
   "p": 362.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-577-02-36",
   "d": "3 Year FG AI based Sandbox SVC",
   "p": 1087.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-577-02-60",
   "d": "5 Year FG AI based Sandbox SVC",
   "p": 1812,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-108-02-12",
   "d": "1 Year IPS SVC",
   "p": 241.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-108-02-36",
   "d": "3 Year IPS SVC",
   "p": 724.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-108-02-60",
   "d": "5 Year IPS SVC",
   "p": 1208,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-112-02-12",
   "d": "1 Year WF & VF SVC",
   "p": 362.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-112-02-36",
   "d": "3 Year WF & VF SVC",
   "p": 1087.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-112-02-60",
   "d": "5 Year WF & VF SVC",
   "p": 1812,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 181.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 543.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 906,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-159-02-12",
   "d": "1 Year IS SVC",
   "p": 241.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-159-02-36",
   "d": "3 Year IS SVC",
   "p": 724.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-159-02-60",
   "d": "5 Year IS SVC",
   "p": 1208,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-1337-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 604,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-1337-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1812,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-1337-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 3020,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-1387-02-12",
   "d": "1 Year SD-WAN BDL SVC",
   "p": 422.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-1387-02-36",
   "d": "3 Year SD-WAN BDL SVC",
   "p": 1268.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-1387-02-60",
   "d": "5 Year SD-WAN BDL SVC",
   "p": 2114,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-595-02-12",
   "d": "1 Year FortiSASE Cloud Management SVC",
   "p": 422.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-595-02-36",
   "d": "3 Year FortiSASE Cloud Management SVC",
   "p": 1268.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-595-02-60",
   "d": "5 Year FortiSASE Cloud Management SVC",
   "p": 2114,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-589-02-12",
   "d": "1 Year Data Loss Prevention SVC",
   "p": 241.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-589-02-36",
   "d": "3 Year Data Loss Prevention SVC",
   "p": 724.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-589-02-60",
   "d": "5 Year Data Loss Prevention SVC",
   "p": 1208,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-585-02-12",
   "d": "1 Year Sub to CLD based Central Logging",
   "p": 362.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-585-02-36",
   "d": "3 Year Sub to CLD based Central Logging",
   "p": 1087.2,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-585-02-60",
   "d": "5 Year Sub to CLD based Central Logging",
   "p": 1812,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-464-02-12",
   "d": "1 Year FAZ SOCaaS SVC",
   "p": 694.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-464-02-36",
   "d": "3 Year FAZ SOCaaS SVC",
   "p": 2083.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-464-02-60",
   "d": "5 Year FAZ SOCaaS SVC",
   "p": 3473,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-660-02-12",
   "d": "1 Year Managed 24x7 Service",
   "p": 2224.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-660-02-36",
   "d": "3 Year Managed 24x7 Service",
   "p": 3674.4,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-660-02-60",
   "d": "5 Year Managed 24x7 Service",
   "p": 5124,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-W50GD-189-02-12",
   "d": "1 Year FCT SVC",
   "p": 60.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-314-02-12",
   "d": "1 Year FC Ess CTC",
   "p": 181.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-314-02-36",
   "d": "3 Year FC Ess CTC",
   "p": 543.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-314-02-60",
   "d": "5 Year FC Ess CTC",
   "p": 906,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 241.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 724.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 1208,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-284-02-12",
   "d": "1 Year FC Elite SVC",
   "p": 302,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-284-02-36",
   "d": "3 Year FC Elite SVC",
   "p": 906,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-284-02-60",
   "d": "5 Year FC Elite SVC",
   "p": 1510,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-204-02-12",
   "d": "1 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 60.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-204-02-36",
   "d": "3 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 181.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-204-02-60",
   "d": "5 Year Upgrade FortiCare Premium to Elite (Require FortiCare Premium)",
   "p": 302,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 90.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 271.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-W50GD-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 453,
   "t": "Service"
  }
 ],
 "FortiExtender 101G": [
  {
   "sku": "FEX-101G",
   "d": "HW FEX-101G",
   "p": 809,
   "t": "HW"
  },
  {
   "sku": "FC-10-X101G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 103.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 309.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 516,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 68.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 206.4,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 344,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 51.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 154.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-X101G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 258,
   "t": "Service"
  }
 ],
 "FortiExtender 211G": [
  {
   "sku": "FEX-211G",
   "d": "HW FEX-211G",
   "p": 1014,
   "t": "HW"
  },
  {
   "sku": "FC-10-X211G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 129.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 387.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 645.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 86.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 258.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 430.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 64.58,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 193.72,
   "t": "Service"
  },
  {
   "sku": "FC-10-X211G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 322.88,
   "t": "Service"
  }
 ],
 "FortiExtender 201F": [
  {
   "sku": "FC-10-FA21F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 62.5,
   "t": "Service"
  },
  {
   "sku": "FEX-201F-EA",
   "d": "HW FEX-201F-EA",
   "p": 801,
   "t": "HW"
  },
  {
   "sku": "FC-10-FE21F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 114.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 342.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 571.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 76.2,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 228.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 381,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 57.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 171.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-FE21F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 285.75,
   "t": "Service"
  }
 ],
 "FortiExtender 202F": [
  {
   "sku": "FC-10-FE22F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 89.5,
   "t": "Service"
  },
  {
   "sku": "FEX-202F-AM",
   "d": "HW FEX-202F-AM",
   "p": 987,
   "t": "HW"
  },
  {
   "sku": "FC-10-FA22F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 141,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 423,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 705,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 94,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 282,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 470,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 70.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 211.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FA22F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 352.5,
   "t": "Service"
  }
 ],
 "FortiExtender 511G": [
  {
   "sku": "FEX-511G",
   "d": "HW FEX-511G",
   "p": 1560,
   "t": "HW"
  },
  {
   "sku": "FC-10-FX51G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 189.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 569.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 949.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 126.6,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 379.8,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 633,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 94.95,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 284.85,
   "t": "Service"
  },
  {
   "sku": "FC-10-FX51G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 474.75,
   "t": "Service"
  },
  {
   "sku": "FEX-511G-WIFI-A",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-B",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-E",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-I",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-J",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-N",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-P",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-S",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-T",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-V",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FEX-511G-WIFI-Y",
   "d": "HW FEX-511G-WiFi",
   "p": 1625,
   "t": "HW"
  },
  {
   "sku": "FC-10-XW51G-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 207.15,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 621.45,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 1035.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 138.1,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 414.3,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 690.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 103.58,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 310.73,
   "t": "Service"
  },
  {
   "sku": "FC-10-XW51G-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 517.88,
   "t": "Service"
  }
 ],
 "FortiExtender 200F": [
  {
   "sku": "FEX-200F",
   "d": "HW FEX-200F",
   "p": 304,
   "t": "HW"
  },
  {
   "sku": "FC-10-X200F-595-02-12",
   "d": "1 Year Cloud Management Subscription",
   "p": 115.6,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-X200F-595-02-36",
   "d": "3 Year Cloud Management Subscription",
   "p": 346.8,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-X200F-595-02-60",
   "d": "5 Year Cloud Management Subscription",
   "p": 578,
   "t": "SaaS"
  },
  {
   "sku": "FC-10-X200F-1428-02-12",
   "d": "1 Year Agentic AI Operations Service",
   "p": 43.35,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-1428-02-36",
   "d": "3 Year Agentic AI Operations Service",
   "p": 130.05,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-1428-02-60",
   "d": "5 Year Agentic AI Operations Service",
   "p": 216.75,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-247-02-12",
   "d": "1 Year FC Premium SVC",
   "p": 28.9,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-247-02-36",
   "d": "3 Year FC Premium SVC",
   "p": 86.7,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-247-02-60",
   "d": "5 Year FC Premium SVC",
   "p": 144.5,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-210-02-12",
   "d": "1 Year NDD Delivery PRMA SVC",
   "p": 250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-210-02-36",
   "d": "3 Year NDD Delivery PRMA SVC",
   "p": 750,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-210-02-60",
   "d": "5 Year NDD Delivery PRMA SVC",
   "p": 1250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-211-02-12",
   "d": "1 Year 4HRS Delivery PRMA SVC",
   "p": 350,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-211-02-36",
   "d": "3 Year 4HRS Delivery PRMA SVC",
   "p": 1050,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-211-02-60",
   "d": "5 Year 4HRS Delivery PRMA SVC",
   "p": 1750,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-212-02-12",
   "d": "1 Year 4HRS Onsite PRMA SVC",
   "p": 450,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-212-02-36",
   "d": "3 Year 4HRS Onsite PRMA SVC",
   "p": 1350,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-212-02-60",
   "d": "5 Year 4HRS Onsite PRMA SVC",
   "p": 2250,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-301-02-12",
   "d": "1 Year SRMA SVC",
   "p": 50,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-301-02-36",
   "d": "3 Year SRMA SVC",
   "p": 65.03,
   "t": "Service"
  },
  {
   "sku": "FC-10-X200F-301-02-60",
   "d": "5 Year SRMA SVC",
   "p": 108.38,
   "t": "Service"
  }
 ]
};
