const evaluaciones = require("../models/evaluacionesModel");

const fechaValida = (fecha) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha || "")) return false;
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const comprobacion = new Date(Date.UTC(anio, mes - 1, dia));
  return (
    comprobacion.getUTCFullYear() === anio &&
    comprobacion.getUTCMonth() === mes - 1 &&
    comprobacion.getUTCDate() === dia
  );
};

const texto = (valor, maximo, defecto = "") =>
  String(valor ?? defecto).trim().slice(0, maximo);

function validarDatos(body) {
  const datos = {
    nombre: texto(body.nombre, 100),
    fecha: texto(body.fecha, 10),
    asignatura: texto(body.asignatura, 80, "Otra") || "Otra",
    curso: texto(body.curso, 50, "General") || "General",
    tipo: texto(body.tipo, 30, "Evaluación") || "Evaluación",
    descripcion: texto(body.descripcion, 300)
  };

  const errores = [];
  if (!datos.nombre) errores.push("El nombre es obligatorio.");
  if (!fechaValida(datos.fecha)) errores.push("La fecha no es válida.");

  return { datos, errores };
}

function idValido(id) {
  return /^\d+$/.test(id) && Number(id) > 0;
}

exports.listar = async (req, res, next) => {
  try {
    const { desde, hasta, curso } = req.query;

    if ((desde && !fechaValida(desde)) || (hasta && !fechaValida(hasta))) {
      return res.status(400).json({ error: "El rango de fechas no es válido." });
    }

    const resultado = await evaluaciones.obtener({
      desde,
      hasta,
      curso: texto(curso, 50)
    });
    return res.json(resultado.rows);
  } catch (error) {
    return next(error);
  }
};

exports.obtenerUna = async (req, res, next) => {
  try {
    if (!idValido(req.params.id)) {
      return res.status(400).json({ error: "Identificador no válido." });
    }

    const resultado = await evaluaciones.obtenerPorId(req.params.id);
    if (!resultado.rowCount) {
      return res.status(404).json({ error: "Evaluación no encontrada." });
    }
    return res.json(resultado.rows[0]);
  } catch (error) {
    return next(error);
  }
};

exports.crear = async (req, res, next) => {
  try {
    const { datos, errores } = validarDatos(req.body);
    if (errores.length) {
      return res.status(400).json({ error: errores.join(" ") });
    }

    const resultado = await evaluaciones.crear(datos);
    return res.status(201).json(resultado.rows[0]);
  } catch (error) {
    return next(error);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    if (!idValido(req.params.id)) {
      return res.status(400).json({ error: "Identificador no válido." });
    }

    const { datos, errores } = validarDatos(req.body);
    if (errores.length) {
      return res.status(400).json({ error: errores.join(" ") });
    }

    const resultado = await evaluaciones.actualizar(req.params.id, datos);
    if (!resultado.rowCount) {
      return res.status(404).json({ error: "Evaluación no encontrada." });
    }
    return res.json(resultado.rows[0]);
  } catch (error) {
    return next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    if (!idValido(req.params.id)) {
      return res.status(400).json({ error: "Identificador no válido." });
    }

    const resultado = await evaluaciones.eliminar(req.params.id);
    if (!resultado.rowCount) {
      return res.status(404).json({ error: "Evaluación no encontrada." });
    }
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
