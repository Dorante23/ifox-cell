// Configuración general de IFOX CELL
const CONFIG_TIENDA = {
  nombre: "IFOX CELL",
  telefono: "584226363817",
  telefonoVentas: "584226363817", // Atención de Ventas: 0422-6363817
  telefonoTienda: "584122200980", // Tienda IFOX CELL: 0412-2200980
  instagram: "https://www.instagram.com/ifoxcell_?evlk=MTl6cmZnYzN4dW9nZg==",
  ubicacion: "C.C. París, Av. Lara, Barquisimeto, Edo. Lara",
  horario: "Lunes a Sábado: 10:00 AM - 7:00 PM"
};

// Inventario actual de la tienda
const INVENTARIO_IFOX = [
  {
    id: 1,
    nombre: "iPhone 17 Pro Max Silver",
    categoria: "iPhone",
    estado: "Seminuevo",
    recienLlegado: true,
    precio: 0,
    bateria: 89,
    specs: "256GB • Totalmente liberado • 89% de batería",
    incluye: "Caja original + Cable de carga",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/iphone17pm.jpeg"
  },
  {
    id: 2,
    nombre: "iPhone 16 Pro Max Dorado",
    categoria: "iPhone",
    estado: "Seminuevo",
    recienLlegado: false,
    precio: 0,
    bateria: 89,
    specs: "256GB • 89% de batería • Incluye caja",
    incluye: "Caja original + Cable de carga",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/iphone16pm.jpeg"
  },
  {
    id: 3,
    nombre: "iPhone 14 Pro Max",
    categoria: "iPhone",
    estado: "Seminuevo",
    recienLlegado: false,
    precio: 0,
    bateria: 100,
    specs: "256GB • SIM física • 100% de batería",
    incluye: "Cable de carga rápido",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/iphone14pm.jpeg"
  },
  {
    id: 4,
    nombre: "iPad 11 (A16) Yellow",
    categoria: "iPad",
    estado: "Como nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: 100,
    specs: "128GB • 100% de batería (3 ciclos de carga)",
    incluye: "Equipo impecable (solo 3 ciclos de uso)",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/ipad11.jpeg"
  },
  {
    id: 5,
    nombre: "Power Bank 20000mAh",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: false,
    precio: 0,
    bateria: null,
    specs: "Capacidad 20.000 mAh • Carga rápida • Múltiples puertos",
    incluye: "Caja original + Cable de carga",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/powerbank-20000.jpeg"
  },
  {
    id: 6,
    nombre: "Power Bank 10000mAh",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: false,
    precio: 0,
    bateria: null,
    specs: "Capacidad 10.000 mAh • Diseño compacto • Carga rápida",
    incluye: "Caja original + Cable de carga",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/powerbank-10000.jpeg",
    enfoque: "center 82%"
  },
  {
    id: 7,
    nombre: "Cargador 20W USB-C",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: false,
    precio: 0,
    bateria: null,
    specs: "Adaptador de corriente 20W • Carga rápida para iPhone y iPad",
    incluye: "Cubo cargador 20W en caja",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/cargador-20w.jpeg"
  },
  {
    id: 8,
    nombre: "Apple Watch Series 10 GPS",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Versión GPS • Pantalla Retina siempre activa • Nuevo",
    incluye: "Caja sellada + Correa + Cable de carga magnético",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/apple-watch-s10.jpeg",
    enfoque: "center 90%"
  },
  {
    id: 9,
    nombre: "Mini UPS 13500mAh",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: false,
    precio: 0,
    bateria: null,
    specs: "Respaldo de batería 13.500 mAh para router y módem",
    incluye: "Mini UPS + Cables de conexión + Caja",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/mini-ups-13500.jpeg",
    enfoque: "center 90%"
  },
  {
    id: 11,
    nombre: "iMac 19,2 (A2116) 2019",
    categoria: "iMac",
    estado: "Seminuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "256GB SSD • 16GB RAM • Modelo A2116",
    incluye: "Cable de corriente original",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/imac-a2116-256gb.jpeg",
    enfoque: "center 68%"
  },
  {
    id: 12,
    nombre: "Cornetas Bluetooth 1Hora",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Portátil cilíndrica con luces RGB y barra de sonido Bluetooth",
    incluye: "Caja original + Cable de carga USB",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/cornetas-1hora.jpeg"
  },
  {
    id: 13,
    nombre: "Bombillos Inteligentes Sengled",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Smart LED Wi-Fi Multicolor 60W eq. y versión Bluetooth compatible con Alexa",
    incluye: "Bombillo inteligente en caja original",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/bombillos-sengled.jpeg"
  },
  {
    id: 14,
    nombre: "Sup Game TV Box 4K",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Consola retro + Android TV Apps • Resolución 4K",
    incluye: "Estuche rígido + Controles inalámbricos + Cables",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/sup-game-tv-box.jpeg"
  },
  {
    id: 15,
    nombre: "Amazon Fire TV Stick 4K",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Versiones 4K Select (8GB), 4K y 4K Max (16GB Wi-Fi 6E)",
    incluye: "Fire TV Stick + Control remoto por voz Alexa + Accesorios",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/fire-tv-stick.jpeg"
  },
  {
    id: 16,
    nombre: "Amazon Alexa Echo Pop / Echo Dot",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Asistente inteligente con sonido nítido y control de hogar inteligente",
    incluye: "Altavoz Echo en caja sellada + Adaptador de corriente",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/amazon-alexa-echo.jpeg"
  },
  {
    id: 17,
    nombre: "Mini Cámara Wi-Fi A9 HD",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Cámara compacta inalámbrica HD con batería recargable y monitoreo móvil",
    incluye: "Cámara A9 + Base magnética + Cable USB",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/mini-camara-a9.jpeg"
  },
  {
    id: 18,
    nombre: "Cámara Inteligente EZVIZ BC2",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Smart Home Battery Camera inalámbrica • Visión nocturna y detección inteligente",
    incluye: "Cámara EZVIZ BC2 + Base magnética + Cable de carga",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/camara-ezviz-bc2.jpeg"
  },
  {
    id: 19,
    nombre: "Licuadora Portátil Recargable HM-03",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Capacidad 380ml • Cuchillas de acero inoxidable • Batería recargable",
    incluye: "Vaso licuadora portátil + Cable de carga USB",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/licuadora-portatil-hm03.jpeg"
  },
  {
    id: 20,
    nombre: "Repetidor / Router Wi-Fi 1200 Mbps",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Modelo U7AC1200RE • 4 antenas externas • Modo Repeater / Router / AP",
    incluye: "Repetidor Wi-Fi 1200 Mbps en caja original",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/repetidor-wifi-1200mbps.jpeg"
  },
  {
    id: 21,
    nombre: "Repetidor Wi-Fi Wireless-N",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Extensor de cobertura inalámbrica • Modo Repeater y Access Point",
    incluye: "Repetidor de pared + Cable de red + Manual",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/repetidor-wifi-wireless-n.jpeg"
  },
  {
    id: 22,
    nombre: "Router Gigabit Wi-Fi AC1200",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Modelo WS1300E • Doble banda (867 + 300 Mbps) • 4 antenas 5dBi • Puertos Gigabit",
    incluye: "Router AC1200 + Adaptador de corriente + Cable Ethernet",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/router-ac1200-gigabit.jpeg"
  },
  {
    id: 23,
    nombre: "Router Mercusys 300 Mbps (MW305R)",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Wireless N 300 Mbps • 3 antenas de 5dBi de alta ganancia",
    incluye: "Router Mercusys MW305R + Fuente de poder + Cable de red",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/router-mercusys-mw305r.jpeg"
  },
  {
    id: 24,
    nombre: "Router Mercusys Wi-Fi 6 AX1500 (MR62X)",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Tecnología Wi-Fi 6 hasta 1500 Mbps • 4 antenas • Compatible con EasyMesh",
    incluye: "Router Mercusys MR62X + Fuente de poder + Cable Ethernet",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/router-mercusys-ax1500.jpeg"
  },
  {
    id: 25,
    nombre: "Lámpara LED Recargable con Luz Solar",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Panel solar integrado • Encendido automático • Ideal para exteriores y escaleras",
    incluye: "Lámpara LED solar en caja original",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/lampara-led-solar.jpeg"
  },
  {
    id: 26,
    nombre: "Abridor de Latas Eléctrico Automático",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Apertura automática sin esfuerzo con un solo botón • Corte liso y seguro",
    incluye: "Abridor de latas electrónico en caja",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/abridor-latas-electrico.jpeg"
  },
  {
    id: 27,
    nombre: "Transmisor FM Bluetooth Car X1",
    categoria: "Accesorios",
    estado: "Nuevo",
    recienLlegado: true,
    precio: 0,
    bateria: null,
    specs: "Manos libres Bluetooth para carro • Pantalla LED • Doble puerto USB 5V/3.1A (12-24V)",
    incluye: "Transmisor FM Car X1 en caja original",
    garantia: "Garantía verificada por tienda",
    imagen: "assets/img/transmisor-fm-car-x1.jpeg"
  }
];

// ==========================================
// INVENTARIO DE REPUESTOS POR MODELO
// ==========================================
const REPUESTOS_IFOX = [
  {
    id: 101,
    modelo: "iPhone 13",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Módulo Cámara Trasera Dual iPhone 13",
    precio: 0,
    imagen: "assets/img/camara-trasera-iphone13.jpeg"
  },
  {
    id: 102,
    modelo: "iPhone 13",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Cámara Frontal + Módulo Face ID iPhone 13",
    precio: 0,
    imagen: "assets/img/camara-frontal-iphone13.jpeg"
  },
  {
    id: 103,
    modelo: "iPhone 13",
    tipo: "Altavoz",
    calidad: "Original Extraído",
    nombre: "Altavoz Inferior / Timbre iPhone 13",
    precio: 0,
    imagen: "assets/img/altavoz-iphone13.jpeg"
  },
  {
    id: 104,
    modelo: "iPhone 13",
    tipo: "Batería",
    calidad: "Certificada 100%",
    nombre: "Batería iPhone 13 (Alta Capacidad)",
    precio: 0,
    imagen: "assets/img/bateria-iphone13.jpeg"
  },
  {
    id: 105,
    modelo: "iPhone 14",
    tipo: "Flex",
    calidad: "Original Extraída",
    nombre: "Bobina de Carga Inalámbrica con Botones iPhone 14",
    precio: 0,
    imagen: "assets/img/bobina-botones-iphone14.jpeg"
  },
  {
    id: 106,
    modelo: "iPhone 13",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Flex de Carga iPhone 13",
    precio: 0,
    imagen: "assets/img/flex-carga-iphone13.jpeg"
  },
  {
    id: 107,
    modelo: "iPhone 13",
    tipo: "Sensor",
    calidad: "Original Extraído",
    nombre: "Sensor de Proximidad iPhone 13",
    precio: 0,
    imagen: "assets/img/sensor-proximidad-iphone13.jpeg"
  },
  {
    id: 108,
    modelo: "iPhone 13",
    tipo: "Antena",
    calidad: "Original Extraída",
    nombre: "Antena de Wi-Fi iPhone 13",
    precio: 0,
    imagen: "assets/img/antena-wifi-iphone13.jpeg"
  },
  {
    id: 109,
    modelo: "iPhone 13",
    tipo: "Flash",
    calidad: "Original Extraído",
    nombre: "Flash Trasero iPhone 13",
    precio: 0,
    imagen: "assets/img/flash-iphone13.jpeg"
  },
  {
    id: 110,
    modelo: "iPhone 13",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Flex de Antena Bluetooth y Micrófono Trasero iPhone 13",
    precio: 0,
    imagen: "assets/img/antena-bt-microfono-iphone13.jpeg"
  },
  {
    id: 111,
    modelo: "iPhone 13",
    tipo: "Altavoz",
    calidad: "Original Extraído",
    nombre: "Auricular Superior iPhone 13",
    precio: 0,
    imagen: "assets/img/auricular-iphone13.jpeg"
  },
  {
    id: 112,
    modelo: "iPhone 13",
    tipo: "Lector SIM",
    calidad: "Original Extraído",
    nombre: "Bandeja / Lector SIM iPhone 13",
    precio: 0,
    imagen: "assets/img/bandeja-sim-iphone13.jpeg"
  },
  {
    id: 113,
    modelo: "iPhone 13",
    tipo: "Vibrador",
    calidad: "Original Extraído",
    nombre: "Vibra col iPhone 13",
    precio: 0,
    imagen: "assets/img/vibra-col-iPhone 13.jpeg"
  },
  {
    id: 114,
    modelo: "iPhone 13",
    tipo: "Antena",
    calidad: "Original Extraída",
    nombre: "Antena GPS iPhone 13",
    precio: 0,
    imagen: "assets/img/antena-gps-iphone13.jpeg"
  },
  {
    id: 115,
    modelo: "iPhone 13 Pro",
    tipo: "Flash",
    calidad: "Original Extraído",
    nombre: "Flash Trasero iPhone 13 Pro",
    precio: 0,
    imagen: "assets/img/flash-iphone13pro.jpeg"
  },
  {
    id: 116,
    modelo: "iPhone 13 Pro",
    tipo: "Flex",
    calidad: "Original Extraída",
    nombre: "Bobina de Carga Inalámbrica con Botones iPhone 13 Pro",
    precio: 0,
    imagen: "assets/img/bobina-botones-iphone13pro.jpeg"
  },
  {
    id: 117,
    modelo: "iPhone 13 Pro",
    tipo: "Antena",
    calidad: "Original Extraída",
    nombre: "Antena de Wi-Fi iPhone 13 Pro",
    precio: 0,
    imagen: "assets/img/antena-wifi-iphone13pro.jpeg"
  },
  {
    id: 118,
    modelo: "iPhone 13 Pro",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Flex de Carga iPhone 13 Pro",
    precio: 0,
    imagen: "assets/img/flex-carga-iphone13pro.jpeg"
  },
  {
    id: 119,
    modelo: "iPhone 13 Pro",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Módulo de Cámara iPhone 13 Pro",
    precio: 0,
    imagen: "assets/img/camara-iphone13pro.jpeg"
  },
  {
    id: 120,
    modelo: "iPhone 13 Pro",
    tipo: "Altavoz",
    calidad: "Original Extraído",
    nombre: "Auricular Superior iPhone 13 Pro",
    precio: 0,
    imagen: "assets/img/auricular-iphone13pro.jpeg"
  },
  {
    id: 121,
    modelo: "iPhone 13 Pro",
    tipo: "Antena",
    calidad: "Original Extraída",
    nombre: "Antena Interna de Señal GPS / Wi-Fi iPhone 13 Pro",
    precio: 0,
    imagen: "assets/img/antena-gps-wifi-iphone13pro.jpeg"
  },
  {
    id: 122,
    modelo: "iPhone 13 Pro Max",
    tipo: "Batería",
    calidad: "Original Extraída",
    nombre: "Batería iPhone 13 Pro Max",
    precio: 0,
    imagen: "assets/img/bateria-iphone13promax.jpeg"
  },
  {
    id: 123,
    modelo: "iPhone 13 Pro Max",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Módulo de Cámara iPhone 13 Pro Max",
    precio: 0,
    imagen: "assets/img/camara-iphone13promax.jpeg"
  },
  {
    id: 124,
    modelo: "iPhone 13 Pro Max",
    tipo: "Altavoz",
    calidad: "Original Extraído",
    nombre: "Altavoz Inferior iPhone 13 Pro Max",
    precio: 0,
    imagen: "assets/img/altavoz-iphone13promax.jpeg"
  },
  {
    id: 125,
    modelo: "iPhone 13 Pro Max",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Cámara Frontal + Módulo Face ID iPhone 13 Pro Max",
    precio: 0,
    imagen: "assets/img/camara-frontal-iphone13promax.jpeg"
  },
  {
    id: 126,
    modelo: "iPhone 13 Pro Max",
    tipo: "Vibrador",
    calidad: "Original Extraído",
    nombre: "Vibra col / Taptic Engine iPhone 13 Pro Max",
    precio: 0,
    imagen: "assets/img/vibra-col-iphone13promax.jpeg"
  },
  {
    id: 127,
    modelo: "iPhone 13 Pro Max",
    tipo: "Antena",
    calidad: "Original Extraída",
    nombre: "Antena de Wi-Fi iPhone 13 Pro Max",
    precio: 0,
    imagen: "assets/img/antena-wifi-iphone13promax.jpeg"
  },
  {
    id: 128,
    modelo: "iPhone 15 Pro Max",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Flex de Carga iPhone 15 Pro Max",
    precio: 0,
    imagen: "assets/img/flex-carga-iphone15promax.jpeg"
  },
  {
    id: 129,
    modelo: "iPhone 14 Pro",
    tipo: "Batería",
    calidad: "Original Extraída",
    nombre: "Batería iPhone 14 Pro",
    precio: 0,
    imagen: "assets/img/bateria-iphone14pro.jpeg"
  },
  {
    id: 130,
    modelo: "iPhone 14 Pro",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Micrófono Ambiental iPhone 14 Pro",
    precio: 0,
    imagen: "assets/img/microfono-ambiental-iphone14pro.jpeg"
  },
  {
    id: 131,
    modelo: "iPhone 14 Pro",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Módulo Cámara Trasera Triple iPhone 14 Pro",
    precio: 0,
    imagen: "assets/img/camara-trasera-iphone14pro.jpeg"
  },
  {
    id: 132,
    modelo: "iPhone 14 Pro",
    tipo: "Flash",
    calidad: "Original Extraído",
    nombre: "Flash Trasero iPhone 14 Pro",
    precio: 0,
    imagen: "assets/img/flash-iphone14pro.jpeg"
  },
  {
    id: 133,
    modelo: "iPhone 14 Pro",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Flex de Carga iPhone 14 Pro",
    precio: 0,
    imagen: "assets/img/flex-carga-iphone14pro.jpeg"
  },
  {
    id: 134,
    modelo: "iPhone 14 Pro",
    tipo: "Flex",
    calidad: "Original Extraída",
    nombre: "Bobina de Carga Inalámbrica con Botones iPhone 14 Pro",
    precio: 0,
    imagen: "assets/img/bobina-botones-iphone14pro.jpeg"
  },
  {
    id: 135,
    modelo: "iPhone 14 Pro",
    tipo: "Antena",
    calidad: "Original Extraída",
    nombre: "Antena de Wi-Fi iPhone 14 Pro",
    precio: 0,
    imagen: "assets/img/antena-wifi-iphone14pro.jpeg"
  },
  {
    id: 136,
    modelo: "iPhone 14",
    tipo: "Lector SIM",
    calidad: "Original Extraído",
    nombre: "Porta Chip / Lector SIM iPhone 14",
    precio: 0,
    imagen: "assets/img/bandeja-sim-iphone14.jpeg"
  },
  {
    id: 137,
    modelo: "iPhone 14",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Módulo Cámara Trasera Dual iPhone 14",
    precio: 0,
    imagen: "assets/img/camara-trasera-iphone14.jpeg"
  },
  {
    id: 138,
    modelo: "iPhone 14",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Flex de Botones de Volumen / Encendido iPhone 14",
    precio: 0,
    imagen: "assets/img/botones-iphone14.jpeg"
  },
  {
    id: 139,
    modelo: "iPhone 14",
    tipo: "Batería",
    calidad: "Original Extraída",
    nombre: "Batería iPhone 14",
    precio: 0,
    imagen: "assets/img/bateria-iphone14.jpeg"
  },
  {
    id: 140,
    modelo: "iPhone 14",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Flex de Carga iPhone 14",
    precio: 0,
    imagen: "assets/img/flex-carga-iphone14.jpeg"
  },
  {
    id: 141,
    modelo: "iPhone 14",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Cámara Frontal + Módulo Face ID iPhone 14",
    precio: 0,
    imagen: "assets/img/camara-frontal-iphone14.jpeg"
  },
  {
    id: 142,
    modelo: "iPhone 14",
    tipo: "Sensor",
    calidad: "Original Extraído",
    nombre: "Sensor de Proximidad iPhone 14",
    precio: 0,
    imagen: "assets/img/sensor-proximidad-iphone14.jpeg"
  },
  {
    id: 143,
    modelo: "iPhone 14",
    tipo: "Vibrador",
    calidad: "Original Extraído",
    nombre: "Vibra col / Taptic Engine iPhone 14",
    precio: 0,
    imagen: "assets/img/vibra-col-iphone14.jpeg"
  },
  {
    id: 144,
    modelo: "iPhone 14",
    tipo: "Altavoz",
    calidad: "Original Extraído",
    nombre: "Altavoz Superior / Auricular iPhone 14",
    precio: 0,
    imagen: "assets/img/auricular-iphone14.jpeg"
  },
  {
    id: 145,
    modelo: "iPhone 14",
    tipo: "Altavoz",
    calidad: "Original Extraído",
    nombre: "Altavoz Inferior / Timbre iPhone 14",
    precio: 0,
    imagen: "assets/img/altavoz-iphone14.jpeg"
  },
  {
    id: 146,
    modelo: "iPhone 16e",
    tipo: "Sensor",
    calidad: "Original Extraído",
    nombre: "Sensor de Proximidad iPhone 16e",
    precio: 0,
    imagen: "assets/img/sensor-proximidad-iphone16e.jpeg"
  },
  {
    id: 147,
    modelo: "iPhone 16e",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Cámara Frontal iPhone 16e",
    precio: 0,
    imagen: "assets/img/camara-frontal-iphone16e.jpeg"
  },
  {
    id: 148,
    modelo: "iPhone 16e",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Cámara Trasera iPhone 16e",
    precio: 0,
    imagen: "assets/img/camara-trasera-iphone16e.jpeg"
  },
  {
    id: 149,
    modelo: "iPhone 16e",
    tipo: "Carcasa",
    calidad: "Original Extraído",
    nombre: "Housing / Chasis Trasero iPhone 16e",
    precio: 0,
    imagen: "assets/img/housing-iphone16e.jpeg"
  },
  {
    id: 150,
    modelo: "iPhone 16 Pro Max",
    tipo: "Sensor",
    calidad: "Original Extraído",
    nombre: "Sensor de Proximidad iPhone 16 Pro Max",
    precio: 0,
    imagen: "assets/img/sensor-proximidad-iphone16promax.jpeg"
  },
  {
    id: 151,
    modelo: "iPhone 16 Pro Max",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Cámara Frontal + Módulo Face ID iPhone 16 Pro Max",
    precio: 0,
    imagen: "assets/img/camara-frontal-iphone16promax.jpeg"
  },
  {
    id: 152,
    modelo: "iPhone 16 Pro Max",
    tipo: "Sensor",
    calidad: "Original Extraído",
    nombre: "Sensor LiDAR iPhone 16 Pro Max",
    precio: 0,
    imagen: "assets/img/lidar-iphone16promax.jpeg"
  },
  {
    id: 153,
    modelo: "iPhone 16 Pro Max",
    tipo: "Altavoz",
    calidad: "Original Extraído",
    nombre: "Altavoz Inferior iPhone 16 Pro Max",
    precio: 0,
    imagen: "assets/img/altavoz-iphone16promax.jpeg"
  },
  {
    id: 154,
    modelo: "iPhone 16 Pro Max",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Módulo Cámara Trasera Triple iPhone 16 Pro Max",
    precio: 0,
    imagen: "assets/img/camara-trasera-iphone16promax.jpeg"
  },
  {
    id: 155,
    modelo: "iPhone 14 Pro Max",
    tipo: "Flex",
    calidad: "Original Extraída",
    nombre: "Bobina de Carga Inalámbrica con Botones iPhone 14 Pro Max",
    precio: 0,
    imagen: "assets/img/bobina-botones-iphone14promax.jpeg"
  },
  {
    id: 156,
    modelo: "iPhone 14 Pro Max",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Cámara Frontal + Módulo Face ID iPhone 14 Pro Max",
    precio: 0,
    imagen: "assets/img/camara-frontal-iphone14promax.jpeg"
  },
  {
    id: 157,
    modelo: "iPhone 14 Pro Max",
    tipo: "Batería",
    calidad: "Original Extraída",
    nombre: "Batería iPhone 14 Pro Max",
    precio: 0,
    imagen: "assets/img/bateria-iphone14promax.jpeg"
  },
  {
    id: 158,
    modelo: "iPhone 14 Pro Max",
    tipo: "Flex",
    calidad: "Original Extraído",
    nombre: "Flex de Carga iPhone 14 Pro Max",
    precio: 0,
    imagen: "assets/img/flex-carga-iphone14promax.jpeg"
  },
  {
    id: 159,
    modelo: "iPhone 14 Pro Max",
    tipo: "Altavoz",
    calidad: "Original Extraído",
    nombre: "Altavoz Inferior / Bocina iPhone 14 Pro Max",
    precio: 0,
    imagen: "assets/img/altavoz-iphone14promax.jpeg"
  },
  {
    id: 160,
    modelo: "iPhone 14 Pro Max",
    tipo: "Cámara",
    calidad: "Original Extraída",
    nombre: "Módulo Cámara Trasera Triple iPhone 14 Pro Max",
    precio: 0,
    imagen: "assets/img/camara-trasera-iphone14promax.jpeg"
  }
];

// ==========================================
// INVENTARIO DE FORROS POR MODELO Y COLOR
// ==========================================
const COLORES_SILICONE_BASE = [
  { nombre: "Negro", hex: "#111827" },
  { nombre: "Azul Marino", hex: "#1e3a8a" },
  { nombre: "Azul Rey", hex: "#1d4ed8" },
  { nombre: "Azul Gris", hex: "#94a3b8" },
  { nombre: "Verde Menta", hex: "#a7f3d0" },
  { nombre: "Morado", hex: "#a855f7" },
  { nombre: "Rosa Pastel", hex: "#f9a8d4" },
  { nombre: "Amarillo Neón", hex: "#bef264" },
  { nombre: "Blanco / Arena", hex: "#f5f5f4" }
];

function coloresSilicone(nombrePrincipal, hexPrincipal) {
  const resto = COLORES_SILICONE_BASE.filter(
    c => c.nombre.toLowerCase() !== nombrePrincipal.toLowerCase()
  );
  return [{ nombre: nombrePrincipal, hex: hexPrincipal }, ...resto];
}

const FORROS_IFOX = [
  // --- IPHONE ---
  {
    id: 359,
    marca: "iPhone",
    modelo: "iPhone 11",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-11-silicone-verde.jpeg",
    colores: coloresSilicone("Verde Bosque", "#166534")
  },
  {
    id: 360,
    marca: "iPhone",
    modelo: "iPhone 11",
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-11-space-negro.jpeg",
    colores: [
      { nombre: "Negro / Humo", hex: "#1e293b", imagen: "assets/img/forro-iphone-11-space-negro.jpeg" }
    ]
  },
  {
    id: 361,
    marca: "iPhone",
    modelo: "iPhone 11 Pro",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-11-pro-silicone-naranja.jpeg",
    colores: coloresSilicone("Naranja", "#f97316")
  },
  {
    id: 362,
    marca: "iPhone",
    modelo: "iPhone 12",
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-12-space-morado.jpeg",
    colores: [
      { nombre: "Morado", hex: "#7e22ce", imagen: "assets/img/forro-iphone-12-space-morado.jpeg" },
      { nombre: "Rosa Pastel", hex: "#f472b6", imagen: "assets/img/forro-iphone-12-space-rosa.jpeg" }
    ]
  },
  {
    id: 363,
    marca: "iPhone",
    modelo: "iPhone 12 Pro Max",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-12-pro-max-silicone-azul-cielo.jpeg",
    colores: coloresSilicone("Azul Cielo", "#38bdf8")
  },
  {
    id: 301,
    marca: "iPhone",
    modelo: "iPhone 13",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-13-silicone-amarillo-neon.jpeg",
    colores: [
      { nombre: "Amarillo Neón", hex: "#bef264", imagen: "assets/img/forro-iphone-13-silicone-amarillo-neon.jpeg" },
      { nombre: "Verde Lima", hex: "#84cc16", imagen: "assets/img/forro-iphone-13-silicone-verde-lima.jpeg" },
      ...COLORES_SILICONE_BASE.filter(c => c.nombre !== "Amarillo Neón")
    ]
  },
  {
    id: 364,
    marca: "iPhone",
    modelo: "iPhone 13",
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-13-space-turquesa.jpeg",
    colores: [
      { nombre: "Turquesa", hex: "#14b8a6", imagen: "assets/img/forro-iphone-13-space-turquesa.jpeg" }
    ]
  },
  {
    id: 365,
    marca: "iPhone",
    modelo: "iPhone 13",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-iphone-13-bumper-azul.jpeg",
    colores: [
      { nombre: "Borde Azul", hex: "#1d4ed8", imagen: "assets/img/forro-iphone-13-bumper-azul.jpeg" }
    ]
  },
  {
    id: 366,
    marca: "iPhone",
    modelo: "iPhone 13 / iPhone 14",
    modelos: ["iPhone 13", "iPhone 14"],
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-13-14-space-naranja.jpeg",
    colores: [
      { nombre: "Naranja", hex: "#f97316", imagen: "assets/img/forro-iphone-13-14-space-naranja.jpeg" }
    ]
  },
  {
    id: 367,
    marca: "iPhone",
    modelo: "iPhone 13 / iPhone 14",
    modelos: ["iPhone 13", "iPhone 14"],
    estilo: "MagSafe con Agarre / Soporte",
    imagen: "assets/img/forro-iphone-13-14-magsafe-strap-transparente.jpeg",
    colores: [
      { nombre: "Transparente / Negro", hex: "#1e293b", imagen: "assets/img/forro-iphone-13-14-magsafe-strap-transparente.jpeg" }
    ]
  },
  {
    id: 302,
    marca: "iPhone",
    modelo: "iPhone 13 Pro",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-13-pro-silicone-rosa.jpeg",
    colores: coloresSilicone("Rosa Pastel", "#f9a8d4")
  },
  {
    id: 368,
    marca: "iPhone",
    modelo: "iPhone 13 Pro",
    estilo: "Tarjetero Transparente",
    imagen: "assets/img/forro-iphone-13-pro-tarjetero-negro.jpeg",
    colores: [
      { nombre: "Aro Negro", hex: "#111827", imagen: "assets/img/forro-iphone-13-pro-tarjetero-negro.jpeg" }
    ]
  },
  {
    id: 303,
    marca: "iPhone",
    modelo: "iPhone 13 Pro Max",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-13-pro-max-silicone-blanco.jpeg",
    colores: coloresSilicone("Blanco / Arena", "#f8fafc")
  },
  {
    id: 369,
    marca: "iPhone",
    modelo: "iPhone 13 Pro Max",
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-13-pro-max-space-vino.jpeg",
    colores: [
      { nombre: "Vino / Rosa", hex: "#881337", imagen: "assets/img/forro-iphone-13-pro-max-space-vino.jpeg" }
    ]
  },
  {
    id: 370,
    marca: "iPhone",
    modelo: "iPhone 13 Pro Max",
    estilo: "Tarjetero Transparente",
    imagen: "assets/img/forro-iphone-13-pro-max-tarjetero-blanco.jpeg",
    colores: [
      { nombre: "Aro Blanco", hex: "#f8fafc", imagen: "assets/img/forro-iphone-13-pro-max-tarjetero-blanco.jpeg" }
    ]
  },
  {
    id: 304,
    marca: "iPhone",
    modelo: "iPhone 14",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-iphone-14-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0" }
    ]
  },
  {
    id: 371,
    marca: "iPhone",
    modelo: "iPhone 14",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-14-magsafe-mate-celeste.jpeg",
    colores: [
      { nombre: "Celeste / Menta", hex: "#99f6e4", imagen: "assets/img/forro-iphone-14-magsafe-mate-celeste.jpeg" }
    ]
  },
  {
    id: 305,
    marca: "iPhone",
    modelo: "iPhone 14",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-14-glitter-oro-rosa.jpeg",
    colores: [
      { nombre: "Glitter Oro Rosa", hex: "#d4a373" },
      { nombre: "Glitter Plata", hex: "#cbd5e1" }
    ]
  },
  {
    id: 306,
    marca: "iPhone",
    modelo: "iPhone 14 Plus",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-iphone-14-plus.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0" }
    ]
  },
  {
    id: 307,
    marca: "iPhone",
    modelo: "iPhone 14 Pro",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-14-pro-silicone-gris-azul.jpeg",
    colores: coloresSilicone("Azul Gris", "#475569")
  },
  {
    id: 308,
    marca: "iPhone",
    modelo: "iPhone 14 Pro",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-iphone-14-pro.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0" }
    ]
  },
  {
    id: 372,
    marca: "iPhone",
    modelo: "iPhone 14 Pro",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-iphone-14-pro-bumper-negro.jpeg",
    colores: [
      { nombre: "Borde Negro", hex: "#111827", imagen: "assets/img/forro-iphone-14-pro-bumper-negro.jpeg" }
    ]
  },
  {
    id: 373,
    marca: "iPhone",
    modelo: "iPhone 14 Pro",
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-14-pro-space-coral.jpeg",
    colores: [
      { nombre: "Coral / Rojo", hex: "#e11d48", imagen: "assets/img/forro-iphone-14-pro-space-coral.jpeg" }
    ]
  },
  {
    id: 374,
    marca: "iPhone",
    modelo: "iPhone 14 Pro",
    estilo: "Tarjetero Transparente",
    imagen: "assets/img/forro-iphone-14-pro-tarjetero-lila.jpeg",
    colores: [
      { nombre: "Aro Lila", hex: "#a855f7", imagen: "assets/img/forro-iphone-14-pro-tarjetero-lila.jpeg" }
    ]
  },
  {
    id: 375,
    marca: "iPhone",
    modelo: "iPhone 14 Pro",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-14-pro-magsafe-mate-azul-marino.jpeg",
    colores: [
      { nombre: "Azul Marino", hex: "#1e3a8a", imagen: "assets/img/forro-iphone-14-pro-magsafe-mate-azul-marino.jpeg" }
    ]
  },
  {
    id: 309,
    marca: "iPhone",
    modelo: "iPhone 14 Pro",
    estilo: "MagSafe Aro Metálico",
    imagen: "assets/img/forro-iphone-14-pro-magnetic.jpeg",
    colores: [
      { nombre: "MagSafe Morado Metálico", hex: "#581c87" },
      { nombre: "MagSafe Negro", hex: "#111827" }
    ]
  },
  {
    id: 310,
    marca: "iPhone",
    modelo: "iPhone 14 Pro",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-14-pro-glitter-oro-rosa.jpeg",
    colores: [
      { nombre: "Glitter Oro Rosa", hex: "#d4a373" },
      { nombre: "Glitter Plata", hex: "#cbd5e1" }
    ]
  },
  {
    id: 311,
    marca: "iPhone",
    modelo: "iPhone 14 Pro Max",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-14-pro-max-silicone-morado.jpeg",
    colores: coloresSilicone("Morado", "#a855f7")
  },
  {
    id: 312,
    marca: "iPhone",
    modelo: "iPhone 14 Pro Max",
    estilo: "Translúcido Borde Color",
    imagen: "assets/img/forro-iphone-14-pro-max-morado.jpeg",
    colores: [
      { nombre: "Morado Mate", hex: "#7c3aed", imagen: "assets/img/forro-iphone-14-pro-max-morado.jpeg" },
      { nombre: "Transparente Borde Azul", hex: "#1d4ed8", imagen: "assets/img/forro-iphone-14-pro-max-bumper-azul.jpeg" }
    ]
  },
  {
    id: 376,
    marca: "iPhone",
    modelo: "iPhone 14 Pro Max",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-14-pro-max-magsafe-mate-verde.jpeg",
    colores: [
      { nombre: "Verde Bosque", hex: "#15803d", imagen: "assets/img/forro-iphone-14-pro-max-magsafe-mate-verde.jpeg" }
    ]
  },
  {
    id: 313,
    marca: "iPhone",
    modelo: "iPhone 15",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-15-silicone-arena.jpeg",
    colores: coloresSilicone("Blanco / Arena", "#f5f5f4")
  },
  {
    id: 377,
    marca: "iPhone",
    modelo: "iPhone 15",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-15-magsafe-mate-azul.jpeg",
    colores: [
      { nombre: "Azul", hex: "#3b82f6", imagen: "assets/img/forro-iphone-15-magsafe-mate-azul.jpeg" }
    ]
  },
  {
    id: 314,
    marca: "iPhone",
    modelo: "iPhone 15",
    estilo: "MagSafe Aro Metálico",
    imagen: "assets/img/forro-iphone-15-magnetic.jpeg",
    colores: [
      { nombre: "MagSafe Morado Metálico", hex: "#581c87" },
      { nombre: "MagSafe Negro", hex: "#111827" }
    ]
  },
  {
    id: 378,
    marca: "iPhone",
    modelo: "iPhone 15",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-15-glitter-anillo-plata.jpeg",
    colores: [
      { nombre: "Glitter Plata", hex: "#cbd5e1", imagen: "assets/img/forro-iphone-15-glitter-anillo-plata.jpeg" }
    ]
  },
  {
    id: 315,
    marca: "iPhone",
    modelo: "iPhone 15 Pro",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-15-pro-silicone-azul.jpeg",
    colores: coloresSilicone("Azul Rey", "#1d4ed8")
  },
  {
    id: 379,
    marca: "iPhone",
    modelo: "iPhone 15 Pro",
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-15-pro-space-fucsia.jpeg",
    colores: [
      { nombre: "Fucsia", hex: "#db2777", imagen: "assets/img/forro-iphone-15-pro-space-fucsia.jpeg" }
    ]
  },
  {
    id: 380,
    marca: "iPhone",
    modelo: "iPhone 15 Pro",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-15-pro-magsafe-mate-verde.jpeg",
    colores: [
      { nombre: "Verde Bosque", hex: "#15803d", imagen: "assets/img/forro-iphone-15-pro-magsafe-mate-verde.jpeg" }
    ]
  },
  {
    id: 381,
    marca: "iPhone",
    modelo: "iPhone 15 Pro",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-15-pro-glitter-anillo-negro.jpeg",
    colores: [
      { nombre: "Glitter Negro", hex: "#111827", imagen: "assets/img/forro-iphone-15-pro-glitter-anillo-negro.jpeg" }
    ]
  },
  {
    id: 316,
    marca: "iPhone",
    modelo: "iPhone 15 Pro Max",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-15-pro-max-silicone-menta.jpeg",
    colores: coloresSilicone("Verde Menta", "#bbf7d0")
  },
  {
    id: 382,
    marca: "iPhone",
    modelo: "iPhone 15 Pro Max",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-15-pro-max-magsafe-mate-verde.jpeg",
    colores: [
      { nombre: "Verde Salvia", hex: "#4d7c6f", imagen: "assets/img/forro-iphone-15-pro-max-magsafe-mate-verde.jpeg" }
    ]
  },
  {
    id: 317,
    marca: "iPhone",
    modelo: "iPhone 15 Pro Max",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-15-pro-max-glitter-anillo-plata.jpeg",
    colores: [
      { nombre: "Glitter Plata (Anillo Gris)", hex: "#94a3b8", imagen: "assets/img/forro-iphone-15-pro-max-glitter-anillo-plata.jpeg" },
      { nombre: "Glitter Plata", hex: "#cbd5e1", imagen: "assets/img/forro-iphone-15-pro-max-glitter-plata.jpeg" }
    ]
  },
  {
    id: 318,
    marca: "iPhone",
    modelo: "iPhone 16",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-16-silicone-azul-gris.jpeg",
    colores: coloresSilicone("Azul Gris", "#cbd5e1")
  },
  {
    id: 319,
    marca: "iPhone",
    modelo: "iPhone 16",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-16-magsafe-rosa.jpeg",
    colores: [
      { nombre: "Rosa MagSafe", hex: "#f472b6" }
    ]
  },
  {
    id: 383,
    marca: "iPhone",
    modelo: "iPhone 16",
    estilo: "MagSafe Translúcido Tech",
    imagen: "assets/img/forro-iphone-16-magsafe-verde.jpeg",
    colores: [
      { nombre: "Verde Neón / Bosque", hex: "#65a30d", imagen: "assets/img/forro-iphone-16-magsafe-verde.jpeg" }
    ]
  },
  {
    id: 320,
    marca: "iPhone",
    modelo: "iPhone 16",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-16-glitter-anillo-plata.jpeg",
    colores: [
      { nombre: "Glitter Plata (Anillo Gris)", hex: "#94a3b8", imagen: "assets/img/forro-iphone-16-glitter-anillo-plata.jpeg" },
      { nombre: "Glitter Plata", hex: "#cbd5e1", imagen: "assets/img/forro-iphone-16-glitter-plata.jpeg" }
    ]
  },
  {
    id: 321,
    marca: "iPhone",
    modelo: "iPhone 16 Pro",
    estilo: "Silicone Case",
    imagen: "assets/img/forro-iphone-16-pro-silicone-negro.jpeg",
    colores: coloresSilicone("Negro", "#111827")
  },
  {
    id: 384,
    marca: "iPhone",
    modelo: "iPhone 16 Pro",
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-16-pro-space-turquesa.jpeg",
    colores: [
      { nombre: "Turquesa / Menta", hex: "#14b8a6", imagen: "assets/img/forro-iphone-16-pro-space-turquesa.jpeg" }
    ]
  },
  {
    id: 322,
    marca: "iPhone",
    modelo: "iPhone 16 Pro",
    estilo: "MagSafe con Soporte",
    imagen: "assets/img/forro-iphone-16-pro-soporte-blanco.jpeg",
    colores: [
      { nombre: "Translúcido Blanco", hex: "#f8fafc", imagen: "assets/img/forro-iphone-16-pro-soporte-blanco.jpeg" },
      { nombre: "Humo con Agarre Negro", hex: "#334155", imagen: "assets/img/forro-iphone-16-pro-magsafe-strap-humo.jpeg" }
    ]
  },
  {
    id: 323,
    marca: "iPhone",
    modelo: "iPhone 16 Pro",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-16-pro-glitter-plata.jpeg",
    colores: [
      { nombre: "Glitter Plata", hex: "#cbd5e1" }
    ]
  },
  {
    id: 324,
    marca: "iPhone",
    modelo: "iPhone 16 Pro Max",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-iphone-16-pro-max-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0", imagen: "assets/img/forro-iphone-16-pro-max-transparente.jpeg" },
      { nombre: "Borde Azul", hex: "#1d4ed8", imagen: "assets/img/forro-iphone-16-pro-max-bumper-azul.jpeg" },
      { nombre: "Borde Negro", hex: "#111827", imagen: "assets/img/forro-iphone-16-pro-max-bumper-negro.jpeg" }
    ]
  },
  {
    id: 385,
    marca: "iPhone",
    modelo: "iPhone 16 Pro Max",
    estilo: "Space Collection 2 en 1",
    imagen: "assets/img/forro-iphone-16-pro-max-space-azul.jpeg",
    colores: [
      { nombre: "Azul Cielo", hex: "#38bdf8", imagen: "assets/img/forro-iphone-16-pro-max-space-azul.jpeg" }
    ]
  },
  {
    id: 386,
    marca: "iPhone",
    modelo: "iPhone 16 Pro Max",
    estilo: "MagSafe Translúcido Tech",
    imagen: "assets/img/forro-iphone-16-pro-max-magsafe-azul.jpeg",
    colores: [
      { nombre: "Azul", hex: "#2563eb", imagen: "assets/img/forro-iphone-16-pro-max-magsafe-azul.jpeg" },
      { nombre: "Morado", hex: "#7e22ce", imagen: "assets/img/forro-iphone-16-pro-max-magsafe-morado.jpeg" },
      { nombre: "Tornasol", hex: "#67e8f9", imagen: "assets/img/forro-iphone-16-pro-max-magsafe-tornasol.jpeg" }
    ]
  },
  {
    id: 387,
    marca: "iPhone",
    modelo: "iPhone 16 Pro Max",
    estilo: "MagSafe Mate Uso Rudo",
    imagen: "assets/img/forro-iphone-16-pro-max-magsafe-rugged-azul.jpeg",
    colores: [
      { nombre: "Azul Marino", hex: "#1e3a8a", imagen: "assets/img/forro-iphone-16-pro-max-magsafe-rugged-azul.jpeg" }
    ]
  },
  {
    id: 325,
    marca: "iPhone",
    modelo: "iPhone 16 Pro Max",
    estilo: "Tarjetero Transparente",
    imagen: "assets/img/forro-iphone-16-pro-max-tarjetero.jpeg",
    colores: [
      { nombre: "Transparente Borde Blanco", hex: "#f8fafc" }
    ]
  },
  {
    id: 326,
    marca: "iPhone",
    modelo: "iPhone 16 Pro Max",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-16-pro-max-glitter-plata.jpeg",
    colores: [
      { nombre: "Glitter Plata", hex: "#cbd5e1" }
    ]
  },
  {
    id: 327,
    marca: "iPhone",
    modelo: "iPhone 17 Pro",
    estilo: "MagSafe Aro Metálico",
    imagen: "assets/img/forro-iphone-17-pro-magnetic.jpeg",
    colores: [
      { nombre: "MagSafe Cobrizo / Dorado", hex: "#b45309" }
    ]
  },
  {
    id: 328,
    marca: "iPhone",
    modelo: "iPhone 17 Pro",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-17-pro-magsafe-morado.jpeg",
    colores: [
      { nombre: "Morado Mate", hex: "#7e22ce" }
    ]
  },
  {
    id: 388,
    marca: "iPhone",
    modelo: "iPhone 17 Pro",
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-17-pro-glitter-anillo-negro.jpeg",
    colores: [
      { nombre: "Glitter Negro", hex: "#111827", imagen: "assets/img/forro-iphone-17-pro-glitter-anillo-negro.jpeg" }
    ]
  },
  {
    id: 329,
    marca: "iPhone",
    modelo: "iPhone 17 Pro Max / 18 Pro Max",
    modelos: ["iPhone 17 Pro Max", "iPhone 18 Pro Max"],
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-iphone-17-pro-max-magsafe-verde.jpeg",
    colores: [
      { nombre: "Verde Bosque Mate", hex: "#15803d" }
    ]
  },
  {
    id: 330,
    marca: "iPhone",
    modelo: "iPhone 17 Pro Max / 18 Pro Max",
    modelos: ["iPhone 17 Pro Max", "iPhone 18 Pro Max"],
    estilo: "MagSafe con Soporte",
    imagen: "assets/img/forro-iphone-17-pro-max-soporte-naranja.jpeg",
    colores: [
      { nombre: "Translúcido Naranja", hex: "#f97316" }
    ]
  },
  {
    id: 331,
    marca: "iPhone",
    modelo: "iPhone 17 Pro Max / 18 Pro Max",
    modelos: ["iPhone 17 Pro Max", "iPhone 18 Pro Max"],
    estilo: "Tarjetero Transparente",
    imagen: "assets/img/forro-iphone-17-pro-max-tarjetero.jpeg",
    colores: [
      { nombre: "Transparente", hex: "#e2e8f0" }
    ]
  },
  {
    id: 389,
    marca: "iPhone",
    modelo: "iPhone 17 Pro Max / 18 Pro Max",
    modelos: ["iPhone 17 Pro Max", "iPhone 18 Pro Max"],
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-iphone-17-pro-max-bumper-blanco.jpeg",
    colores: [
      { nombre: "Borde Blanco", hex: "#f8fafc", imagen: "assets/img/forro-iphone-17-pro-max-bumper-blanco.jpeg" }
    ]
  },
  {
    id: 390,
    marca: "iPhone",
    modelo: "iPhone 17 Pro Max / 18 Pro Max",
    modelos: ["iPhone 17 Pro Max", "iPhone 18 Pro Max"],
    estilo: "Glitter con Anillo Soporte",
    imagen: "assets/img/forro-iphone-17-pro-max-glitter-anillo-dorado.jpeg",
    colores: [
      { nombre: "Glitter Dorado", hex: "#d4a373", imagen: "assets/img/forro-iphone-17-pro-max-glitter-anillo-dorado.jpeg" }
    ]
  },

  // --- SAMSUNG ---
  {
    id: 332,
    marca: "Samsung",
    modelo: "Samsung Galaxy S22",
    estilo: "Transparente Degradado",
    imagen: "assets/img/forro-samsung-s22.jpeg",
    colores: [
      { nombre: "Degradado Morado", hex: "#7e22ce" }
    ]
  },
  {
    id: 333,
    marca: "Samsung",
    modelo: "Samsung Galaxy S22 Ultra",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-samsung-s22-ultra.jpeg",
    colores: [
      { nombre: "Borde Morado", hex: "#7c3aed" }
    ]
  },
  {
    id: 391,
    marca: "Samsung",
    modelo: "Samsung Galaxy S23",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-s23-silicone-azul-rey.jpeg",
    colores: [
      { nombre: "Azul Rey", hex: "#1d4ed8", imagen: "assets/img/forro-samsung-s23-silicone-azul-rey.jpeg" }
    ]
  },
  {
    id: 334,
    marca: "Samsung",
    modelo: "Samsung Galaxy S23 Ultra 5G",
    estilo: "Transparente Degradado",
    imagen: "assets/img/forro-samsung-s23-ultra.jpeg",
    colores: [
      { nombre: "Degradado Verde", hex: "#16a34a" }
    ]
  },
  {
    id: 392,
    marca: "Samsung",
    modelo: "Samsung Galaxy S23 Ultra 5G",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-s23-ultra-silicone-lila.jpeg",
    colores: [
      { nombre: "Lila", hex: "#c084fc", imagen: "assets/img/forro-samsung-s23-ultra-silicone-lila.jpeg" }
    ]
  },
  {
    id: 335,
    marca: "Samsung",
    modelo: "Samsung Galaxy S24 Ultra",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-samsung-s24-ultra.jpeg",
    colores: [
      { nombre: "Borde Morado", hex: "#8b5cf6" }
    ]
  },
  {
    id: 393,
    marca: "Samsung",
    modelo: "Samsung Galaxy S24 Ultra",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-s24-ultra-silicone-blanco.jpeg",
    colores: [
      { nombre: "Blanco Hielo", hex: "#f8fafc", imagen: "assets/img/forro-samsung-s24-ultra-silicone-blanco.jpeg" }
    ]
  },
  {
    id: 394,
    marca: "Samsung",
    modelo: "Samsung Galaxy S25",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-s25-silicone-negro.jpeg",
    colores: [
      { nombre: "Negro", hex: "#111827", imagen: "assets/img/forro-samsung-s25-silicone-negro.jpeg" }
    ]
  },
  {
    id: 336,
    marca: "Samsung",
    modelo: "Samsung Galaxy S25 Ultra",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-samsung-s25-ultra.jpeg",
    colores: [
      { nombre: "Vinotinto MagSafe", hex: "#7f1d1d", imagen: "assets/img/forro-samsung-s25-ultra.jpeg" },
      { nombre: "Azul Marino MagSafe", hex: "#1e3a8a", imagen: "assets/img/forro-samsung-s25-ultra-magsafe-azul.jpeg" }
    ]
  },
  {
    id: 395,
    marca: "Samsung",
    modelo: "Samsung Galaxy S25 Ultra",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-s25-ultra-silicone-gris.jpeg",
    colores: [
      { nombre: "Gris Hielo", hex: "#cbd5e1", imagen: "assets/img/forro-samsung-s25-ultra-silicone-gris.jpeg" }
    ]
  },
  {
    id: 396,
    marca: "Samsung",
    modelo: "Samsung Galaxy S26 Ultra",
    estilo: "Mate Antihuellas",
    imagen: "assets/img/forro-samsung-s26-ultra-negro.jpeg",
    colores: [
      { nombre: "Negro Mate", hex: "#111827", imagen: "assets/img/forro-samsung-s26-ultra-negro.jpeg" }
    ]
  },
  {
    id: 397,
    marca: "Samsung",
    modelo: "Samsung Galaxy A05",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a05-silicone-negro.jpeg",
    colores: [
      { nombre: "Negro", hex: "#111827", imagen: "assets/img/forro-samsung-a05-silicone-negro.jpeg" }
    ]
  },
  {
    id: 398,
    marca: "Samsung",
    modelo: "Samsung Galaxy A06",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-samsung-a06-borde-azul.jpeg",
    colores: [
      { nombre: "Borde Azul", hex: "#2563eb", imagen: "assets/img/forro-samsung-a06-borde-azul.jpeg" }
    ]
  },
  {
    id: 337,
    marca: "Samsung",
    modelo: "Samsung Galaxy A07",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-samsung-a07.jpeg",
    colores: [
      { nombre: "Transparente", hex: "#e2e8f0" }
    ]
  },
  {
    id: 399,
    marca: "Samsung",
    modelo: "Samsung Galaxy A07",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a07-silicone-azul-marino.jpeg",
    colores: [
      { nombre: "Azul Marino", hex: "#1e3a8a", imagen: "assets/img/forro-samsung-a07-silicone-azul-marino.jpeg" },
      { nombre: "Rojo", hex: "#dc2626", imagen: "assets/img/forro-samsung-a07-silicone-rojo.jpeg" }
    ]
  },
  {
    id: 338,
    marca: "Samsung",
    modelo: "Samsung Galaxy A12",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-samsung-a12.jpeg",
    colores: [
      { nombre: "Borde Fucsia", hex: "#db2777" }
    ]
  },
  {
    id: 339,
    marca: "Samsung",
    modelo: "Samsung Galaxy A13 4G",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-samsung-a13-4g-azul.jpeg",
    colores: [
      { nombre: "Borde Azul", hex: "#2563eb" },
      { nombre: "Borde Humo / Gris", hex: "#475569" }
    ]
  },
  {
    id: 400,
    marca: "Samsung",
    modelo: "Samsung Galaxy A15",
    estilo: "MagSafe Translúcido Tech",
    imagen: "assets/img/forro-samsung-a15-magsafe-rosa.jpeg",
    colores: [
      { nombre: "Rosa", hex: "#f472b6", imagen: "assets/img/forro-samsung-a15-magsafe-rosa.jpeg" }
    ]
  },
  {
    id: 401,
    marca: "Samsung",
    modelo: "Samsung Galaxy A17",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a17-silicone-negro.jpeg",
    colores: [
      { nombre: "Negro", hex: "#111827", imagen: "assets/img/forro-samsung-a17-silicone-negro.jpeg" }
    ]
  },
  {
    id: 402,
    marca: "Samsung",
    modelo: "Samsung Galaxy A20 / A30 / A50",
    modelos: ["Samsung Galaxy A20", "Samsung Galaxy A30", "Samsung Galaxy A50"],
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-samsung-a20-a30-a50-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0", imagen: "assets/img/forro-samsung-a20-a30-a50-transparente.jpeg" }
    ]
  },
  {
    id: 340,
    marca: "Samsung",
    modelo: "Samsung Galaxy A21s",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-samsung-a21s.jpeg",
    colores: [
      { nombre: "Borde Azul", hex: "#2563eb" }
    ]
  },
  {
    id: 403,
    marca: "Samsung",
    modelo: "Samsung Galaxy A22 5G",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a22-5g-silicone-blanco.jpeg",
    colores: [
      { nombre: "Blanco", hex: "#f8fafc", imagen: "assets/img/forro-samsung-a22-5g-silicone-blanco.jpeg" }
    ]
  },
  {
    id: 404,
    marca: "Samsung",
    modelo: "Samsung Galaxy A24",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a24-silicone-turquesa.jpeg",
    colores: [
      { nombre: "Turquesa", hex: "#2dd4bf", imagen: "assets/img/forro-samsung-a24-silicone-turquesa.jpeg" }
    ]
  },
  {
    id: 405,
    marca: "Samsung",
    modelo: "Samsung Galaxy A26",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a26-silicone-fucsia.jpeg",
    colores: [
      { nombre: "Fucsia Neón", hex: "#ec4899", imagen: "assets/img/forro-samsung-a26-silicone-fucsia.jpeg" }
    ]
  },
  {
    id: 341,
    marca: "Samsung",
    modelo: "Samsung Galaxy A34",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-samsung-a34.jpeg",
    colores: [
      { nombre: "Borde Azul", hex: "#2563eb", imagen: "assets/img/forro-samsung-a34.jpeg" },
      { nombre: "Borde Rosa", hex: "#f472b6", imagen: "assets/img/forro-samsung-a34-borde-rosa.jpeg" }
    ]
  },
  {
    id: 406,
    marca: "Samsung",
    modelo: "Samsung Galaxy A35",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a35-silicone-rojo.jpeg",
    colores: [
      { nombre: "Rojo", hex: "#dc2626", imagen: "assets/img/forro-samsung-a35-silicone-rojo.jpeg" }
    ]
  },
  {
    id: 407,
    marca: "Samsung",
    modelo: "Samsung Galaxy A35",
    estilo: "MagSafe Translúcido Tech",
    imagen: "assets/img/forro-samsung-a35-magsafe-azul.jpeg",
    colores: [
      { nombre: "Azul", hex: "#2563eb", imagen: "assets/img/forro-samsung-a35-magsafe-azul.jpeg" }
    ]
  },
  {
    id: 408,
    marca: "Samsung",
    modelo: "Samsung Galaxy A36",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a36-silicone-azul-marino.jpeg",
    colores: [
      { nombre: "Azul Marino", hex: "#1e3a8a", imagen: "assets/img/forro-samsung-a36-silicone-azul-marino.jpeg" }
    ]
  },
  {
    id: 409,
    marca: "Samsung",
    modelo: "Samsung Galaxy A37",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-samsung-a37-magsafe-rosa.jpeg",
    colores: [
      { nombre: "Rosa", hex: "#f472b6", imagen: "assets/img/forro-samsung-a37-magsafe-rosa.jpeg" }
    ]
  },
  {
    id: 410,
    marca: "Samsung",
    modelo: "Samsung Galaxy A55",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a55-silicone-celeste.jpeg",
    colores: [
      { nombre: "Celeste Hielo", hex: "#bae6fd", imagen: "assets/img/forro-samsung-a55-silicone-celeste.jpeg" }
    ]
  },
  {
    id: 411,
    marca: "Samsung",
    modelo: "Samsung Galaxy A55",
    estilo: "MagSafe Translúcido Tech",
    imagen: "assets/img/forro-samsung-a55-magsafe-morado.jpeg",
    colores: [
      { nombre: "Morado", hex: "#7e22ce", imagen: "assets/img/forro-samsung-a55-magsafe-morado.jpeg" }
    ]
  },
  {
    id: 342,
    marca: "Samsung",
    modelo: "Samsung Galaxy A56",
    estilo: "Transparente Glitter",
    imagen: "assets/img/forro-samsung-a56.jpeg",
    colores: [
      { nombre: "Glitter Amarillo / Verde", hex: "#eab308" }
    ]
  },
  {
    id: 412,
    marca: "Samsung",
    modelo: "Samsung Galaxy A56",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a56-silicone-azul-acero.jpeg",
    colores: [
      { nombre: "Azul Acero", hex: "#475569", imagen: "assets/img/forro-samsung-a56-silicone-azul-acero.jpeg" }
    ]
  },
  {
    id: 413,
    marca: "Samsung",
    modelo: "Samsung Galaxy A56",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-samsung-a56-magsafe-menta.jpeg",
    colores: [
      { nombre: "Verde Menta", hex: "#6ee7b7", imagen: "assets/img/forro-samsung-a56-magsafe-menta.jpeg" }
    ]
  },
  {
    id: 414,
    marca: "Samsung",
    modelo: "Samsung Galaxy A57",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-samsung-a57-silicone-blanco.jpeg",
    colores: [
      { nombre: "Blanco", hex: "#f8fafc", imagen: "assets/img/forro-samsung-a57-silicone-blanco.jpeg" }
    ]
  },
  {
    id: 415,
    marca: "Samsung",
    modelo: "Samsung Galaxy A57",
    estilo: "MagSafe Mate",
    imagen: "assets/img/forro-samsung-a57-magsafe-menta.jpeg",
    colores: [
      { nombre: "Verde Menta", hex: "#6ee7b7", imagen: "assets/img/forro-samsung-a57-magsafe-menta.jpeg" }
    ]
  },

  // --- XIAOMI / REDMI / POCO ---
  {
    id: 416,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi A3",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-redmi-a3-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0", imagen: "assets/img/forro-redmi-a3-transparente.jpeg" }
    ]
  },
  {
    id: 343,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 9",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-redmi-note-9.jpeg",
    colores: [
      { nombre: "Transparente Humo", hex: "#334155" }
    ]
  },
  {
    id: 344,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 12 4G",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-redmi-note-12-4g.jpeg",
    colores: [
      { nombre: "Verde Menta", hex: "#6ee7b7" }
    ]
  },
  {
    id: 345,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 13 4G",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-redmi-note-13-4g.jpeg",
    colores: [
      { nombre: "Borde Rosa", hex: "#f472b6" }
    ]
  },
  {
    id: 417,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 13 4G",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-redmi-note-13-4g-silicone-fucsia.jpeg",
    colores: [
      { nombre: "Fucsia", hex: "#ec4899", imagen: "assets/img/forro-redmi-note-13-4g-silicone-fucsia.jpeg" }
    ]
  },
  {
    id: 346,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 13 4G (Con Soporte)",
    estilo: "Transparente con Soporte",
    imagen: "assets/img/forro-redmi-note-13-4g-borde.jpeg",
    colores: [
      { nombre: "Borde Rosa con Soporte", hex: "#ec4899" }
    ]
  },
  {
    id: 347,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 13 Pro 4G",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-redmi-note-13-pro-4g.jpeg",
    colores: [
      { nombre: "Turquesa", hex: "#2dd4bf" }
    ]
  },
  {
    id: 418,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 13 Pro 5G",
    estilo: "MagSafe Translúcido Tech",
    imagen: "assets/img/forro-redmi-note-13-pro-5g-magsafe-verde.jpeg",
    colores: [
      { nombre: "Verde", hex: "#16a34a", imagen: "assets/img/forro-redmi-note-13-pro-5g-magsafe-verde.jpeg" }
    ]
  },
  {
    id: 348,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 14 5G",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-redmi-note-14-5g.jpeg",
    colores: [
      { nombre: "Transparente", hex: "#e2e8f0" }
    ]
  },
  {
    id: 349,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 14 Pro 4G",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-redmi-note-14-pro-4g.jpeg",
    colores: [
      { nombre: "Transparente", hex: "#e2e8f0" }
    ]
  },
  {
    id: 419,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi Note 14 Pro+ 5G",
    estilo: "Texturizado Cuero Aro Metálico",
    imagen: "assets/img/forro-redmi-note-14-pro-plus-5g-cuero-azul.jpeg",
    colores: [
      { nombre: "Azul Marino", hex: "#1e3a8a", imagen: "assets/img/forro-redmi-note-14-pro-plus-5g-cuero-azul.jpeg" }
    ]
  },
  {
    id: 350,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi 12",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-redmi-12.jpeg",
    colores: [
      { nombre: "Lila Claro", hex: "#c4b5fd", imagen: "assets/img/forro-redmi-12.jpeg" },
      { nombre: "Rosa Pastel", hex: "#f9a8d4", imagen: "assets/img/forro-redmi-12-silicone-rosa.jpeg" }
    ]
  },
  {
    id: 351,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi 12C",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-redmi-12c-silicone.jpeg",
    colores: [
      { nombre: "Azul Cielo", hex: "#38bdf8" }
    ]
  },
  {
    id: 352,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi 12C / Redmi 11A / Realme C55",
    modelos: ["Redmi 12C", "Redmi 11A", "Realme C55"],
    estilo: "Transparente Borde Neón",
    imagen: "assets/img/forro-redmi-12c-11a-c55.jpeg",
    colores: [
      { nombre: "Verde Neón", hex: "#84cc16" }
    ]
  },
  {
    id: 353,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi 13C",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-redmi-13c.jpeg",
    colores: [
      { nombre: "Negro", hex: "#111827" }
    ]
  },
  {
    id: 420,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi 14C",
    estilo: "MagSafe Translúcido Tech",
    imagen: "assets/img/forro-redmi-14c-magsafe-gris.jpeg",
    colores: [
      { nombre: "Gris Oscuro", hex: "#475569", imagen: "assets/img/forro-redmi-14c-magsafe-gris.jpeg" }
    ]
  },
  {
    id: 421,
    marca: "Xiaomi / Redmi",
    modelo: "Redmi 15 (169.5 mm)",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-redmi-15-borde-morado.jpeg",
    colores: [
      { nombre: "Borde Morado", hex: "#7e22ce", imagen: "assets/img/forro-redmi-15-borde-morado.jpeg" }
    ]
  },
  {
    id: 354,
    marca: "Xiaomi / Redmi",
    modelo: "POCO X3",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-poco-x3.jpeg",
    colores: [
      { nombre: "Negro", hex: "#111827" }
    ]
  },

  // --- HONOR ---
  {
    id: 355,
    marca: "Honor",
    modelo: "Honor X6c",
    estilo: "Silicone Cover",
    imagen: "assets/img/forro-honor-x6c.jpeg",
    colores: [
      { nombre: "Rosa / Salmón", hex: "#fda4af", imagen: "assets/img/forro-honor-x6c.jpeg" },
      { nombre: "Gris Oscuro", hex: "#475569", imagen: "assets/img/forro-honor-x6c-silicone-gris.jpeg" },
      { nombre: "Fucsia Neón", hex: "#ec4899", imagen: "assets/img/forro-honor-x6c-silicone-fucsia.jpeg" }
    ]
  },
  {
    id: 356,
    marca: "Honor",
    modelo: "Honor X7a",
    estilo: "Space II Collection",
    imagen: "assets/img/forro-honor-x7a.jpeg",
    colores: [
      { nombre: "Lila Mate", hex: "#c084fc" }
    ]
  },
  {
    id: 357,
    marca: "Honor",
    modelo: "Honor X8b",
    estilo: "Transparente con Soporte",
    imagen: "assets/img/forro-honor-x8b.jpeg",
    colores: [
      { nombre: "Transparente", hex: "#e2e8f0" }
    ]
  },
  {
    id: 422,
    marca: "Honor",
    modelo: "Honor X8b",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-honor-x8b-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0", imagen: "assets/img/forro-honor-x8b-transparente.jpeg" }
    ]
  },
  {
    id: 423,
    marca: "Honor",
    modelo: "Honor X9c / Honor Magic 7 Lite",
    modelos: ["Honor X9c", "Honor Magic 7 Lite"],
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-honor-x9c-magic-7-lite-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0", imagen: "assets/img/forro-honor-x9c-magic-7-lite-transparente.jpeg" }
    ]
  },
  {
    id: 424,
    marca: "Honor",
    modelo: "Honor Magic 5 Lite",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-honor-magic-5-lite-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0", imagen: "assets/img/forro-honor-magic-5-lite-transparente.jpeg" }
    ]
  },
  {
    id: 425,
    marca: "Honor",
    modelo: "Honor 90",
    estilo: "Transparente Borde Color",
    imagen: "assets/img/forro-honor-90-transparente-verde.jpeg",
    colores: [
      { nombre: "Borde Verde", hex: "#4ade80", imagen: "assets/img/forro-honor-90-transparente-verde.jpeg" }
    ]
  },

  // --- TECNO E INFINIX ---
  {
    id: 358,
    marca: "Tecno",
    modelo: "Tecno Spark 20",
    estilo: "Transparente con Soporte",
    imagen: "assets/img/forro-tecno-spark-20.jpeg",
    colores: [
      { nombre: "Borde Verde", hex: "#4ade80" }
    ]
  },
  {
    id: 426,
    marca: "Tecno",
    modelo: "Tecno Spark Go 2024",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-tecno-spark-go-2024-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0", imagen: "assets/img/forro-tecno-spark-go-2024-transparente.jpeg" }
    ]
  },
  {
    id: 427,
    marca: "Tecno",
    modelo: "Tecno Spark Go 2024",
    estilo: "MagSafe Translúcido Tech",
    imagen: "assets/img/forro-tecno-spark-go-2024-magsafe-verde.jpeg",
    colores: [
      { nombre: "Verde", hex: "#16a34a", imagen: "assets/img/forro-tecno-spark-go-2024-magsafe-verde.jpeg" },
      { nombre: "Azul", hex: "#2563eb", imagen: "assets/img/forro-tecno-spark-go-2024-magsafe-azul.jpeg" }
    ]
  },
  {
    id: 428,
    marca: "Infinix",
    modelo: "Infinix Hot 40i",
    estilo: "Transparente Antishock",
    imagen: "assets/img/forro-infinix-hot-40i-transparente.jpeg",
    colores: [
      { nombre: "Transparente Reforzado", hex: "#e2e8f0", imagen: "assets/img/forro-infinix-hot-40i-transparente.jpeg" }
    ]
  }
];