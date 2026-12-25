"use strict";
const cases = {
  comanda: {
    name:"Comanda",kind:"Full stack · Restaurantes · Repositorio privado",
    problem:"Los pedidos manuales pueden retrasar la atención y dificultar la separación de cuentas por comensal.",
    solution:"Una API conecta la aplicación de meseras y el panel de caja para registrar mesas, enviar pedidos y gestionar el cobro. El diseño contempla eventos en tiempo real y sincronización tras interrupciones de conexión.",
    features:["Pedidos agrupados por mesa y comensal.","Cobro completo o separado, pagos y recibos.","Cola de pedidos sin conexión y reenvío sin duplicados.","Autenticación y roles de operación."],
    arch:[["App móvil","React Native · Expo"],["API y eventos","Go · Chi · WebSockets"],["Caja web","React · TypeScript"],["Persistencia","PostgreSQL"]],
    scope:"Tres componentes integrados: API, panel de caja y app móvil. El código fuente permanece privado.",
    gallery:[["comanda-dashboard","Panel de mesas y pedidos"],["comanda-login","Inicio de sesión"],["comanda-payment","Cobro de una mesa"],["comanda-dark","Panel de caja en modo oscuro"],["comanda-mobile-tables","Selección de mesas en móvil"],["comanda-mobile-order","Registro de pedido en móvil"]]
  },
  finca: {
    name:"FincaTerra",kind:"Full Stack · Agrotech · Repositorio privado",
    problem:"Una finca necesita registrar producción, animales, cultivos e ingresos de forma consistente, sin depender de registros dispersos.",
    solution:"Un backend REST modular con cuatro áreas de negocio, trazabilidad de inventario y operaciones económicas, acompañado de una interfaz de gestión. Los contratos se documentan con OpenAPI y escenarios Gherkin.",
    features:["Avicultura: galpones, lotes, producción, mortalidad y ventas.","Ganado: identificación individual, compras, ventas, pesajes y sanidad.","Bijao: terrenos, siembra, cosecha, stock y ventas.","Finanzas: consolidación de ingresos y egresos por módulo."],
    arch:[["Contratos","OpenAPI · Gherkin"],["Servicios","FastAPI · módulos REST"],["Persistencia","SQLAlchemy · PostgreSQL"],["Calidad","pytest · Alembic"]],
    scope:"Cuatro módulos de negocio, documentación y pruebas automatizadas. El código fuente permanece privado.",
    gallery:[["finca-cover","Panel de gestión en escritorio y móvil"],["finca-dark","Vista en modo oscuro"],["finca-mobile","Panel y módulos móviles"],["finca-eggs","Producción avícola"],["finca-cattle","Composición del hato"],["finca-bijao","Gestión del cultivo de bijao"]]
  },
  tienda: {
    name:"TendiVentas",kind:"Full stack · Comercio · Repositorio privado",
    problem:"Un comercio necesita controlar ventas, productos y movimientos de caja, incluso ante interrupciones de conexión.",
    solution:"Un punto de venta web y móvil con API, catálogo, control de inventario y reportes. El diseño incluye sincronización de ventas mediante cola local.",
    features:["Ventas, cobros, devoluciones y recibos.","Inventario, kardex, categorías y alertas de stock.","Apertura, cierre y arqueo de caja; reportes.","Modo offline, exportaciones e impresión térmica."],
    arch:[["Cliente","Flutter · Riverpod"],["Servicios","FastAPI · REST"],["Persistencia","PostgreSQL · SQLAlchemy"],["Calidad","pytest"]],
    scope:"Proyecto de punto de venta web y Android. El código fuente permanece privado.",
    gallery:[["tendi-pos","Punto de venta y catálogo"],["tendi-payment","Flujo de cobro"],["tendi-inventory","Inventario de productos"],["tendi-dark","Modo oscuro"],["tendi-mobile","Punto de venta en móvil"],["tendi-login","Inicio de sesión"]]
  },
  zuapi: {
    name:"App-Zuapi",kind:"Full stack · Utilidades · Código público",
    problem:"La conversión de archivos suele exigir herramientas separadas y operaciones de procesamiento que pueden bloquear la interfaz.",
    solution:"Una API de trabajos asíncronos recibe archivos, procesa en segundo plano y permite descargar el resultado, con una interfaz que organiza las operaciones por tipo de archivo.",
    features:["Conversión de audio, PDF a Word y Word o Excel a PDF.","Eliminación de fondos, fotos a PDF o Word con OCR y conversión a Markdown.","Unión, división, organización, compresión y protección de PDF.","Temas claro y oscuro; instalación en Windows, Android, iPhone y iPad."],
    arch:[["Interfaz","React · TypeScript"],["API de trabajos","FastAPI"],["Procesamiento","FFmpeg · Tesseract"],["Resultados","Descarga de archivos"]],
    scope:"Diez herramientas de conversión y procesamiento disponibles en la web publicada y en las aplicaciones instalables.",
    repo:"https://github.com/esneidermoo19/App-Zuapi",
    gallery:[["zuapi-v2-home","Inicio y conversor de audio · tema claro"],["zuapi-v2-dark","Inicio · tema oscuro"],["zuapi-v2-convert","PDF a Word"],["zuapi-v2-office","Word y Excel a PDF"],["zuapi-v2-remove","Eliminar fondo de imágenes"],["zuapi-v2-merge","Unir o dividir PDF"],["zuapi-v2-organize","Organizar páginas de PDF"],["zuapi-v2-compress","Comprimir PDF"],["zuapi-v2-protect","Proteger o desbloquear PDF"],["zuapi-v2-photos","Fotos a PDF o Word con OCR"],["zuapi-v2-markdown","Convertir a Markdown"],["zuapi-v2-downloads","Instalación en Windows, Android y iPhone"],["zuapi-v2-mobile","Interfaz móvil · tema claro"],["zuapi-v2-mobile-dark","Interfaz móvil · tema oscuro"]]
  },
  contratos: {
    name:"Contratos Inteligentes",kind:"Blockchain · Proyecto académico · Código público",
    problem:"¿Cómo comprobar quién puede votar, certificar un lote o autorizar un pago y en qué condiciones puede hacerlo?",
    solution:"Implementé cinco contratos independientes en Solidity y una interfaz para consultar sus estados en la red de pruebas Sepolia. La consulta funciona sin billetera.",
    features:["Criolab pone un lote en cuarentena si se rompe la cadena de frío.","La Colmena certifica la miel según resultados de laboratorio.","La Asamblea valida la autorización de cada votante y evita votos duplicados.","AgroPay libera el pago tras la aprobación del lote y la confirmación del comprador.","GovTrust limita cada desembolso a un hito aprobado y al saldo disponible."],
    arch:[["Contratos","Solidity"],["Pruebas","Hardhat · Mocha · Chai"],["Red de pruebas","Ethereum Sepolia"],["Interacción opcional","MetaMask"]],
    scope:"El informe del proyecto documenta 220 pruebas aprobadas. Es un ejercicio académico sin auditoría externa que utiliza fondos de prueba.",
    repo:"https://github.com/esneidermoo19/Contratos-Inteligentes",
    gallery:[["eth-portal-completo","Portal de los cinco contratos en escritorio"],["eth-01-portal-celular","Portal de los cinco contratos en celular"],["eth-02-frio-escritorio","Criolab · Cadena de frío en escritorio"],["eth-02-frio-celular","Criolab · Cadena de frío en celular"],["eth-03-miel-escritorio","La Colmena · Certificación de miel en escritorio"],["eth-03-miel-celular","La Colmena · Certificación de miel en celular"],["eth-04-votacion-escritorio","La Asamblea · Votación en escritorio"],["eth-04-votacion-celular","La Asamblea · Votación en celular"],["eth-05-agropay-escritorio","El Mercado · AgroPay en escritorio"],["eth-05-agropay-celular","El Mercado · AgroPay en celular"],["eth-06-govtrust-escritorio","La Obra · GovTrust en escritorio"],["eth-06-govtrust-celular","La Obra · GovTrust en celular"]]
  },
  hotel: {
    name:"Hotel Fast",kind:"Full stack · Hotelería · Código público",
    problem:"Un hotel necesita coordinar reservas, habitaciones, huéspedes y cobros de forma centralizada.",
    solution:"Sistema PMS con una interfaz web de recepción y administración, conectada a una API REST modular con autenticación, permisos y auditoría.",
    features:["Panel de recepción con llegadas, salidas, ocupación y recaudación.","Calendario visual, gestión de habitaciones, reservas y huéspedes.","Procesos de check-in, check-out y extensión de estadía.","Consumos, pagos, cuentas y reportes de ingresos y ocupación.","Administración de usuarios, permisos y auditoría."],
    arch:[["Cliente web","React · TypeScript · Vite"],["Cliente multiplataforma","Flutter · Dart"],["API y persistencia","FastAPI · SQLAlchemy · PostgreSQL"],["Calidad y migraciones","pytest · Alembic"]],
    scope:"Repositorio público con código y documentación. Las capturas muestran la interfaz web real ejecutada localmente con datos de demostración ficticios.",
    repo:"https://github.com/esneidermoo19/Hotel_Fast",
    gallery:[["hotel-dashboard","Panel de recepción y estado de habitaciones"],["hotel-mobile","Panel de recepción en celular"],["hotel-habitaciones","Gestión de habitaciones y limpieza"],["hotel-calendario","Calendario de reservas"],["hotel-reservas","Listado de reservas"],["hotel-reportes","Reportes de ingresos, ocupación y consumos"],["hotel-login","Inicio de sesión"]]
  }
};
const root=document.documentElement;
const themes=document.querySelector("#theme-toggle");
function setTheme(theme){
  root.dataset.theme=theme;
  themes.setAttribute("aria-label",theme==="dark"?"Activar tema claro":"Activar tema oscuro");
  document.querySelector("#theme-icon").textContent=theme==="dark"?"☀":"☾";
  document.querySelector("meta[name=theme-color]").content=theme==="dark"?"#111513":"#f8f8f3";
}
setTheme(root.dataset.theme);
themes.addEventListener("click",()=>{const theme=root.dataset.theme==="dark"?"light":"dark";setTheme(theme);try{localStorage.setItem("em-theme",theme)}catch{}});
const filterButtons=[...document.querySelectorAll("[data-filter]")];
const projectCards=[...document.querySelectorAll(".project-card")];
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{
  filterButtons.forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn))});
  let count=0;
  projectCards.forEach(card=>{card.hidden=btn.dataset.filter!=="all"&&!card.dataset.type.split(" ").includes(btn.dataset.filter);if(!card.hidden)count++});
  document.querySelector("#result-count").textContent=count+" "+(count===1?"proyecto":"proyectos");
}));
const dialog=document.querySelector("#dialog");
const caseContent=document.querySelector("#case-content");
let opener=null;
let galleryNav=null;
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
function block(title,txt){const b=el("section","case-block");b.append(el("h3","",title),el("p","",txt));return b}
function imageFor(asset,alt){const img=el("img");img.src="assets/"+asset+".webp";img.alt=alt;return img}
function makeGallery(project){
  const section=el("section","gallery");
  section.append(el("h3","","Galería del proyecto"));
  const figure=el("figure","gallery-figure"),stage=el("div","gallery-stage");
  const img=imageFor(...project.gallery[0]);stage.append(img);
  const controls=el("div","gallery-controls"),prev=el("button","","← Anterior"),next=el("button","","Siguiente →"),caption=el("figcaption","gallery-caption");
  prev.type=next.type="button";caption.setAttribute("aria-live","polite");
  controls.append(prev,caption,next);figure.append(stage,controls);section.append(figure);
  const thumbs=el("div","gallery-thumbs");thumbs.setAttribute("aria-label","Seleccionar captura");
  let index=0;
  const buttons=project.gallery.map(([asset,desc],i)=>{const b=el("button");b.type="button";b.setAttribute("aria-label",desc);const thumb=imageFor(asset,"");thumb.loading="lazy";b.append(thumb);b.addEventListener("click",()=>select(i));thumbs.append(b);return b});
  function select(i){index=(i+project.gallery.length)%project.gallery.length;const [asset,desc]=project.gallery[index];img.src="assets/"+asset+".webp";img.alt=desc;caption.textContent=(index+1)+"/"+project.gallery.length+" · "+desc;buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(j===index)));thumbs.scrollLeft=buttons[index].offsetLeft-buttons[0].offsetLeft-(thumbs.clientWidth-buttons[index].offsetWidth)/2}
  prev.addEventListener("click",()=>select(index-1));next.addEventListener("click",()=>select(index+1));
  galleryNav=delta=>select(index+delta);
  section.append(thumbs);select(0);return section;
}
function showCase(id,button){
  const p=cases[id];if(!p)return;opener=button;galleryNav=null;
  document.querySelector("#case-kind").textContent=p.kind;document.querySelector("#case-title").textContent=p.name;
  caseContent.replaceChildren();
  if(p.gallery)caseContent.append(makeGallery(p));
  caseContent.append(block("Problema",p.problem),block("Solución",p.solution));
  const f=el("section","case-block"),list=el("ul");f.append(el("h3","","Funcionalidades"));p.features.forEach(x=>list.append(el("li","",x)));f.append(list);caseContent.append(f);
  const tech=el("section","case-block"),row=el("div","case-arch");tech.append(el("h3","","Arquitectura conceptual"));p.arch.forEach(([a,b])=>{const node=el("div");node.append(el("strong","",a),el("small","",b));row.append(node)});tech.append(row);caseContent.append(tech,block("Alcance",p.scope));
  if(p.repo){const actions=el("div","case-actions"),a=el("a","btn primary","Ver repositorio en GitHub ↗");a.href=p.repo;a.target="_blank";a.rel="noopener noreferrer";actions.append(a);caseContent.append(actions)}
  dialog.showModal();dialog.scrollTop=0;document.body.style.overflow="hidden";dialog.querySelector(".close-dialog").focus();
}
document.querySelectorAll("[data-case]").forEach(b=>b.addEventListener("click",()=>showCase(b.dataset.case,b)));
dialog.querySelector(".close-dialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener("keydown",e=>{if(galleryNav&&e.key==="ArrowLeft"){e.preventDefault();galleryNav(-1)}if(galleryNav&&e.key==="ArrowRight"){e.preventDefault();galleryNav(1)}});
dialog.addEventListener("close",()=>{document.body.style.overflow="";opener?.focus();galleryNav=null});

// The featured visual and its title open the same case.
const highlights=[
  ["comanda","comanda-dashboard","comanda-mobile-order"],
  ["finca","finca-dark",null],
  ["contratos","eth-01-portal-escritorio","eth-01-portal-celular"],
  ["tienda","tendi-dark","tendi-mobile"],
  ["zuapi","zuapi-v2-home","zuapi-v2-mobile"],
  ["hotel","hotel-dashboard","hotel-mobile"]
];
let current=0;
const spot=document.querySelector(".spot");
function moveHighlight(delta){
  current=(current+delta+highlights.length)%highlights.length;
  const [key,wide,small]=highlights[current],name=cases[key].name;
  spot.querySelectorAll("[data-case]").forEach(b=>b.dataset.case=key);
  spot.querySelector(".stage").setAttribute("aria-label","Ver "+name);
  spot.querySelector(".spot-title").textContent=name+" ↗";
  spot.querySelector(".steps span").textContent="0"+(current+1)+" / 0"+highlights.length;
  spot.querySelector(".desk").replaceChildren(imageFor(wide,name+" en escritorio"));
  spot.querySelector(".phone").hidden=!small;
  if(small)spot.querySelector(".phone").replaceChildren(imageFor(small,name+" en celular"));
}
spot.querySelectorAll(".steps button").forEach((b,i)=>b.onclick=()=>moveHighlight(i?1:-1));
