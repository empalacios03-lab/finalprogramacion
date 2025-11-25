let base = JSON.parse(localStorage.getItem("datos")) || { registros: [] };

async function traerCarreras() {
    try {
        const resp = await fetch(" https://demo7727778.mockable.io/carreras");
        const info = await resp.json();
        pintarOpciones(info);
    } catch (err) {
        console.log("Error al cargar carreras:", err);
    }
}

traerCarreras();

function pintarOpciones(info) {
    const lista = document.getElementById("selCarrera");
    info.carreras.forEach(c => {
        let opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = c.nombre;
        lista.appendChild(opt);
    });
}

function guardarRegistro() {

    base = JSON.parse(localStorage.getItem("datos")) || { registros: [] };

    let nom = document.getElementById("txtNombre").value;
    let ape = document.getElementById("txtApellido").value;
    let eda = document.getElementById("txtEdad").value;
    let sel = document.getElementById("selCarrera");
    let est = document.getElementById("txtEstrato").value;

    if (nom === "" || ape === "" || eda === "" || est === "") {
        alert("Por favor completa todos los campos.");
        return;
    }

    base.registros.push({
        nombre: nom,
        apellido: ape,
        edad: eda,
        carrera: sel.options[sel.selectedIndex].text,
        estrato: est
    });

    localStorage.setItem("datos", JSON.stringify(base));

    alert("Guardado con éxito.");
}

document.getElementById("btnGuardar").addEventListener("click", guardarRegistro);

function mostrarRegistros() {
    const tabla = document.getElementById("cuerpoTabla");
    let datos = JSON.parse(localStorage.getItem("datos"));

    document.getElementById("panelRegistro").style.display = "none";
    document.getElementById("panelListado").style.display = "block";

    tabla.innerHTML = "";

    if (!datos || datos.registros.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="6">LISTA VACIA</td>
            </tr>
        `;
        return;
    }

    datos.registros.forEach((st, i) => {
        tabla.innerHTML += `
            <tr>
                <td>${i}</td>
                <td>${st.nombre}</td>
                <td>${st.apellido}</td>
                <td>${st.edad}</td>
                <td>${st.carrera}</td>
                <td>${st.estrato}</td>
            </tr>
        `;
    });
}

document.getElementById("btnVerLista").addEventListener("click", mostrarRegistros);

function borrarEstudiante() {
    let db = JSON.parse(localStorage.getItem("datos"));
    let id = document.getElementById("txtEliminar").value;

    if (!db || id < 0 || id >= db.registros.length) {
        alert("El ID no es válido.");
        return;
    }

    db.registros.splice(id, 1);
    localStorage.setItem("datos", JSON.stringify(db));

    mostrarRegistros();
    alert("El estudiante ha sido eliminado.");
}

document.getElementById("btnEliminar").addEventListener("click", borrarEstudiante);

document.getElementById("btnRegresar").addEventListener("click", () => {
    document.getElementById("panelRegistro").style.display = "block";
    document.getElementById("panelListado").style.display = "none";
});