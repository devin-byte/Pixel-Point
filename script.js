document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const basePath = window.location.pathname.includes("/page/") ? "../component/" : "component/";

  fetch(basePath + "navbar.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("navbar-container").innerHTML = data;

      const hamburger = document.querySelector(".hamburger");
      const navLinks = document.querySelector(".nav-links");

      if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
          navLinks.classList.toggle("active");
        });
      }
    });

  fetch(basePath + "footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer-container").innerHTML = data;
    });
});

// Arreglo de los productos
const productos = [
  { categoria: "juegos", nombre: "MGS3", precio: "L1,590", imagen: "/images/MGS3.webp" },
  { categoria: "juegos", nombre: "Call of Duty BO6", precio: "L1,490", imagen: "/images/BO6.webp" },
  { categoria: "juegos", nombre: "Donkey Kong Bananza", precio: "L1,990", imagen: "/images/Bananza.webp" },
  { categoria: "juegos", nombre: "DOOM the Dark Ages", precio: "L1,490", imagen: "/images/DOOM the Dark Ages.webp" },
  { categoria: "consolas", nombre: "XBOX Series S", precio: "L11,200", imagen: "/images/XBOX-Series-S.webp" },
  { categoria: "consolas", nombre: "XBOX Series X", precio: "L16,900", imagen: "/images/XBOX-Series-X.webp" },
  { categoria: "consolas", nombre: "PS5", precio: "L14,000", imagen: "/images/PS5.webp" },
  { categoria: "consolas", nombre: "PS5-PRO", precio: "L14,000", imagen: "/images/PS5-PRO.webp" },
  { categoria: "consolas", nombre: "PS5 PORTAL", precio: "L14,000", imagen: "/images/PS5-PORTAL.webp" },
  { categoria: "consolas", nombre: "NS2", precio: "L16,900", imagen: "/images/NS2.webp" },
  { categoria: "consolas", nombre: "NS2 Zelda-TOTK edition2", precio: "L16,900", imagen: "/images/NS2-Zelda-TOTK edition.webp" },
  { categoria: "consolas", nombre: "NS2 Mario Kart Bundle", precio: "L14,900", imagen: "/images/NS2-Mario-Kart-Bundle.webp" },
  { categoria: "codigos", nombre: "Nintendo Tarjeta 35 dolares", precio: "L990", imagen: "/images/Nintendo-Tarjeta-35-dolares.webp" },
  { categoria: "codigos", nombre: "Tarjeta play 100 dolares", precio: "L2,800", imagen: "/images/Tarjeta-play-100-dolares.webp" },
  { categoria: "codigos", nombre: "Tarjeta STEAM 50 dolares", precio: "L1,350", imagen: "/images/Tarjeta-STEAM-50-dolares.webp" },
  { categoria: "accesorios", nombre: "Audifonos Play5", precio: "L4,600", imagen: "/images/Audifonos Play5.webp" },
  { categoria: "accesorios", nombre: "Auricular Bluetooth negro", precio: "L2,000", imagen: "/images/Auricular-Bluetooth negro.webp" },
  { categoria: "accesorios", nombre: "Airpods Max Negro", precio: "L11,500", imagen: "/images/Airpods-Max-Negro.webp" },
  { categoria: "accesorios", nombre: "AirPods 4", precio: "L4,900", imagen: "/images/AirPods-4.webp" },
  { categoria: "accesorios", nombre: "AirPods Pro gen 2", precio: "L5,300", imagen: "/images/AirPods-Pro-gen-2.webp" },
  { categoria: "accesorios", nombre: "NS2 Memoria SD", precio: "L1,590", imagen: "/images/NS2-Memoria-SD.webp" },
  { categoria: "accesorios", nombre: "Lampara Neon Zelda-Sword", precio: "L600", imagen: "/images/Lampara-Neon-Zelda-Sword.webp" },
  { categoria: "figuras", nombre: "Funko-Pop Harry POTTER", precio: "L400", imagen: "/images/Funko-Pop-Harry-POTTER.webp" },
  { categoria: "figuras", nombre: "Funko-Pop Satoru Gojo", precio: "L450", imagen: "/images/Funko-Pop Satoru-Gojo.webp" },
  { categoria: "figuras", nombre: "Funko-Pop Naruto", precio: "L400", imagen: "/images/Funko-Pop-Naruto.webp" },
  { categoria: "componentes", nombre: "Mouse Gaming", precio: "L1,500", imagen: "/images/Mouse-gaming.webp" },
  { categoria: "componentes", nombre: "Adaptador Cronus-Zen", precio: "L1,500", imagen: "/images/Adaptador-Cronus-Zen.webp" },
  { categoria: "componentes", nombre: "control XBOX", precio: "L1,500", imagen: "/images/control XBOX.webp" },
  { categoria: "tecnologia", nombre: "Laptop III SI", precio: "L19,400", imagen: "/images/Laptop-III -SI.webp" },
  { categoria: "tecnologia", nombre: "Parlante Bluetooth negro", precio: "L5,900", imagen: "/images/Parlante-Bluetooth negro.webp" },
  { categoria: "tecnologia", nombre: "Tablet fire HD 8", precio: "L1,790", imagen: "/images/Parlante-Bluetooth negro.webp" },
  { categoria: "tecnologia", nombre: "Laptop msi", precio: "L17,900", imagen: "/images/Laptop-msi.webp" },
  { categoria: "tecnologia", nombre: "Oculus Quest-3-S", precio: "L8,600", imagen: "/images/Oculus-Quest-3-S-.webp" },
  { categoria: "pantallas", nombre: "Monitor msi", precio: "L7,800", imagen: "/images/Monitor msi.webp" },
  { categoria: "pantallas", nombre: "monitor nitro KG1", precio: "L5,900", imagen: "/images/monitor-nitro-KG1.webp" }
];

const container = document.getElementById("productos-container");
const selectFiltro = document.getElementById("filtro-select");
const btnFiltrar = document.getElementById("filtrar-btn");
let carrito = [];

// mostrar rpoducto
function mostrarProductos(lista) {
  container.innerHTML = ""; 
  lista.forEach((prod, index) => {
    const div = document.createElement("div");
    div.classList.add("producto");

    div.innerHTML = `
      <img src="${prod.imagen || 'images/placeholder.png'}" 
           alt="${prod.nombre}" 
           data-index="${index}" 
           onerror="this.src='images/placeholder.png'">
      <h3>${prod.nombre}</h3>
      <p>${prod.precio}</p>`;

    container.appendChild(div);

    const img = div.querySelector("img");
    img.addEventListener("click", () => {
      abrirModalProducto(prod);
    });
  });
}

//filtro
mostrarProductos(productos);


btnFiltrar.addEventListener("click", () => {
  const categoria = selectFiltro.value.toLowerCase();
  const filtrados = categoria === "todos"
    ? productos
    : productos.filter(p => p.categoria.toLowerCase() === categoria);
  mostrarProductos(filtrados);
});

function cargarProductos() {
  const container = document.getElementById("productos-container");
  container.innerHTML = "";

  productos.forEach((prod, index) => {
    const div = document.createElement("div");
    div.classList.add("producto");

    div.innerHTML = `
      <img src="${prod.imagen || 'images/placeholder.png'}" alt="${prod.nombre}" data-index="${index}" onerror="this.src='images/placeholder.png'">
      <h3>${prod.nombre}</h3>
      <p>${prod.precio}</p>`;

    container.appendChild(div);
  });


  document.querySelectorAll(".producto img").forEach(img => {
    img.addEventListener("click", (e) => {
      const index = e.target.dataset.index;
      abrirModalProducto(productos[index]);
    });
  });
}

function abrirModalProducto(prod) {
  const modal = document.getElementById("modal-producto");
  modal.style.display = "flex";

  document.getElementById("modal-producto-img").src = prod.imagen || "images/placeholder.png";
  document.getElementById("modal-producto-nombre").textContent = prod.nombre;
  document.getElementById("modal-producto-precio").textContent = prod.precio;
  document.getElementById("modal-producto-cantidad").textContent = 1;

  const cantidadSpan = document.getElementById("modal-producto-cantidad");

  document.getElementById("modal-producto-menos").onclick = () => {
    let cant = parseInt(cantidadSpan.textContent);
    if (cant > 1) cantidadSpan.textContent = cant - 1;
  };
  document.getElementById("modal-producto-mas").onclick = () => {
    let cant = parseInt(cantidadSpan.textContent);
    cantidadSpan.textContent = cant + 1;
  };

  document.getElementById("agregar-carrito").onclick = () => {
    const cantidad = parseInt(cantidadSpan.textContent);

    const indexEnCarrito = carrito.findIndex(item => item.nombre === prod.nombre);
    if (indexEnCarrito > -1) { 

      carrito[indexEnCarrito].cantidad += cantidad;
    } else {
      carrito.push({
        nombre: prod.nombre,
        precio: prod.precio,
        cantidad: cantidad,
        imagen: prod.imagen
      });
    }
    console.log("Carrito:", carrito); 
    actualizarContadorCarrito();
    modal.style.display = "none"; 
  };

  const closeBtn = modal.querySelector(".close");
  closeBtn.onclick = () => modal.style.display = "none";

  modal.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
  };
}

document.addEventListener("DOMContentLoaded", () => {
  cargarProductos();
});

document.addEventListener("click", function(e) {
  const modal = document.getElementById("carrito-modal");

  if (e.target.closest("#btn-carrito")) {
    e.preventDefault();
    actualizarCarritoModal();
    modal.style.display = "flex";
  }

  if (e.target.classList.contains("carrito-modal-close")) {
    modal.style.display = "none";
  }

  if (e.target === modal) {
    modal.style.display = "none";
  }
});

//modal imagenes
function actualizarCarritoModal() {
  const modal = document.getElementById("carrito-modal");
  const contenido = modal.querySelector(".carrito-modal-content");

  contenido.innerHTML = `
    <span class="carrito-modal-close">&times;</span>
    <h2>Carrito</h2>
  `;

  if (carrito.length === 0) {
    contenido.innerHTML += "<p>Aún no hay productos</p>";
  } else {
    const lista = document.createElement("ul");
    let total = 0;

    carrito.forEach(item => {
      const li = document.createElement("li");

      const img = document.createElement("img");
      img.src = item.imagen;
      img.alt = item.nombre;

      const info = document.createElement("span");
      info.textContent = `${item.nombre} x ${item.cantidad}`;

      const precio = document.createElement("span");
      const precioNum = parseFloat(item.precio.replace(/[^\d.]/g, ''));
      precio.textContent = `L${(precioNum * item.cantidad).toFixed(2)}`;

      li.appendChild(img);
      li.appendChild(info);
      li.appendChild(precio);

      lista.appendChild(li);
      total += precioNum * item.cantidad;
    });

    contenido.appendChild(lista);

    const totalP = document.createElement("p");
    totalP.style.textAlign = "right";
    totalP.style.fontWeight = "bold";
    totalP.textContent = `Total: L${total.toFixed(2)}`;
    contenido.appendChild(totalP);

    const comprarBtn = document.createElement("button");
    comprarBtn.textContent = "Comprar ahora";
    comprarBtn.onclick = () => {
      carrito = [];
      alert("Compra realizada con éxito!");
      actualizarCarritoModal();
      actualizarContadorCarrito();
    };
    contenido.appendChild(comprarBtn);
  }

  modal.querySelector(".carrito-modal-close").onclick = () => modal.style.display = "none";
  modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
}

function actualizarContadorCarrito() {
  const contador = document.getElementById("carrito-count");
  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  contador.textContent = totalItems;
}