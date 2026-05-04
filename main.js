const tareas = [
  { descripcion: "Limpiar la habitación", tipo: "simple" },
  { descripcion: "Entregar proyecto", tipo: "importante" },
  { descripcion: "Resolver fallo crítico del sistema", tipo: "critica" }
];

function ejecutarTarea(tarea, callback) {
  if (
    !tarea ||
    typeof tarea.descripcion !== "string" ||
    !["simple", "importante", "critica"].includes(tarea.tipo)
  ) {
    console.error("Tarea inválida:", tarea);
    return;
  }

  let tiempo;

  switch (tarea.tipo) {
    case "simple":
      tiempo = 1000;
      break;
    case "importante":
      tiempo = 2000;
      break;
    case "critica":
      tiempo = 3000;
      break;
  }

  setTimeout(() => {
    console.log(`Tarea completada: ${tarea.descripcion}`);
    callback();
  }, tiempo);
}

function registroFinal() {
  console.log("Todas las tareas han sido registradas exitosamente.");
}

let tareasCompletadas = 0;

tareas.forEach((tarea) => {
  ejecutarTarea(tarea, () => {
    tareasCompletadas++;
    if (tareasCompletadas === tareas.length) {
      registroFinal();
    }
  });
});