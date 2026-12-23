const express = require('express');
const { getVendorsList, toIndexPR, toFuentes } = require('../services/catalogProjection');

const { indice, detalle } = require('../services/equipos');
const { servir } = require('../services/cacheRespuestas');

const router = express.Router();

router.get('/vendors', servir('vendors', getVendorsList));

router.get('/catalog', servir('catalog', toIndexPR));

// El buscador de equipos del portal (services/equipos.js): la lista para buscar y la ficha de uno.
router.get('/equipos', servir('equipos', indice));

router.get('/equipos/:vendor/:id', async (req, res, next) => {
  try {
    const e = await detalle(req.params.vendor, req.params.id);
    if (!e) return res.status(404).json({ error: 'Ese equipo no está en el catálogo' });
    res.json(e);
  } catch (err) {
    next(err);
  }
});

// `/fuentes` NO pasa por la caché: lee las fuentes subidas al volumen (cacheRespuestas.js).

// `?vendor=<code>` da solo ese fabricante, con la misma forma que sin él. Un código que no es un
// texto corto de letras se rechaza (400) y uno que no existe da 404: nunca un `{}` que la pantalla
// leería como «sin procedencia registrada».
router.get('/fuentes', async (req, res, next) => {
  try {
    const { vendor } = req.query;
    if (vendor === undefined) return res.json(await toFuentes());
    if (typeof vendor !== 'string' || !/^[a-z][a-z0-9-]{0,31}$/.test(vendor)) {
      return res.status(400).json({ error: 'fabricante no válido' });
    }
    const uno = await toFuentes(vendor);
    if (!uno[vendor]) return res.status(404).json({ error: 'fabricante desconocido' });
    res.json(uno);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
