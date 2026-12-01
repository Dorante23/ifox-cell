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