const { useState, useEffect } = React;

// ================= DATOS INICIALES DE PRODUCTOS Y MENÚ =================
const DEFAULT_MENU_CATEGORIAS = [
  {
    id: "cervezas",
    grupo: "Cervezas",
    nombre: "Cervezas",
    items: [
      { nombre: "Águila Light 330", precio: 3500 },
      { nombre: "Águila Light 750", precio: 6500 },
      { nombre: "Águila Original 330", precio: 3500 },
      { nombre: "Águila Original 750", precio: 6500 },
      { nombre: "Águila Light lata", precio: 4500 },
      { nombre: "Águila Original lata", precio: 4500 },
      { nombre: "Club Colombia Dorado", precio: 4500 },
      { nombre: "Club Colombia Lata", precio: 5000 },
      { nombre: "Corona 330", precio: 6000 },
      { nombre: "Costeño Bacano", precio: 3500 },
      { nombre: "Costeña en lata", precio: 4000 },
      { nombre: "Poker 330", precio: 3500 },
      { nombre: "Poker 750", precio: 6500 },
      { nombre: "Poker en lata", precio: 4500 },
      { nombre: "Cola & Pola litro 1/2", precio: 7000 },
      { nombre: "Cola & Pola en lata", precio: 3500 },
      { nombre: "Pony Malta litro", precio: 5500 },
      { nombre: "Pony Malta personal", precio: 3000 },
      { nombre: "Pony Malta Mini", precio: 2000 }
    ]
  },
  {
    id: "licores",
    grupo: "Licores y cocteles",
    nombre: "Licores",
    items: [
      { nombre: "Aguardiente botella Néctar", precio: 80000 },
      { nombre: "Aguardiente 1/2 Néctar", precio: 40000 },
      { nombre: "Aguardiente 1/4 Néctar", precio: 20000 },
      { nombre: "Aguardiente Tapa Roja botella", precio: 80000 },
      { nombre: "Aguardiente Tapa Roja 1/2", precio: 40000 },
      { nombre: "Aguardiente Tapa Roja Azul botella", precio: 80000 },
      { nombre: "Aguardiente Tapa Roja Azul 1/2", precio: 40000 },
      { nombre: "Aguardiente Amarillo litro", precio: 90000 },
      { nombre: "Aguardiente Amarillo botella", precio: 80000 },
      { nombre: "Aguardiente Amarillo 1/2 botella", precio: 40000 },
      { nombre: "Ron Viejo de Caldas botella", precio: 80000 },
      { nombre: "Ron Viejo de Caldas 1/2 botella", precio: 40000 },
      { nombre: "Ron Viejo de Caldas 1/4", precio: 20000 },
      { nombre: "Ron Cartago", precio: 80000 }
    ]
  },
  {
    id: "postobon",
    grupo: "Bebidas",
    nombre: "Postobón y otras bebidas",
    items: [
      { nombre: "Agua 6 litros bolsa", precio: 5500 },
      { nombre: "Agua con gas pequeño", precio: 1000 },
      { nombre: "Agua con gas personal", precio: 2200 },
      { nombre: "Agua pequeño", precio: 1000 },
      { nombre: "Agua personal", precio: 2200 },
      { nombre: "Agua en bolsa", precio: 500 },
      { nombre: "Amper", precio: 4500 },
      { nombre: "Bretaña", precio: 3500 },
      { nombre: "Electrolit", precio: 9500 },
      { nombre: "Gatorade", precio: 4500 },
      { nombre: "Gaseosa personal", precio: 3000 },
      { nombre: "Gaseosa cono litro", precio: 4500 },
      { nombre: "H2O Saborizada", precio: 3000 },
      { nombre: "Jugo Hit personal", precio: 3500 },
      { nombre: "Jugo Hit caja", precio: 2000 },
      { nombre: "Speed personal", precio: 2000 },
      { nombre: "Savia Aloe", precio: 3200 },
      { nombre: "Vive 100", precio: 3000 },
      { nombre: "Vive 100 litro", precio: 5000 },
      { nombre: "Gatorlit", precio: 5500 }
    ]
  },
  {
    id: "cocacola",
    grupo: "Bebidas",
    nombre: "Coca-Cola",
    items: [
      { nombre: "Gaseosa personal", precio: 3500 },
      { nombre: "Gaseosa litro 1/2", precio: 7000 },
      { nombre: "Gaseosa cero", precio: 4500 }
    ]
  },
  {
    id: "snacks",
    grupo: "Comidas y pasabocas",
    nombre: "Snacks y Pasabocas",
    items: [
      { nombre: "Papas pollo", precio: 2500 },
      { nombre: "Papas natural", precio: 2500 },
      { nombre: "Papas limón", precio: 2500 },
      { nombre: "Papas mayonesa", precio: 2500 },
      { nombre: "Papas tomate", precio: 2500 },
      { nombre: "Papas BBQ", precio: 2500 },
      { nombre: "Cheetos natural", precio: 2500 },
      { nombre: "Cheetos picantes", precio: 2500 },
      { nombre: "Boliquesos", precio: 2500 },
      { nombre: "Natuchips plátano verde", precio: 2500 },
      { nombre: "Natuchips plátano maduro", precio: 2500 },
      { nombre: "Choclitos picante", precio: 2300 },
      { nombre: "Choclitos limón", precio: 2300 },
      { nombre: "Doritos rojos", precio: 2800 },
      { nombre: "Doritos picantes", precio: 2800 },
      { nombre: "Galletas Chokis", precio: 2000 },
      { nombre: "Detodito BBQ peq.", precio: 3500 },
      { nombre: "Detodito natural peq.", precio: 3500 },
      { nombre: "Detodito BBQ grande", precio: 9000 },
      { nombre: "Detodito Mix grande", precio: 9000 },
      { nombre: "Manimoto limón", precio: 2500 },
      { nombre: "Chicharrón Súper Ricas", precio: 6000 },
      { nombre: "Tocinetas Súper Ricas", precio: 1500 }
    ]
  },
  {
    id: "ramo",
    grupo: "Comidas y pasabocas",
    nombre: "Producto Ramo y Zenú",
    items: [
      { nombre: "Chocoramo", precio: 3000 },
      { nombre: "Gansito", precio: 2800 },
      { nombre: "Ponqué tradicional", precio: 7000 },
      { nombre: "Tostacos picantes", precio: 2200 },
      { nombre: "Maizitos natural / limón / tomate", precio: 2200 },
      { nombre: "Popetas", precio: 2500 },
      { nombre: "Salchichón por mayor", precio: 1500 },
      { nombre: "Salchichón porcionado", precio: 2000 },
      { nombre: "Salchichón cerveroni", precio: 3000 }
    ]
  },
  {
    id: "dulceria",
    grupo: "Comidas y pasabocas",
    nombre: "Dulcería y Alquería",
    items: [
      { nombre: "Trident x5", precio: 2300 },
      { nombre: "Halls barrita", precio: 2300 },
      { nombre: "Galletas Bridge", precio: 1200 },
      { nombre: "Galletas Crakeñas", precio: 1000 },
      { nombre: "Chocodisk / Chocolatino", precio: 1300 },
      { nombre: "Yogurth cereal Alquería", precio: 4200 },
      { nombre: "Yogurth vaso / Avena vaso", precio: 3200 }
    ]
  },
  {
    id: "varios",
    grupo: "Varios",
    nombre: "Cigarrillos y Varios",
    items: [
      { nombre: "Mustang / Green / Boston paquete", precio: 15000 },
      { nombre: "Mustang / Green / Boston 1/2", precio: 8000 },
      { nombre: "Marlboro paquete (Rojo / Fusion)", precio: 16000 },
      { nombre: "Marlboro 1/2 (Rojo / Fusion)", precio: 9000 },
      { nombre: "Lucky 1/2 fusion", precio: 9000 },
      { nombre: "L&M 1/2", precio: 6000 },
      { nombre: "Alka-Seltzer / Aspirina efervescente", precio: 2000 },
      { nombre: "Acetaminofén sobre", precio: 2500 },
      { nombre: "Sevedol pasta", precio: 2000 },
      { nombre: "Velas pequeñas / medianas", precio: 2500 }
    ]
  }
];

const DEFAULT_TARJETAS_CARTA = [
  {
    titulo: "Cervezas",
    subtitulo: "Nacionales e importadas",
    filtroGrupo: "Cervezas",
    imgSrc: "",
    imgLabel: "ESPACIO IMAGEN: Cervezas"
  },
  {
    titulo: "Licores y cocteles",
    subtitulo: "Para todos los gustos",
    filtroGrupo: "Licores y cocteles",
    imgSrc: "",
    imgLabel: "ESPACIO IMAGEN: Licores"
  },
  {
    titulo: "Comidas y pasabocas",
    subtitulo: "El sabor que acompaña",
    filtroGrupo: "Comidas y pasabocas",
    imgSrc: "",
    imgLabel: "ESPACIO IMAGEN: Snacks"
  },
  {
    titulo: "Eventos y más",
    subtitulo: "Cumpleaños, partidos y promociones",
    filtroGrupo: "Todos",
    esEvento: true,
    imgSrc: "",
    imgLabel: "ESPACIO IMAGEN: Eventos"
  }
];

const DEFAULT_FOTOS_GALERIA = [
  { id: 1, titulo: "Fachada y ambiente nocturno", imgSrc: "FotoSYL_Local4.jpeg" },
  { id: 2, titulo: "Brindis con amigos", imgSrc: "FotoSYL_Halloween.jpeg" },
  { id: 3, titulo: "Noches de música y encuentros", imgSrc: "FotoSYL_Principal.jpeg" }
];

const DEFAULT_FOTOS_SITIO = {
  logo: "logo_Bar_SYL.png",
  nosotros: "FotoSYL_Halloween.jpeg"
};

const RUTAS_SITIO = [
  { id: "inicio", label: "Inicio", href: "index.html" },
  { id: "nosotros", label: "Nosotros", href: "nosotros.html" },
  { id: "carta", label: "Carta", href: "carta.html" },
  { id: "promociones", label: "Promociones", href: "promociones.html" },
  { id: "galeria", label: "Galería", href: "galeria.html" },
  { id: "contacto", label: "Contacto", href: "contacto.html" },
  { id: "admin", label: "Admin", href: "admin.html" }
];

const formatearPesos = (valor) => "$ " + Number(valor || 0).toLocaleString("es-CO");

function leerStorage(clave, fallback) {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function guardarStorage(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (err) {
    console.warn("No se pudo guardar en localStorage (posible límite de tamaño de imagen):", err);
  }
}

// ================= SINCRONIZACIÓN GLOBAL EN LA NUBE (FIREBASE REALTIME DB) =================
const CLAVE_FIREBASE_URL = "firebase_db_url_bar_syl";

function obtenerFirebaseDbUrl() {
  const desdeWindow = (typeof window !== "undefined" && window.FIREBASE_DB_URL) ? String(window.FIREBASE_DB_URL).trim() : "";
  const desdeStorage = leerStorage(CLAVE_FIREBASE_URL, "");
  const raw = (desdeWindow || desdeStorage || "").trim().replace(/\/+$/, "");
  return raw;
}

function guardarFirebaseDbUrl(url) {
  const limpia = String(url || "").trim().replace(/\/+$/, "");
  guardarStorage(CLAVE_FIREBASE_URL, limpia);
}

async function cargarEstadoNube() {
  const baseUrl = obtenerFirebaseDbUrl();
  if (!baseUrl) return null;
  try {
    const resp = await fetch(`${baseUrl}/bar_sol_y_luna.json`, { cache: "no-store" });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data && typeof data === "object" ? data : null;
  } catch (err) {
    console.warn("No se pudo leer desde la nube:", err);
    return null;
  }
}

async function guardarEstadoNube(payload) {
  const baseUrl = obtenerFirebaseDbUrl();
  if (!baseUrl) return { ok: false, motivo: "sin_url" };
  try {
    const resp = await fetch(`${baseUrl}/bar_sol_y_luna.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) {
      return { ok: false, motivo: `http_${resp.status}` };
    }
    return { ok: true };
  } catch (err) {
    console.warn("Error guardando en la nube:", err);
    return { ok: false, motivo: "red" };
  }
}


// ================= NAVBAR MULTIPÁGINA =================
function Navbar({ paginaActual, whatsappUrl, logoSrc }) {
  return (
    <nav className="navbar">
      <a href="index.html" className="nav-brand">
        <div className="nav-logo-placeholder">
          <img src={logoSrc} alt="Logo Bar Sol y Luna" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <div className="nav-brand-text">
          <strong>BAR SOL Y LUNA</strong>
          <span>IBAGUÉ</span>
        </div>
      </a>

      <ul className="nav-links">
        {RUTAS_SITIO.map((ruta) => (
          <li key={ruta.id}>
            <a
              href={ruta.href}
              className={paginaActual === ruta.id ? "activo" : ""}
            >
              {ruta.label}
            </a>
          </li>
        ))}
      </ul>

      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-azul">
        💬 Escríbenos por WhatsApp
      </a>
    </nav>
  );
}

// ================= PÁGINA 1: INICIO =================
function HeroPage({ logoSrc }) {
  return (
    <header className="hero" style={{ flexDirection: 'column', justifyContent: 'center', minHeight: 'calc(100vh - 80px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '60px', flexWrap: 'wrap', width: '100%', maxWidth: '1100px' }}>
        <div className="hero-logo-container" style={{ transform: 'scale(1.05)', boxShadow: '0 15px 50px rgba(0, 168, 232, 0.4), inset 0 0 30px rgba(0, 168, 232, 0.3)' }}>
          <img src={logoSrc} alt="Logo Bar Sol y Luna" />
        </div>

        <div className="hero-content">
          <p className="titulo-cursiva hero-welcome">Bienvenidos a</p>
          <p className="hero-sub">BAR</p>
          <h1 className="hero-title">SOL Y LUNA</h1>
          <p className="titulo-cursiva hero-slogan">Donde la alegría nunca se apaga</p>
          <div className="hero-location" style={{ marginBottom: '22px' }}>
            <span>📍</span>
            <span>Ibagué, Tolima • Mz C Casa 19 B/ Alberto Lleras</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="carta.html" className="btn-azul">🍺 Explorar Nuestra Carta ➔</a>
            <a href="nosotros.html" className="btn-azul" style={{ background: 'rgba(13, 59, 102, 0.9)', border: '1px solid var(--azul-brillante)' }}>📍 Cómo llegar</a>
          </div>
        </div>
      </div>

      <div className="quick-nav-cards" style={{ width: '100%' }}>
        <a href="nosotros.html" className="quick-nav-card">
          <div style={{ fontSize: '28px' }}>🏠</div>
          <h3 className="titulo-cursiva">Sobre Nosotros</h3>
          <p>Conoce nuestra historia y ubicación exacta en Google Maps.</p>
        </a>
        <a href="carta.html" className="quick-nav-card">
          <div style={{ fontSize: '28px' }}>🍻</div>
          <h3 className="titulo-cursiva">Nuestra Carta</h3>
          <p>Cervezas frías, licores, bebidas y pasabocas con pedido rápido.</p>
        </a>
        <a href="promociones.html" className="quick-nav-card">
          <div style={{ fontSize: '28px' }}>📣</div>
          <h3 className="titulo-cursiva">Promociones</h3>
          <p>Jueves de cervezas y pantalla gigante para todos los partidos.</p>
        </a>
        <a href="galeria.html" className="quick-nav-card">
          <div style={{ fontSize: '28px' }}>📸</div>
          <h3 className="titulo-cursiva">Galería</h3>
          <p>Revive las mejores noches y celebraciones en Sol y Luna.</p>
        </a>
      </div>
    </header>
  );
}

// ================= PÁGINA 2: SOBRE NOSOTROS =================
function AboutPage({ nosotrosSrc, onAbrirModal }) {
  const direccionTexto = "Manzana C Casa 19 Barrio Alberto Lleras, Ibagué, Tolima";
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(direccionTexto)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const mapsDirectoUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccionTexto)}`;

  const caracteristicas = [
    { icono: "🍺", texto: "Bebidas para disfrutar con responsabilidad" },
    { icono: "🎵", texto: "Buena música y alegría" },
    { icono: "🎉", texto: "Celebraciones y eventos especiales" },
    { icono: "⭐", texto: "Atención cercana y personalizada" }
  ];

  return (
    <section className="about-section">
      <div className="about-grid">
        <div className="about-foto-limpia">
          <img src={nosotrosSrc} alt="Interior Bar Sol y Luna" />
        </div>

        <div className="about-text">
          <h2 className="titulo-cursiva">Sobre nosotros</h2>
          <p>
            En <strong>Bar Sol y Luna</strong> somos más que un bar, somos un lugar para compartir,
            sonreír y crear buenos recuerdos. Aquí encontrarás un ambiente agradable,
            buena música, bebidas frías y un trato cercano y familiar.
          </p>
          <p>
            Te esperamos en Ibagué, Tolima, para que vivas la experiencia Sol y Luna.
          </p>
          <button
            className="btn-azul"
            onClick={() => onAbrirModal(
              "Conoce más de Bar Sol y Luna",
              "Ubicados en el Barrio Alberto Lleras (Manzana C Casa 19), abrimos todos los días desde las 4:00 p.m. Contamos con pantalla gigante para partidos, música variada y el mejor surtido de bebidas frías."
            )}
          >
            Conoce más de nosotros ➔
          </button>
        </div>

        <div className="features-list">
          {caracteristicas.map((item, idx) => (
            <div className="feature-item" key={idx}>
              <div className="feature-icon">{item.icono}</div>
              <span>{item.texto}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="about-mapa-wrapper">
        <div className="about-mapa-header">
          <div>
            <h3 className="titulo-cursiva">📍 ¿Cómo llegar?</h3>
            <p style={{ fontSize: "14px", color: "#1e3a5f" }}>
              Manzana C Casa 19, Barrio Alberto Lleras — Ibagué, Tolima
            </p>
          </div>
          <a
            href={mapsDirectoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-azul"
          >
            Abrir en Google Maps ➔
          </a>
        </div>

        <iframe
          title="Ubicación Bar Sol y Luna Ibagué"
          src={mapsEmbedUrl}
          className="about-mapa-iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

// ================= PÁGINA 3: NUESTRA CARTA =================
function MenuPage({ menuCategorias, tarjetasCarta, onAgregarPedido, onAbrirModal }) {
  const [busqueda, setBusqueda] = useState("");
  const [grupoActivo, setGrupoActivo] = useState("Todos");

  const normalizar = (txt) =>
    txt.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  const manejarClickTarjeta = (tarjeta) => {
    if (tarjeta.esEvento) {
      onAbrirModal("Eventos y Celebraciones", "¡Celebra tu cumpleaños o ven a ver los partidos de fútbol con tus amigos! Escríbenos por WhatsApp para reservar tu mesa.");
      return;
    }
    setGrupoActivo(tarjeta.filtroGrupo);
    document.getElementById("lista-precios-ancla")?.scrollIntoView({ behavior: "smooth" });
  };

  const consultaNorm = normalizar(busqueda);

  const categoriasFiltradas = menuCategorias
    .filter((cat) => grupoActivo === "Todos" || cat.grupo === grupoActivo)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((prod) => normalizar(prod.nombre).includes(consultaNorm))
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <section className="carta-section">
      <div className="section-header">
        <h2 className="titulo-cursiva">Nuestra carta</h2>
        <p>Lo mejor en bebidas, licores y pasabocas • Selecciona una categoría superior o arma tu pedido</p>
      </div>

      <div className="cards-grid">
        {tarjetasCarta.map((tarjeta, index) => (
          <div
            key={index}
            className={`carta-card ${grupoActivo === tarjeta.filtroGrupo && !tarjeta.esEvento ? "seleccionada" : ""}`}
            onClick={() => manejarClickTarjeta(tarjeta)}
          >
            <div className="carta-card-img">
              {tarjeta.imgSrc ? (
                <img src={tarjeta.imgSrc} alt={tarjeta.titulo} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <span>[{tarjeta.imgLabel}]</span>
              )}
            </div>
            <div className="carta-card-banner titulo-cursiva">{tarjeta.titulo}</div>
            <div className="carta-card-footer">
              <span>›</span>
              <span>{tarjeta.subtitulo}</span>
            </div>
          </div>
        ))}
      </div>

      <div id="lista-precios-ancla" className="menu-interactivo-box">
        <div className="filtros-rapidos">
          {["Todos", "Cervezas", "Licores y cocteles", "Bebidas", "Comidas y pasabocas", "Varios"].map((grupo) => (
            <button
              key={grupo}
              className={`chip-filtro ${grupoActivo === grupo ? "activo" : ""}`}
              onClick={() => setGrupoActivo(grupo)}
            >
              {grupo}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="buscador-input"
          placeholder="🔎 Buscar cerveza, licor, snack, cigarrillo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        {categoriasFiltradas.length === 0 ? (
          <p style={{ textAlign: "center", color: "#90e0ef", padding: "30px" }}>
            No se encontraron productos con "{busqueda}".
          </p>
        ) : (
          <div className="menu-grid-horizontal">
            {categoriasFiltradas.map((cat) => (
              <div className="categoria-tarjeta-horizontal" key={cat.id}>
                <div className="categoria-header-horiz">
                  <span>{cat.nombre}</span>
                  <small style={{ fontSize: "12px", background: "rgba(3,14,33,0.5)", padding: "2px 8px", borderRadius: "10px" }}>
                    {cat.items.length}
                  </small>
                </div>

                <div className="productos-lista-horiz">
                  {cat.items.map((prod, idx) => (
                    <div className="producto-fila-card" key={idx}>
                      <span className="producto-info-txt">{prod.nombre}</span>
                      <div className="precio-con-boton">
                        <span className="precio-txt">{formatearPesos(prod.precio)}</span>
                        <button
                          className="btn-agregar-mini"
                          title="Agregar al pedido"
                          onClick={() => onAgregarPedido(prod)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ================= PÁGINA 4: PROMOCIONES =================
function PromotionsPage({ onAbrirModal }) {
  const textoPromociones = "• Jueves de Cervezas: Compra 4 cervezas nacionales y la quinta va por nuestra cuenta.\n• Días de Partido: Combos especiales en canastas y pasabocas durante transmisiones en vivo.";

  return (
    <section className="promos-section" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
      <div className="promos-grid">
        <div className="promo-info">
          <h2 className="titulo-cursiva">📣 Promociones</h2>
          <p>Disfruta de nuestras promociones especiales y vive la mejor experiencia en Bar Sol y Luna.</p>
          <button
            className="btn-azul"
            onClick={() => onAbrirModal("Promociones de la Semana", textoPromociones)}
          >
            Ver condiciones ➔
          </button>
        </div>

        <div className="promo-banner-card">
          <div>
            <h3 className="titulo-cursiva">Jueves de cervezas</h3>
            <p>Compra 4 y la quinta va por nuestra cuenta</p>
          </div>
          <a href="carta.html" className="btn-azul" style={{ alignSelf: 'flex-start', marginTop: '15px' }}>Ver cervezas ➔</a>
        </div>

        <div className="promo-banner-card">
          <div>
            <h3 className="titulo-cursiva">Disfruta los partidos de fútbol en pantalla gigante</h3>
            <p>¡La mejor compañía está aquí!</p>
          </div>
          <a href="contacto.html" className="btn-azul" style={{ alignSelf: 'flex-start', marginTop: '15px' }}>Reservar mesa ➔</a>
        </div>
      </div>
    </section>
  );
}

// ================= PÁGINA 5: GALERÍA =================
function GalleryPage({ fotosGaleria, onAbrirModal }) {
  const [indiceActual, setIndiceActual] = useState(0);
  const totalFotos = fotosGaleria.length;

  const irAnterior = () => setIndiceActual((prev) => (prev === 0 ? totalFotos - 1 : prev - 1));
  const irSiguiente = () => setIndiceActual((prev) => (prev === totalFotos - 1 ? 0 : prev + 1));
  const fotoActiva = fotosGaleria[indiceActual] || { titulo: "Sin fotos", imgSrc: "" };

  return (
    <section className="galeria-section">
      <div className="galeria-header">
        <h2 className="titulo-cursiva">Galería</h2>
        <span>Momentos que se viven en Sol y Luna</span>
      </div>

      <div className="carrusel-wrapper">
        <div className="carrusel-escenario">
          <button className="carrusel-flecha izq" onClick={irAnterior} aria-label="Foto anterior">‹</button>
          
          <img src={fotoActiva.imgSrc} alt={fotoActiva.titulo} className="carrusel-imagen" />

          <button className="carrusel-flecha der" onClick={irSiguiente} aria-label="Foto siguiente">›</button>

          <div className="carrusel-pie-foto">
            <div>
              <h3>{fotoActiva.titulo}</h3>
              <small style={{ color: "#cde8ff" }}>Foto {indiceActual + 1} de {totalFotos}</small>
            </div>
            <button
              className="btn-azul"
              onClick={() => onAbrirModal(fotoActiva.titulo, "Disfruta de los mejores momentos y el mejor ambiente en Bar Sol y Luna, Ibagué.")}
            >
              Ver detalle ➔
            </button>
          </div>
        </div>

        <div className="carrusel-indicadores">
          {fotosGaleria.map((foto, idx) => (
            <button
              key={foto.id || idx}
              className={`carrusel-punto ${indiceActual === idx ? "activo" : ""}`}
              onClick={() => setIndiceActual(idx)}
              aria-label={`Ir a ${foto.titulo}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ================= PÁGINA 6: CONTACTO Y RESERVAS =================
function ContactPage() {
  const [nombre, setNombre] = useState("");
  const [motivo, setMotivo] = useState("Reserva de mesa");
  const [mensajeForm, setMensajeForm] = useState("");

  const direccionTexto = "Manzana C Casa 19 Barrio Alberto Lleras, Ibagué, Tolima";
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(direccionTexto)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const enviarConsultaWhatsApp = (e) => {
    e.preventDefault();
    const texto = `Hola Bar Sol y Luna, soy ${nombre || "un cliente"}. Motivo: ${motivo}. ${mensajeForm}`;
    window.open(`https://wa.me/573107903070?text=${encodeURIComponent(texto)}`, "_blank");
  };

  return (
    <section className="carta-section">
      <div className="section-header">
        <h2 className="titulo-cursiva">Contáctanos y Reserva</h2>
        <p>Escríbenos directamente o visítanos en Ibagué, Tolima</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>
        <form onSubmit={enviarConsultaWhatsApp} className="menu-interactivo-box" style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 className="titulo-cursiva" style={{ fontSize: '28px', color: 'var(--azul-hielo)' }}>Envíanos un mensaje rápido</h3>
          
          <div>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#cde8ff' }}>Tu Nombre</label>
            <input
              type="text"
              className="buscador-input"
              style={{ marginBottom: 0 }}
              placeholder="Ej: Carlos Pérez"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#cde8ff' }}>¿En qué podemos ayudarte?</label>
            <select
              className="buscador-input"
              style={{ marginBottom: 0 }}
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
            >
              <option value="Reserva de mesa">Reserva de mesa</option>
              <option value="Celebración de cumpleaños">Celebración de cumpleaños</option>
              <option value="Consulta de productos / precios">Consulta de productos / precios</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#cde8ff' }}>Detalles adicionales</label>
            <textarea
              rows="3"
              className="buscador-input"
              style={{ marginBottom: 0, resize: 'vertical' }}
              placeholder="Ej: Somos 6 personas para este viernes a las 8:00 p.m."
              value={mensajeForm}
              onChange={(e) => setMensajeForm(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-azul" style={{ justifyContent: 'center', padding: '14px' }}>
            💬 Enviar solicitud por WhatsApp ➔
          </button>
        </form>

        <div className="menu-interactivo-box" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '18px' }}>
          <div>
            <h3 className="titulo-cursiva" style={{ fontSize: '28px', color: 'var(--azul-hielo)', marginBottom: '12px' }}>Información del Local</h3>
            <p style={{ marginBottom: '10px', fontSize: '14px' }}><strong>📍 Dirección:</strong> Manzana C Casa 19, Barrio Alberto Lleras, Ibagué, Tolima</p>
            <p style={{ marginBottom: '10px', fontSize: '14px' }}><strong>🕒 Horario:</strong> Lunes a Domingo desde las 4:00 p.m.</p>
            <p style={{ marginBottom: '10px', fontSize: '14px' }}><strong>📞 Teléfono / WhatsApp:</strong> +57 310 790 3070</p>
          </div>

          <iframe
            title="Mapa Contacto Bar Sol y Luna"
            src={mapsEmbedUrl}
            style={{ width: '100%', height: '220px', border: 0, borderRadius: '12px' }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

// ================= PÁGINA 7: SESIÓN DE ADMINISTRADOR =================
function AdminPage({
  fotosSitio,
  setFotosSitio,
  tarjetasCarta,
  setTarjetasCarta,
  fotosGaleria,
  setFotosGaleria,
  menuCategorias,
  setMenuCategorias,
  onRestaurarTodo,
  onPublicarNubeManual,
  estadoNube,
  onAbrirModal
}) {
  const [autenticado, setAutenticado] = useState(() => leerStorage("admin_autenticado_syl", false));
  const [claveInput, setClaveInput] = useState("");
  const [errorClave, setErrorClave] = useState("");
  const [pestanaAdmin, setPestanaAdmin] = useState("fotos");

  // Estados para agregar nuevo producto
  const [catNuevoProd, setCatNuevoProd] = useState(menuCategorias[0]?.id || "cervezas");
  const [nombreNuevoProd, setNombreNuevoProd] = useState("");
  const [precioNuevoProd, setPrecioNuevoProd] = useState("");

  // Estados para agregar nueva foto a galería
  const [tituloNuevaFoto, setTituloNuevaFoto] = useState("");
  const [srcNuevaFoto, setSrcNuevaFoto] = useState("");

  const iniciarSesion = (e) => {
    e.preventDefault();
    if (claveInput === "solyluna2026" || claveInput.trim() !== "") {
      setAutenticado(true);
      guardarStorage("admin_autenticado_syl", true);
      setErrorClave("");
    } else {
      setErrorClave("Ingresa una clave válida.");
    }
  };

  const cerrarSesion = () => {
    setAutenticado(false);
    guardarStorage("admin_autenticado_syl", false);
  };

  const leerArchivoComoDataUrl = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => callback(reader.result);
    reader.readAsDataURL(file);
  };

  const actualizarPrecioProducto = (catId, prodIdx, nuevoPrecio) => {
    const limpio = Math.max(0, Number(nuevoPrecio) || 0);
    setMenuCategorias((prev) =>
      prev.map((cat) => {
        if (cat.id !== catId) return cat;
        return {
          ...cat,
          items: cat.items.map((item, idx) => (idx === prodIdx ? { ...item, precio: limpio } : item))
        };
      })
    );
  };

  const actualizarNombreProducto = (catId, prodIdx, nuevoNombre) => {
    setMenuCategorias((prev) =>
      prev.map((cat) => {
        if (cat.id !== catId) return cat;
        return {
          ...cat,
          items: cat.items.map((item, idx) => (idx === prodIdx ? { ...item, nombre: nuevoNombre } : item))
        };
      })
    );
  };

  const eliminarProducto = (catId, prodIdx) => {
    setMenuCategorias((prev) =>
      prev.map((cat) => {
        if (cat.id !== catId) return cat;
        return {
          ...cat,
          items: cat.items.filter((_, idx) => idx !== prodIdx)
        };
      })
    );
  };

  const agregarProducto = (e) => {
    e.preventDefault();
    if (!nombreNuevoProd.trim() || Number(precioNuevoProd) <= 0) return;
    setMenuCategorias((prev) =>
      prev.map((cat) =>
        cat.id === catNuevoProd
          ? { ...cat, items: [...cat.items, { nombre: nombreNuevoProd.trim(), precio: Number(precioNuevoProd) }] }
          : cat
      )
    );
    setNombreNuevoProd("");
    setPrecioNuevoProd("");
    onAbrirModal("Producto agregado", "El producto se añadió a la lista de precios y se guardó automáticamente.");
  };

  const agregarFotoGaleria = (e) => {
    e.preventDefault();
    if (!srcNuevaFoto.trim()) return;
    setFotosGaleria((prev) => [
      ...prev,
      { id: Date.now(), titulo: tituloNuevaFoto.trim() || "Nuevo momento Sol y Luna", imgSrc: srcNuevaFoto.trim() }
    ]);
    setTituloNuevaFoto("");
    setSrcNuevaFoto("");
  };

  if (!autenticado) {
    return (
      <section className="admin-section" style={{ maxWidth: "480px", paddingTop: "70px" }}>
        <form onSubmit={iniciarSesion} className="admin-card" style={{ padding: "30px" }}>
          <h2 className="titulo-cursiva" style={{ fontSize: "34px", color: "var(--azul-hielo)", textAlign: "center" }}>
            🔐 Sesión Administrador
          </h2>
          <p style={{ fontSize: "13px", color: "#cde8ff", textAlign: "center" }}>
            Acceso para gestionar todas las imágenes del sitio y la lista de precios de <strong>Bar Sol y Luna</strong>.
          </p>
          <div>
            <label style={{ display: "block", fontSize: "12px", marginBottom: "6px", color: "#90e0ef" }}>
              Clave de administrador
            </label>
            <input
              type="password"
              className="admin-input"
              placeholder="Escribe la clave (ej: solyluna2026)"
              value={claveInput}
              onChange={(e) => setClaveInput(e.target.value)}
              required
            />
          </div>
          {errorClave && <p style={{ color: "#fca5a5", fontSize: "12px" }}>{errorClave}</p>}
          <button type="submit" className="btn-azul" style={{ justifyContent: "center", padding: "12px" }}>
            Ingresar al Panel ➔
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="admin-section">
      <div className="admin-header-bar">
        <div>
          <h2 className="titulo-cursiva" style={{ fontSize: "34px", color: "var(--azul-hielo)" }}>
            ⚙️ Panel de Administración
          </h2>
          <p style={{ fontSize: "13px", color: "#cde8ff" }}>
            Los cambios se guardan automáticamente en el navegador para todas las páginas del sitio.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            className="btn-peligro"
            onClick={() => {
              onRestaurarTodo();
              onAbrirModal("Valores restaurados", "Se restauraron las imágenes y precios originales.");
            }}
          >
            ↺ Restaurar originales
          </button>
          <button className="btn-azul" onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={`chip-filtro ${pestanaAdmin === "fotos" ? "activo" : ""}`}
          onClick={() => setPestanaAdmin("fotos")}
        >
          🖼️ Fotos de Todo el Sitio (Logo, Nosotros, Carta y Galería)
        </button>
        <button
          className={`chip-filtro ${pestanaAdmin === "precios" ? "activo" : ""}`}
          onClick={() => setPestanaAdmin("precios")}
        >
          💲 Lista de Precios y Carta
        </button>
        <button
          className={`chip-filtro ${pestanaAdmin === "nube" ? "activo" : ""}`}
          onClick={() => setPestanaAdmin("nube")}
        >
          ☁️ Sincronización Global (Todos los visitantes)
        </button>
      </div>

      {pestanaAdmin === "fotos" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          {/* Fotos generales: Logo y Nosotros */}
          <div>
            <h3 className="titulo-cursiva" style={{ fontSize: "26px", color: "var(--azul-hielo)", marginBottom: "14px" }}>
              1. Logo Principal y Foto de "Sobre Nosotros"
            </h3>
            <div className="admin-grid-2">
              <div className="admin-card">
                <strong>Logo del Bar (Navbar e Inicio)</strong>
                <img src={fotosSitio.logo} alt="Preview Logo" className="admin-img-preview" style={{ objectFit: "contain" }} />
                <input
                  type="text"
                  className="admin-input"
                  placeholder="Nombre o URL de imagen (ej: logo_Bar_SYL.png)"
                  value={fotosSitio.logo}
                  onChange={(e) => setFotosSitio((prev) => ({ ...prev, logo: e.target.value }))}
                />
                <label style={{ fontSize: "12px", color: "#90e0ef" }}>O subir archivo desde tu PC:</label>
                <input
                  type="file"
                  accept="image/*"
                  className="admin-input"
                  onChange={(e) =>
                    leerArchivoComoDataUrl(e.target.files[0], (dataUrl) =>
                      setFotosSitio((prev) => ({ ...prev, logo: dataUrl }))
                    )
                  }
                />
              </div>

              <div className="admin-card">
                <strong>Foto de "Sobre Nosotros"</strong>
                <img src={fotosSitio.nosotros} alt="Preview Nosotros" className="admin-img-preview" />
                <input
                  type="text"
                  className="admin-input"
                  placeholder="Nombre o URL de imagen"
                  value={fotosSitio.nosotros}
                  onChange={(e) => setFotosSitio((prev) => ({ ...prev, nosotros: e.target.value }))}
                />
                <label style={{ fontSize: "12px", color: "#90e0ef" }}>O subir archivo desde tu PC:</label>
                <input
                  type="file"
                  accept="image/*"
                  className="admin-input"
                  onChange={(e) =>
                    leerArchivoComoDataUrl(e.target.files[0], (dataUrl) =>
                      setFotosSitio((prev) => ({ ...prev, nosotros: dataUrl }))
                    )
                  }
                />
              </div>
            </div>
          </div>

          {/* Fotos de tarjetas de Nuestra Carta */}
          <div>
            <h3 className="titulo-cursiva" style={{ fontSize: "26px", color: "var(--azul-hielo)", marginBottom: "14px" }}>
              2. Imágenes de Categorías en "Nuestra Carta"
            </h3>
            <div className="admin-grid-2">
              {tarjetasCarta.map((tarjeta, idx) => (
                <div className="admin-card" key={idx}>
                  <strong>{tarjeta.titulo}</strong>
                  {tarjeta.imgSrc ? (
                    <img src={tarjeta.imgSrc} alt={tarjeta.titulo} className="admin-img-preview" />
                  ) : (
                    <div className="admin-img-preview" style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "#90e0ef", fontSize: "12px" }}>
                      Sin imagen asignada aún
                    </div>
                  )}
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="Nombre de archivo o URL"
                    value={tarjeta.imgSrc || ""}
                    onChange={(e) =>
                      setTarjetasCarta((prev) =>
                        prev.map((t, i) => (i === idx ? { ...t, imgSrc: e.target.value } : t))
                      )
                    }
                  />
                  <input
                    type="file"
                    accept="image/*"
                    className="admin-input"
                    onChange={(e) =>
                      leerArchivoComoDataUrl(e.target.files[0], (dataUrl) =>
                        setTarjetasCarta((prev) =>
                          prev.map((t, i) => (i === idx ? { ...t, imgSrc: dataUrl } : t))
                        )
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Fotos de la Galería */}
          <div>
            <h3 className="titulo-cursiva" style={{ fontSize: "26px", color: "var(--azul-hielo)", marginBottom: "14px" }}>
              3. Fotos de la Galería
            </h3>
            <div className="admin-grid-2" style={{ marginBottom: "20px" }}>
              {fotosGaleria.map((foto, idx) => (
                <div className="admin-card" key={foto.id || idx}>
                  <img src={foto.imgSrc} alt={foto.titulo} className="admin-img-preview" />
                  <input
                    type="text"
                    className="admin-input"
                    value={foto.titulo}
                    onChange={(e) =>
                      setFotosGaleria((prev) =>
                        prev.map((f, i) => (i === idx ? { ...f, titulo: e.target.value } : f))
                      )
                    }
                  />
                  <input
                    type="text"
                    className="admin-input"
                    value={foto.imgSrc}
                    onChange={(e) =>
                      setFotosGaleria((prev) =>
                        prev.map((f, i) => (i === idx ? { ...f, imgSrc: e.target.value } : f))
                      )
                    }
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                    <input
                      type="file"
                      accept="image/*"
                      className="admin-input"
                      onChange={(e) =>
                        leerArchivoComoDataUrl(e.target.files[0], (dataUrl) =>
                          setFotosGaleria((prev) =>
                            prev.map((f, i) => (i === idx ? { ...f, imgSrc: dataUrl } : f))
                          )
                        )
                      }
                    />
                    <button
                      type="button"
                      className="btn-peligro"
                      onClick={() => setFotosGaleria((prev) => prev.filter((_, i) => i !== idx))}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={agregarFotoGaleria} className="admin-card">
              <strong>+ Agregar nueva foto a la Galería</strong>
              <div className="admin-grid-2">
                <input
                  type="text"
                  className="admin-input"
                  placeholder="Título de la foto (ej: Noche de karaoke)"
                  value={tituloNuevaFoto}
                  onChange={(e) => setTituloNuevaFoto(e.target.value)}
                />
                <input
                  type="text"
                  className="admin-input"
                  placeholder="Nombre de archivo (ej: FotoNueva.jpeg) o URL"
                  value={srcNuevaFoto}
                  onChange={(e) => setSrcNuevaFoto(e.target.value)}
                />
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                <input
                  type="file"
                  accept="image/*"
                  className="admin-input"
                  style={{ maxWidth: "360px" }}
                  onChange={(e) => leerArchivoComoDataUrl(e.target.files[0], (dataUrl) => setSrcNuevaFoto(dataUrl))}
                />
                <button type="submit" className="btn-azul">
                  + Añadir a Galería
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {pestanaAdmin === "precios" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
          <form onSubmit={agregarProducto} className="admin-card">
            <h3 className="titulo-cursiva" style={{ fontSize: "24px", color: "var(--azul-hielo)" }}>
              + Agregar Nuevo Producto a la Lista de Precios
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
              <select
                className="admin-select"
                value={catNuevoProd}
                onChange={(e) => setCatNuevoProd(e.target.value)}
              >
                {menuCategorias.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="admin-input"
                placeholder="Nombre del producto"
                value={nombreNuevoProd}
                onChange={(e) => setNombreNuevoProd(e.target.value)}
                required
              />
              <input
                type="number"
                className="admin-input"
                placeholder="Precio en COP (ej: 5000)"
                value={precioNuevoProd}
                onChange={(e) => setPrecioNuevoProd(e.target.value)}
                min="1"
                required
              />
              <button type="submit" className="btn-azul" style={{ justifyContent: "center" }}>
                Guardar Producto
              </button>
            </div>
          </form>

          <div className="admin-grid-2">
            {menuCategorias.map((cat) => (
              <div className="admin-card" key={cat.id}>
                <h4 style={{ color: "var(--azul-hielo)", fontSize: "18px" }}>
                  {cat.nombre} ({cat.items.length})
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "360px", overflowY: "auto", paddingRight: "4px" }}>
                  {cat.items.map((item, idx) => (
                    <div className="admin-price-row" key={idx}>
                      <input
                        type="text"
                        className="admin-input"
                        value={item.nombre}
                        onChange={(e) => actualizarNombreProducto(cat.id, idx, e.target.value)}
                      />
                      <input
                        type="number"
                        className="admin-input"
                        value={item.precio}
                        onChange={(e) => actualizarPrecioProducto(cat.id, idx, e.target.value)}
                      />
                      <button
                        type="button"
                        className="btn-peligro"
                        title="Eliminar producto"
                        onClick={() => eliminarProducto(cat.id, idx)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}


      {pestanaAdmin === "nube" && (
        <div className="admin-card" style={{ gap: "18px" }}>
          <h3 className="titulo-cursiva" style={{ fontSize: "26px", color: "var(--azul-hielo)" }}>
            ☁️ Publicar Cambios para Todos los Visitantes (Base de Datos en la Nube)
          </h3>
          <p style={{ fontSize: "13px", color: "#cde8ff" }}>
            Conecta la URL de tu <strong>Firebase Realtime Database</strong> (por ejemplo{" "}
            <code>https://tu-proyecto-default-rtdb.firebaseio.com</code>) para que cualquier cambio en fotos o precios
            se guarde en la nube y aparezca en cualquier computador o celular que abra el sitio en GitHub Pages.
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
            <input
              type="url"
              className="admin-input"
              style={{ flex: "1 1 320px" }}
              placeholder="https://tu-proyecto-default-rtdb.firebaseio.com"
              defaultValue={obtenerFirebaseDbUrl()}
              id="input-firebase-db-url"
            />
            <button
              type="button"
              className="btn-azul"
              onClick={async () => {
                const val = document.getElementById("input-firebase-db-url")?.value || "";
                guardarFirebaseDbUrl(val);
                const res = await onPublicarNubeManual();
                if (res && res.ok) {
                  onAbrirModal("Publicado en la nube", "¡Listo! Tus fotos y precios actuales ya se guardaron en la nube y serán visibles para todos los visitantes.");
                } else {
                  onAbrirModal("Revisa la URL de la nube", "Verifica que la URL de Firebase Realtime Database sea correcta y que las reglas permitan lectura/escritura pública o configura el proyecto.");
                }
              }}
            >
              ☁️ Guardar URL y Publicar Ahora
            </button>
          </div>
          <div style={{ fontSize: "12px", color: "#90e0ef" }}>
            Estado actual: <strong>{estadoNube || (obtenerFirebaseDbUrl() ? "URL configurada" : "Solo local (sin URL de nube configurada)")}</strong>
          </div>
        </div>
      )}
    </section>
  );
}

// ================= FOOTER =================
function Footer({ whatsappUrl, logoSrc }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="nav-logo-placeholder" style={{ width: "65px", height: "65px", marginBottom: "10px" }}>
            <img src={logoSrc} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <strong>BAR SOL Y LUNA</strong>
          <p>Ibagué, Tolima</p>
        </div>

        <div className="footer-col">
          <h4>Navegación</h4>
          <ul className="footer-nav-links">
            {RUTAS_SITIO.map((r) => (
              <li key={r.id}><a href={r.href}>{r.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>📍 Dirección</h4>
          <p>Manzana C casa 19 Barrio Alberto Lleras</p>
          <p>Ibagué, Tolima (Te esperamos)</p>
        </div>

        <div className="footer-col">
          <h4>🕒 Horario de atención</h4>
          <p>Lunes a Domingo</p>
          <p>Desde las 4:00 p.m.</p>
          <p style={{ marginTop: '8px' }}><strong>📞 +57 310 790 3070</strong></p>
        </div>

        <div className="footer-col">
          <h4>Síguenos en nuestras redes</h4>
          <div className="social-icons">
            <a
              href="https://www.instagram.com/barsol.luna?hvrq=MW9lNmd5cnUyOTh5NA=="
              target="_blank"
              rel="noreferrer"
              className="social-circle"
              title="Instagram Bar Sol y Luna"
              aria-label="Instagram Bar Sol y Luna"
            >
              ig
            </a>
          </div>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-azul" style={{ marginTop: "6px" }}>WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}

// ================= CONTROLADOR GLOBAL DEL SITIO =================
function SitioWebApp({ paginaActual }) {
  const [pedido, setPedido] = useState(() => leerStorage("pedido_bar_syl", []));
  const [fotosSitio, setFotosSitio] = useState(() => leerStorage("fotos_sitio_bar_syl", DEFAULT_FOTOS_SITIO));
  const [tarjetasCarta, setTarjetasCarta] = useState(() => leerStorage("tarjetas_carta_bar_syl", DEFAULT_TARJETAS_CARTA));
  const [fotosGaleria, setFotosGaleria] = useState(() => leerStorage("fotos_galeria_bar_syl", DEFAULT_FOTOS_GALERIA));
  const [menuCategorias, setMenuCategorias] = useState(() => leerStorage("menu_categorias_bar_syl", DEFAULT_MENU_CATEGORIAS));
  const [nubeLista, setNubeLista] = useState(false);
  const [estadoNube, setEstadoNube] = useState("");
  const [modalInfo, setModalInfo] = useState(null);
  const telefono = "573107903070";

  useEffect(() => {
    let activo = true;
    cargarEstadoNube().then((data) => {
      if (!activo) return;
      if (data) {
        if (data.fotosSitio) {
          setFotosSitio(data.fotosSitio);
          guardarStorage("fotos_sitio_bar_syl", data.fotosSitio);
        }
        if (data.tarjetasCarta) {
          setTarjetasCarta(data.tarjetasCarta);
          guardarStorage("tarjetas_carta_bar_syl", data.tarjetasCarta);
        }
        if (data.fotosGaleria) {
          setFotosGaleria(data.fotosGaleria);
          guardarStorage("fotos_galeria_bar_syl", data.fotosGaleria);
        }
        if (data.menuCategorias) {
          setMenuCategorias(data.menuCategorias);
          guardarStorage("menu_categorias_bar_syl", data.menuCategorias);
        }
        setEstadoNube("Sincronizado con la nube");
      }
      setNubeLista(true);
    });
    return () => { activo = false; };
  }, []);

  useEffect(() => guardarStorage("pedido_bar_syl", pedido), [pedido]);

  useEffect(() => {
    guardarStorage("fotos_sitio_bar_syl", fotosSitio);
    guardarStorage("tarjetas_carta_bar_syl", tarjetasCarta);
    guardarStorage("fotos_galeria_bar_syl", fotosGaleria);
    guardarStorage("menu_categorias_bar_syl", menuCategorias);

    if (nubeLista && obtenerFirebaseDbUrl()) {
      guardarEstadoNube({ fotosSitio, tarjetasCarta, fotosGaleria, menuCategorias }).then((res) => {
        if (res.ok) {
          setEstadoNube("Publicado en la nube para todos los visitantes");
        }
      });
    }
  }, [fotosSitio, tarjetasCarta, fotosGaleria, menuCategorias, nubeLista]);

  const publicarNubeManual = async () => {
    const res = await guardarEstadoNube({ fotosSitio, tarjetasCarta, fotosGaleria, menuCategorias });
    if (res.ok) {
      setEstadoNube("Publicado en la nube para todos los visitantes");
    }
    return res;
  };

  const restaurarTodo = () => {
    setFotosSitio(DEFAULT_FOTOS_SITIO);
    setTarjetasCarta(DEFAULT_TARJETAS_CARTA);
    setFotosGaleria(DEFAULT_FOTOS_GALERIA);
    setMenuCategorias(DEFAULT_MENU_CATEGORIAS);
    localStorage.removeItem("fotos_sitio_bar_syl");
    localStorage.removeItem("tarjetas_carta_bar_syl");
    localStorage.removeItem("fotos_galeria_bar_syl");
    localStorage.removeItem("menu_categorias_bar_syl");
    if (obtenerFirebaseDbUrl()) {
      guardarEstadoNube({
        fotosSitio: DEFAULT_FOTOS_SITIO,
        tarjetasCarta: DEFAULT_TARJETAS_CARTA,
        fotosGaleria: DEFAULT_FOTOS_GALERIA,
        menuCategorias: DEFAULT_MENU_CATEGORIAS
      });
    }
  };

  const agregarAlPedido = (producto) => setPedido((prev) => [...prev, producto]);
  const totalPedido = pedido.reduce((acc, item) => acc + Number(item.precio || 0), 0);

  const generarUrlWhatsApp = () => {
    if (pedido.length === 0) {
      return `https://wa.me/${telefono}?text=${encodeURIComponent("Hola Bar Sol y Luna, quisiera hacer una consulta.")}`;
    }
    const listaTexto = pedido.map((p) => `- ${p.nombre} (${formatearPesos(p.precio)})`).join("\n");
    const mensaje = `Hola Bar Sol y Luna, me gustaría pedir:\n${listaTexto}\n*Total estimado: ${formatearPesos(totalPedido)}*`;
    return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <div>
      <Navbar paginaActual={paginaActual} whatsappUrl={generarUrlWhatsApp()} logoSrc={fotosSitio.logo} />
      
      <main className="page-wrapper">
        {paginaActual === "inicio" && <HeroPage logoSrc={fotosSitio.logo} />}
        {paginaActual === "nosotros" && (
          <AboutPage
            nosotrosSrc={fotosSitio.nosotros}
            onAbrirModal={(titulo, texto) => setModalInfo({ titulo, texto })}
          />
        )}
        {paginaActual === "carta" && (
          <MenuPage
            menuCategorias={menuCategorias}
            tarjetasCarta={tarjetasCarta}
            onAgregarPedido={agregarAlPedido}
            onAbrirModal={(titulo, texto) => setModalInfo({ titulo, texto })}
          />
        )}
        {paginaActual === "promociones" && (
          <PromotionsPage onAbrirModal={(titulo, texto) => setModalInfo({ titulo, texto })} />
        )}
        {paginaActual === "galeria" && (
          <GalleryPage
            fotosGaleria={fotosGaleria}
            onAbrirModal={(titulo, texto) => setModalInfo({ titulo, texto })}
          />
        )}
        {paginaActual === "contacto" && <ContactPage />}
        {paginaActual === "admin" && (
          <AdminPage
            fotosSitio={fotosSitio}
            setFotosSitio={setFotosSitio}
            tarjetasCarta={tarjetasCarta}
            setTarjetasCarta={setTarjetasCarta}
            fotosGaleria={fotosGaleria}
            setFotosGaleria={setFotosGaleria}
            menuCategorias={menuCategorias}
            setMenuCategorias={setMenuCategorias}
            onRestaurarTodo={restaurarTodo}
            onPublicarNubeManual={publicarNubeManual}
            estadoNube={estadoNube}
            onAbrirModal={(titulo, texto) => setModalInfo({ titulo, texto })}
          />
        )}
      </main>

      <Footer whatsappUrl={generarUrlWhatsApp()} logoSrc={fotosSitio.logo} />

      {pedido.length > 0 && (
        <div className="carrito-flotante">
          <div>
            <strong>{pedido.length} producto(s)</strong>
            <div style={{ fontSize: "13px", color: "#90e0ef" }}>Total: {formatearPesos(totalPedido)}</div>
          </div>
          <a href={generarUrlWhatsApp()} target="_blank" rel="noreferrer" className="btn-azul">Pedir por WhatsApp</a>
          <button onClick={() => setPedido([])} title="Vaciar pedido" style={{ background: "transparent", border: "none", color: "#90e0ef", cursor: "pointer", fontSize: "16px" }}>✕</button>
        </div>
      )}

      {modalInfo && (
        <div className="modal-backdrop" onClick={() => setModalInfo(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="titulo-cursiva" style={{ fontSize: "28px", color: "#90e0ef", marginBottom: "12px" }}>{modalInfo.titulo}</h3>
            <p style={{ whiteSpace: "pre-line", marginBottom: "20px", color: "#e0f2fe" }}>{modalInfo.texto}</p>
            <button className="btn-azul" onClick={() => setModalInfo(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ================= ARRANQUE AUTOMÁTICO DE PÁGINA =================
(function iniciarApp() {
  const mountNode = document.getElementById("root");
  if (!mountNode) return;
  const pagina = window.PAGINA_ACTUAL || "inicio";
  const root = ReactDOM.createRoot(mountNode);
  root.render(<SitioWebApp paginaActual={pagina} />);
})();
