const bloqueFormulario = () => {
  console.log("Bloque Formulario");
  let datosFormulario = new FormData(envio);

  return datosFormulario;
};


export const datosPintar = () => {
  console.log("Bloque datos pintar");
  let divInfo = document.createElement("div");
  divInfo.className = "info-datos";
  console.log("Creacion de div", divInfo);

  let datosFormulario = bloqueFormulario();
  for (let [name, value] of datosFormulario) {
    if (name === "Avatar") continue;
    let spanDatos = document.createElement("span");
    console.log("value ??? ",value)
    spanDatos.innerHTML = `${name} ${value}`;

    console.log("spanDatos", spanDatos);

    divInfo.append(spanDatos);
    console.log("Div bucle: ", divInfo);
  }
  document.body.append(divInfo);
};