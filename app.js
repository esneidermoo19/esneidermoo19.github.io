"use strict";
const cases = {
  comanda: {
    name:"Comanda",kind:"Full stack · Restaurantes · Código privado",
    problem:"Los pedidos manuales pueden retrasar la atención y dificultar la separación de cuentas por comensal.",
    solution:"Una API conecta la aplicación de meseras y el panel de caja para registrar mesas, enviar pedidos y gestionar el cobro. El diseño contempla eventos en tiempo real y sincronización tras interrupciones de conexión.",
    features:["Pedidos agrupados por mesa y comensal.","Cobro completo o separado, pagos y recibos.","Cola de pedidos sin conexión y reenvío sin duplicados.","Autenticación y roles de operación."],
    arch:[["App móvil","React Native · Expo · TypeScript"],["API y eventos","Go · Chi · WebSockets"],["Caja web","React · TypeScript · Vite"],["Persistencia","PostgreSQL · Supabase"],["Despliegue","Docker"]],
    scope:"Tres componentes integrados: API, panel de caja y app móvil. El código fuente permanece privado.",
    gallery:[["comanda-dashboard","Panel de mesas y pedidos"],["comanda-login","Inicio de sesión"],["comanda-payment","Cobro de una mesa"],["comanda-dark","Panel de caja en modo oscuro"],["cel/comanda-mobile-tables","Selección de mesas en móvil"],["cel/comanda-mobile-order","Registro de pedido en móvil"]]
  },
  finca: {
    name:"FincaTerra",kind:"Full Stack · Agrotech · Código privado",
    problem:"Una finca necesita registrar producción, animales, cultivos e ingresos de forma consistente, sin depender de registros dispersos.",
    solution:"Un backend REST modular con cuatro áreas de negocio, trazabilidad de inventario y operaciones económicas, acompañado de una interfaz de gestión. Los contratos se documentan con OpenAPI y escenarios Gherkin.",
    features:["Avicultura: galpones, lotes, producción, mortalidad y ventas.","Ganado: identificación individual, compras, ventas, pesajes y sanidad.","Bijao: terrenos, siembra, cosecha, stock y ventas.","Finanzas: consolidación de ingresos y egresos por módulo."],
    arch:[["Contratos","OpenAPI · Gherkin"],["Servicios","FastAPI · módulos REST"],["Interfaz web","React · TypeScript · Tailwind CSS"],["Apps de Android y Windows","Capacitor · Tauri"],["Persistencia","SQLAlchemy · Alembic · PostgreSQL"],["Acceso de usuarios","Supabase"],["Calidad","pytest · Vitest"]],
    scope:"Cuatro módulos de negocio, documentación y pruebas automatizadas. El código fuente permanece privado.",
    gallery:[["finca-eggs","Producción avícola"],["cel/finca-avicola","Producción avícola en celular"],["cel/finca-ganado","Ganado en celular"],["finca-cattle","Composición del hato"],["finca-bijao","Gestión del cultivo de bijao"]]
  },
  tienda: {
    name:"TendiVentas",kind:"Full stack · Comercio · Código privado",
    problem:"Un comercio necesita controlar ventas, productos y movimientos de caja, incluso ante interrupciones de conexión.",
    solution:"Un punto de venta web y móvil con API, catálogo, control de inventario y reportes. El diseño incluye sincronización de ventas mediante cola local.",
    features:["Ventas, cobros, devoluciones y recibos.","Inventario, kardex, categorías y alertas de stock.","Apertura, cierre y arqueo de caja; reportes.","Modo offline, exportaciones e impresión térmica."],
    arch:[["Cliente","Flutter · Riverpod"],["Servicios","FastAPI · REST"],["Persistencia","PostgreSQL · SQLAlchemy · Alembic"],["Calidad","pytest · pruebas de Flutter"],["Despliegue","Docker"]],
    scope:"Proyecto de punto de venta web y Android. El código fuente permanece privado.",
    gallery:[["tendi-pos","Punto de venta y catálogo"],["tendi-payment","Flujo de cobro"],["tendi-inventory","Inventario de productos"],["tendi-dark","Modo oscuro"],["cel/tendi-mobile","Punto de venta en móvil"],["tendi-login","Inicio de sesión"]]
  },
  zuapi: {
    name:"App-Zuapi",kind:"Full stack · Utilidades · Código público",
    problem:"La conversión de archivos suele exigir herramientas separadas y operaciones de procesamiento que pueden bloquear la interfaz.",
    solution:"Una API de trabajos asíncronos recibe archivos, procesa en segundo plano y permite descargar el resultado, con una interfaz que organiza las operaciones por tipo de archivo.",
    features:["Conversión de audio, PDF a Word y Word o Excel a PDF.","Eliminación de fondos, fotos a PDF o Word con OCR y conversión a Markdown.","Unión, división, organización, compresión y protección de PDF.","Temas claro y oscuro; instalación en Windows, Android, iPhone y iPad."],
    arch:[["Interfaz","React · TypeScript"],["API de trabajos","FastAPI"],["Procesamiento","FFmpeg · LibreOffice · Tesseract · rembg"],["Apps de Windows y Android","Go · Java"],["Calidad","pytest · Vitest"],["Despliegue","Docker"]],
    scope:"Diez herramientas de conversión y procesamiento disponibles en la web publicada y en las aplicaciones instalables.",
    demo:"https://zuapi.ttr.lat",repo:"https://github.com/esneidermoo19/App-Zuapi",
    gallery:[["zuapi-v2-home","Inicio y conversor de audio · tema claro"],["zuapi-v2-dark","Inicio · tema oscuro"],["zuapi-v2-convert","PDF a Word"],["zuapi-v2-office","Word y Excel a PDF"],["zuapi-v2-remove","Eliminar fondo de imágenes"],["zuapi-v2-merge","Unir o dividir PDF"],["zuapi-v2-organize","Organizar páginas de PDF"],["zuapi-v2-compress","Comprimir PDF"],["zuapi-v2-protect","Proteger o desbloquear PDF"],["zuapi-v2-photos","Fotos a PDF o Word con OCR"],["zuapi-v2-markdown","Convertir a Markdown"],["zuapi-v2-downloads","Instalación en Windows, Android y iPhone"],["cel/zuapi-v2-mobile","Interfaz móvil · tema claro"],["cel/zuapi-v2-mobile-dark","Interfaz móvil · tema oscuro"]]
  },
  contratos: {
    name:"Contratos Inteligentes",kind:"Blockchain · Proyecto académico · Código público",
    problem:"¿Cómo comprobar quién puede votar, certificar un lote o autorizar un pago y en qué condiciones puede hacerlo?",
    solution:"Implementé cinco contratos independientes en Solidity y una interfaz para consultar sus estados en la red de pruebas Sepolia. La consulta funciona sin billetera.",
    features:["Criolab pone un lote en cuarentena si se rompe la cadena de frío.","La Colmena certifica la miel según resultados de laboratorio.","La Asamblea valida la autorización de cada votante y evita votos duplicados.","AgroPay libera el pago tras la aprobación del lote y la confirmación del comprador.","GovTrust limita cada desembolso a un hito aprobado y al saldo disponible."],
    arch:[["Contratos","Solidity · OpenZeppelin"],["Interfaz web","React · Ethers.js"],["Pruebas","Hardhat · Mocha · Chai"],["Red de pruebas","Ethereum Sepolia"],["Interacción opcional","MetaMask"]],
    scope:"El informe del proyecto documenta 220 pruebas aprobadas. Es un ejercicio académico sin auditoría externa que utiliza fondos de prueba.",
    demo:"https://contratos.ttr.lat",repo:"https://github.com/esneidermoo19/Contratos-Inteligentes",
    gallery:[["eth-portal-completo","Portal de los cinco contratos en escritorio"],["cel/eth-01-portal-celular","Portal de los cinco contratos en celular"],["eth-02-frio-escritorio","Criolab · Cadena de frío en escritorio"],["cel/eth-02-frio-celular","Criolab · Cadena de frío en celular"],["eth-03-miel-escritorio","La Colmena · Certificación de miel en escritorio"],["cel/eth-03-miel-celular","La Colmena · Certificación de miel en celular"],["eth-04-votacion-escritorio","La Asamblea · Votación en escritorio"],["cel/eth-04-votacion-celular","La Asamblea · Votación en celular"],["eth-05-agropay-escritorio","El Mercado · AgroPay en escritorio"],["cel/eth-05-agropay-celular","El Mercado · AgroPay en celular"],["eth-06-govtrust-escritorio","La Obra · GovTrust en escritorio"],["cel/eth-06-govtrust-celular","La Obra · GovTrust en celular"]]
  },
  hotel: {
    name:"Hotel Fast",kind:"Full stack · Hotelería · Código público",
    problem:"Un hotel necesita coordinar reservas, habitaciones, huéspedes y cobros de forma centralizada.",
    solution:"Sistema PMS con una interfaz web de recepción y administración, conectada a una API REST modular con autenticación, permisos y auditoría.",
    features:["Panel de recepción con llegadas, salidas, ocupación y recaudación.","Calendario visual, gestión de habitaciones, reservas y huéspedes.","Procesos de check-in, check-out y extensión de estadía.","Consumos, pagos, cuentas y reportes de ingresos y ocupación.","Administración de usuarios, permisos y auditoría."],
    arch:[["Cliente web","React · TypeScript · Tailwind CSS"],["Cliente multiplataforma","Flutter · Dart"],["API y persistencia","FastAPI · SQLAlchemy · PostgreSQL"],["Calidad y migraciones","pytest · Vitest · Alembic"]],
    scope:"Repositorio público con código y documentación. Las capturas muestran la interfaz web real ejecutada localmente con datos de demostración ficticios.",
    repo:"https://github.com/esneidermoo19/Hotel_Fast",
    gallery:[["hotel-dashboard","Panel de recepción y estado de habitaciones"],["cel/hotel-mobile","Panel de recepción en celular"],["hotel-habitaciones","Gestión de habitaciones y limpieza"],["hotel-calendario","Calendario de reservas"],["hotel-reservas","Listado de reservas"],["hotel-reportes","Reportes de ingresos, ocupación y consumos"],["hotel-login","Inicio de sesión"]]
  }
};
const root=document.documentElement;
const $=s=>document.querySelector(s);

// Tema
const themeToggle=$("#theme-toggle");
function setTheme(theme){
  root.dataset.theme=theme;
  themeToggle.setAttribute("aria-label",theme==="dark"?"Activar tema claro":"Activar tema oscuro");
  $("#theme-icon").textContent=theme==="dark"?"☀":"☾";
  $("meta[name=theme-color]").content=theme==="dark"?"#101917":"#f8f8f3";
}
setTheme(root.dataset.theme);
themeToggle.addEventListener("click",()=>{const theme=root.dataset.theme==="dark"?"light":"dark";setTheme(theme);try{localStorage.setItem("em-theme",theme)}catch{}});

// Casos de estudio: cada uno tiene su propio enlace, #proyecto-<id>
const dialog=$("#dialog"),caseContent=$("#case-content");
let galleryNav=null,opener=null,openedHere=false;
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
function block(title,...nodes){const b=el("section","case-block");b.append(el("h3","",title),...nodes);return b}
function link(cls,text,href){const a=el("a",cls,text);a.href=href;a.target="_blank";a.rel="noopener noreferrer";return a}
// Cada captura existe en tres tamaños: completa, sm/ y mini/. El navegador elige según la pantalla.
function src(asset,size){return "assets/"+(size?asset.replace(/^(cel\/)?/,"$1"+size+"/"):asset)+".webp"}
const isPhone=asset=>asset.startsWith("cel/");
function setImage(img,asset,sizes){
  img.sizes=sizes;
  img.srcset=src(asset,"sm")+(isPhone(asset)?" 420w, ":" 960w, ")+src(asset)+(isPhone(asset)?" 860w":" 1600w");
  img.src=src(asset,"sm");return img;
}
const STAGE_WIDE="(max-width:760px) 80vw, 560px",STAGE_PHONE="(max-width:760px) 22vw, 166px";
const gallerySizes=asset=>isPhone(asset)?"250px":"(max-width:760px) 84vw, 900px";
// Descarga por adelantado la captura siguiente, salvo si la persona activó el ahorro de datos.
function preload(asset,sizes){if(!navigator.connection?.saveData)setImage(new Image(),asset,sizes)}
function makeGallery({gallery}){
  const section=el("section","gallery"),stage=el("div","gallery-stage"),img=el("img");
  section.setAttribute("aria-label","Capturas");stage.append(img);
  const bar=el("div","gallery-bar"),caption=el("p","gallery-caption"),steps=el("div","steps"),prev=el("button","","←"),next=el("button","","→");
  prev.type=next.type="button";prev.setAttribute("aria-label","Captura anterior");next.setAttribute("aria-label","Captura siguiente");
  caption.setAttribute("aria-live","polite");steps.append(prev,next);bar.append(caption,steps);
  const thumbs=el("div","gallery-thumbs");
  let index=0;
  const buttons=gallery.map(([asset,desc],i)=>{const b=el("button"),t=el("img");b.type="button";b.setAttribute("aria-label",desc);t.alt="";t.loading="lazy";t.src=src(asset,"mini");b.append(t);b.addEventListener("click",()=>select(i));thumbs.append(b);return b});
  function select(i){
    index=(i+gallery.length)%gallery.length;
    const [asset,desc]=gallery[index];
    setImage(img,asset,gallerySizes(asset));img.alt=desc;
    const following=gallery[(index+1)%gallery.length][0];preload(following,gallerySizes(following));
    caption.textContent=desc+" ("+(index+1)+"\u00a0de\u00a0"+gallery.length+")";
    buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(j===index)));
    thumbs.scrollLeft=buttons[index].offsetLeft-(thumbs.clientWidth-buttons[index].offsetWidth)/2;
  }
  prev.addEventListener("click",()=>select(index-1));next.addEventListener("click",()=>select(index+1));
  let x=null;
  stage.addEventListener("touchstart",e=>{x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  stage.addEventListener("touchend",e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x;x=null;if(Math.abs(d)>45)select(index+(d<0?1:-1))},{passive:true});
  galleryNav=delta=>select(index+delta);
  section.append(stage,bar,thumbs);select(0);return section;
}
function openCase(id){
  const p=cases[id];
  $("#case-title").textContent=p.name;$("#case-kind").textContent=p.kind;
  const nodes=[el("p","case-lead",p.problem)];
  if(p.demo||p.repo){const row=el("div","case-actions");if(p.demo)row.append(link("btn primary","Abrir demo",p.demo));if(p.repo)row.append(link("btn outline","Ver código en GitHub",p.repo));nodes.push(row)}
  nodes.push(makeGallery(p),block("Solución",el("p","",p.solution)));
  const list=el("ul");p.features.forEach(f=>list.append(el("li","",f)));nodes.push(block("Qué hace",list));
  const arch=el("dl","case-arch");p.arch.forEach(([a,b])=>{const row=el("div");row.append(el("dt","",a),el("dd","",b));arch.append(row)});
  nodes.push(block("Arquitectura",arch),block("Alcance",el("p","",p.scope)));
  caseContent.replaceChildren(...nodes);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;document.body.style.overflow="hidden";$(".close-dialog").focus({preventScroll:true});
}
function caseInUrl(){const id=location.hash.startsWith("#proyecto-")?location.hash.slice(10):"";return Object.hasOwn(cases,id)?id:null}
function syncCase(){const id=caseInUrl();if(id)openCase(id);else if(dialog.open)dialog.close()}
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#proyecto-"]');if(a){opener=a;openedHere=true}});
addEventListener("hashchange",syncCase);
$(".close-dialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener("keydown",e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&galleryNav){e.preventDefault();galleryNav(d)}});
dialog.addEventListener("close",()=>{
  document.body.style.overflow="";galleryNav=null;
  if(caseInUrl()){if(openedHere)history.back();else history.replaceState(null,"",location.pathname+location.search)}
  openedHere=false;opener?.focus({preventScroll:true});opener=null;
});
syncCase();

// Proyecto destacado: [caso, captura de escritorio, captura de celular]
const highlights=[
  ["comanda","comanda-dashboard","cel/comanda-mobile-order"],
  ["tienda","tendi-dark","cel/tendi-mobile"],
  ["finca","finca-cattle","cel/finca-ganado"],
  ["zuapi","zuapi-v2-home","cel/zuapi-v2-mobile"],
  ["contratos","eth-01-portal-escritorio","cel/eth-01-portal-celular"],
  ["hotel","hotel-dashboard","cel/hotel-mobile"]
];
let current=0;
function moveHighlight(delta){
  current=(current+delta+highlights.length)%highlights.length;
  const [id,wide,small]=highlights[current],name=cases[id].name,stage=$(".stage");
  stage.href="#proyecto-"+id;stage.dataset.themeCase=id;stage.setAttribute("aria-label","Ver el caso de "+name);
  $(".spot-title").textContent=name;
  setImage($(".desk img"),wide,STAGE_WIDE);
  setImage($(".phone img"),small,STAGE_PHONE);
  preloadHighlight(current+delta);
}
function preloadHighlight(i){const [,wide,small]=highlights[(i+highlights.length)%highlights.length];preload(wide,STAGE_WIDE);preload(small,STAGE_PHONE)}
// Al acercarse a las flechas se prepara el siguiente proyecto, sin gastar datos en la carga inicial.
["pointerover","focusin"].forEach(type=>$(".spot .steps").addEventListener(type,()=>preloadHighlight(current+1),{once:true}));
document.querySelectorAll(".spot .steps button").forEach((b,i)=>b.addEventListener("click",()=>moveHighlight(i?1:-1)));

// Copiar correo
const copy=$("#copy-mail");
copy.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(copy.dataset.mail);copy.textContent="Correo copiado"}
  catch{getSelection().selectAllChildren($(".mail"));copy.textContent="Correo seleccionado"}
  setTimeout(()=>copy.textContent="Copiar correo",2500);
});
