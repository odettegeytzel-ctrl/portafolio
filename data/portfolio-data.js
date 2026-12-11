// Datos del portafolio. Edita este archivo para agregar tecnologías, proyectos o experiencia.

export const profile = {
  name: 'Odette Vazquez',
  githubUser: 'odettegeytzel-ctrl',
  email: 'odette.geytzel@gmail.com',
  linkedin: 'https://www.linkedin.com/in/odettevazquez',
  cv: 'assets/cv-odette-vazquez.pdf'
};

export const stack = [
  { category: 'Lenguajes', items: ['Python', 'JavaScript', 'Java', 'SQL'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'AngularJS'] },
  { category: 'Backend', items: ['Python', 'FastAPI', 'APIs REST', 'WebSockets'] },
  { category: 'Bases de datos', items: ['SQLite', 'MySQL', 'SQL'] },
  { category: 'Redes e infraestructura', items: ['MikroTik / RouterOS', 'SwOS', 'LAN / Wi-Fi', 'Cableado estructurado'] },
  { category: 'Análisis de datos', items: ['Power BI', 'DAX', 'Power Query', 'Modelado estrella'] },
  { category: 'Herramientas', items: ['Git', 'GitHub', 'VS Code', 'Vite'] },
  { category: 'Cloud / Deployment', items: ['Vercel', 'AWS'] }
];

// El proyecto destacado (VEYRA) tiene su propia sección. Aquí van los demás.
// image: ruta a una captura. Sin image, la tarjeta muestra una vista previa en vivo de demoUrl.
// Los botones solo aparecen si hay demoUrl / repoUrl.
// placeholder: true muestra una tarjeta vacía lista para completar.
export const projects = [
  {
    name: 'Bot de ofertas de viajes · Global Motors México',
    desc: 'Reparación y mejora de un bot en Python y Selenium que acepta ofertas de viajes de transporte en el portal de un cliente, con panel web para tres operadores remotos.',
    problem: 'Que las ofertas se acepten en segundos, aun con competencia, sin que un operador esté mirando la pantalla, y que el equipo pueda iniciar, detener y supervisar el bot por turnos.',
    tech: ['Python', 'Selenium', 'PHP', 'JavaScript', 'Docker', 'Linux'],
    image: 'assets/bot-viajes.png'
  },
  {
    name: 'NovaPack',
    desc: 'Sitio corporativo demo para una empresa ficticia de empaque industrial.',
    problem: 'Presentar servicios y datos de contacto de una empresa B2B en un sitio claro y responsive.',
    tech: ['React', 'Vite', 'CSS', 'Vercel'],
    demoUrl: 'https://empresa-ejemplo.vercel.app',
    repoUrl: 'https://github.com/odettegeytzel-ctrl/empresa-ejemplo',
    image: 'assets/novapack.jpg'
  },
  {
    name: 'Desarrollo Web para negocios',
    desc: 'Sitio de servicios de desarrollo web con proyectos demo, paquetes y formulario de cotización.',
    problem: 'Que un negocio pequeño entienda qué incluye cada paquete y pida una cotización sin salir del sitio.',
    tech: ['React', 'Vite', 'JavaScript', 'Vercel'],
    demoUrl: 'https://mispaginasweb.vercel.app',
    repoUrl: 'https://github.com/odettegeytzel-ctrl/mispaginasweb',
    image: 'assets/mispaginasweb.jpg'
  },
  {
    name: 'Aura Studio',
    desc: 'Sitio demo para un estudio de belleza con servicios, galería y botón para agendar cita.',
    problem: 'Que un cliente conozca los servicios del estudio y agende su cita desde el celular en pocos pasos.',
    tech: ['React', 'Vite', 'CSS', 'Vercel'],
    demoUrl: 'https://estetica-orpin-ten.vercel.app',
    repoUrl: 'https://github.com/odettegeytzel-ctrl/estetica',
    image: 'assets/estetica.jpg'
  },
  {
    name: 'Dashboard de ventas · Power BI',
    desc: 'Análisis de 2 años de ventas (50 mil transacciones) de una cadena de 8 tiendas: ingresos, utilidad, cumplimiento de meta, productos y tipos de cliente.',
    problem: 'Que un gerente vea en una sola pantalla cómo van las ventas, qué tiendas no llegan a la meta y qué productos dejan más utilidad.',
    tech: ['Power BI', 'DAX', 'Power Query', 'JavaScript', 'Vercel'],
    demoUrl: 'https://dashboard-ventas-odette.vercel.app',
    image: 'assets/dashboard-ventas.png'
  }
  // Ejemplo de proyecto real:
  // { name: 'Nombre', desc: 'Qué es', problem: 'Qué problema resuelve', tech: ['React','Vercel'], demoUrl: 'https://…', repoUrl: 'https://github.com/…', image: 'assets/nombre.png' }
];

export const experience = [
  { type: 'Experiencia profesional', items: [
    { title: 'Desarrolladora Python · Automatización — Global Motors México', detail: 'Octubre 2026 – actualidad · Remoto, por proyecto. Reparación y mejora de un bot en Python y Selenium que acepta ofertas de viajes de transporte en el portal de un cliente, con inicio de sesión de Microsoft y aprobación por Authenticator. Panel web en PHP y JavaScript para que tres operadores remotos inicien, detengan y supervisen el bot por turnos, entorno de pruebas en Docker que replica el servidor de producción y diagnóstico de fallas a partir de logs.' },
    { title: 'Soporte TI · Infraestructura — Plastika', detail: 'Enero 2026 – diciembre 2026 · Puebla · Remoto. Soporte a usuarios (asistencia remota y, ocasionalmente, en sitio), instalación de kioscos y equipos, diagnóstico de conectividad, administración de red con MikroTik y SwOS, levantamiento y documentación de red, cableado y control de acceso por MAC.' },
    { title: 'Practicante de ingeniería — TV Azteca', detail: 'Abril 2023 – noviembre 2024 · Puebla. Soporte técnico y mantenimiento de equipos, infraestructura técnica y operación de cabina master, ponchado y manejo de cableado.' }
  ] },
  { type: 'Proyectos técnicos', items: [
    { title: 'VEYRA (antes RemoteAdmin)', detail: 'Plataforma de administración y monitoreo remoto de equipos Windows: inventario, alertas, grabación de pantalla y control remoto. Python, FastAPI, WebSockets, SQLite.' },
    { title: 'Dashboard de ventas', detail: 'Modelo estrella en Power BI con Power Query y más de 20 medidas DAX (año contra año, acumulado, ranking y metas con semáforo) sobre 50 mil transacciones. Tablero web publicado en Vercel.' },
    { title: 'NetworkAdmin · en desarrollo', detail: 'Herramienta de monitoreo y diagnóstico de red con Python y FastAPI: obtención de IP, MAC e interfaces y detección de dispositivos conectados.' },
    { title: 'Digitalización de pirómetros industriales · en desarrollo', detail: 'Análisis de equipos con comunicación RS485 y diseño de una solución con ESP32-S3 para identificar cada equipo y consultar sus datos por red.' },
    { title: 'Emoticontrol — FEPRO BUAP 2024', detail: 'Aplicación web con MySQL que se integra con dispositivos por Bluetooth para registrar, consultar y visualizar el historial de datos.' }
  ] },
  { type: 'Formación', items: [
    { title: 'Licenciatura en Desarrollo de Software', detail: 'Universidad IEU.' }
  ] },
  { type: 'Certificaciones y cursos', items: [
    { title: 'Certificación Tecnolochicas — Televisa', detail: 'Desarrollo web con HTML, CSS y JavaScript.' },
    { title: 'Google Project Management Professional Certificate — Coursera', detail: 'En curso.' },
    { title: 'Curso de Diseño de Videojuegos — Rendér', detail: '' },
    { title: '2.º Congreso de Desarrollo de Software y TI · Torneo Sumbot (robótica IEU)', detail: 'Participación.' }
  ] }
];

export const learning = [
  { name: 'Java', area: 'Lenguaje' },
  { name: 'AWS', area: 'Cloud' },
  { name: 'JavaScript avanzado', area: 'Frontend' },
  { name: 'Project Management', area: 'Gestión' }
];
