// 🧾 Datos del menú
let menuData = [];

// 🔄 Cargar JSON
fetch('menu.json')
  .then(res => res.json())
  .then(data => {
    menuData = data.menu;
    renderMenu();
    cargarOpcionesPadre();
  })
  .catch(error => console.error("Error:", error));


// 🎨 Renderizar menú
function renderMenu() {
  const contenedor = document.getElementById('menu');
  contenedor.innerHTML = "";

  menuData.forEach(opcion => {

    const item = document.createElement('div');

    const link = document.createElement('a');
    link.textContent = opcion.nombre;
    link.href = "#";

    link.style.display = "block";
    link.style.padding = "10px";
    link.style.background = "#444";
    link.style.color = "white";
    link.style.textDecoration = "none";
    link.style.marginBottom = "2px";

    item.appendChild(link);

    // 🔽 SUBMENÚ
    let subMenuDiv = null;

    if (opcion.subMenu) {
      subMenuDiv = document.createElement('div');
      subMenuDiv.style.display = "none";
      subMenuDiv.style.marginLeft = "20px";

      opcion.subMenu.forEach(sub => {
        const subLink = document.createElement('a');

        subLink.textContent = "➤ " + sub.nombre;
        subLink.href = "#";

        subLink.style.display = "block";
        subLink.style.padding = "8px";
        subLink.style.background = "#666";
        subLink.style.color = "white";
        subLink.style.textDecoration = "none";

        subLink.addEventListener('click', (e) => {
          e.preventDefault();
          alert("Submenú: " + sub.nombre);
        });

        subMenuDiv.appendChild(subLink);
      });

      item.appendChild(subMenuDiv);
    }

    // 🖱️ Evento principal
    link.addEventListener('click', (e) => {
      e.preventDefault();

      if (subMenuDiv) {
        subMenuDiv.style.display =
          subMenuDiv.style.display === "none" ? "block" : "none";
      } else {
        alert("Clic en " + opcion.nombre);
      }
    });

    contenedor.appendChild(item);
  });
}


// 📋 Cargar opciones en el select (padre)
function cargarOpcionesPadre() {
  const select = document.getElementById('padre');
  select.innerHTML = '<option value="principal">Menú Principal</option>';

  menuData.forEach(op => {
    const option = document.createElement('option');
    option.value = op.id;
    option.textContent = "Dentro de: " + op.nombre;

    select.appendChild(option);
  });
}


// ➕ Agregar opción
function agregarOpcion() {
  const nombre = document.getElementById('nombre').value.trim();
  const enlace = document.getElementById('enlace').value.trim();
  const padre = document.getElementById('padre').value;

  // 🔒 Validaciones
  if (nombre === "" || enlace === "") {
    alert("Todos los campos son obligatorios");
    return;
  }

  // ID único
  const nuevoId = menuData.length > 0
    ? Math.max(...menuData.map(op => op.id)) + 1
    : 1;

  const nuevaOpcion = {
    id: nuevoId,
    nombre: nombre,
    enlace: enlace
  };

  // 🔥 Agregar según el padre
  if (padre === "principal") {
    menuData.push(nuevaOpcion);
  } else {
    const menuPadre = menuData.find(op => op.id == padre);

    if (!menuPadre.subMenu) {
      menuPadre.subMenu = [];
    }

    menuPadre.subMenu.push(nuevaOpcion);
  }

  // Limpiar inputs
  document.getElementById('nombre').value = "";
  document.getElementById('enlace').value = "";

  // Actualizar todo
  renderMenu();
  cargarOpcionesPadre();
}