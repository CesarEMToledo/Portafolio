/**
 * Artículos del blog. Cada entrada tiene su propia página de detalle en `/blog/:id`
 * (`BlogDetailPage.tsx`), que muestra `content` completo — `excerpt`
 * es solo el resumen corto que aparece en la tarjeta.
 *
 * `url` es opcional: solo agrégalo si el post también vive en otro
 * lado (tu blog externo, Dev.to, Medium, LinkedIn...) — la página de
 * detalle muestra un botón "Ver publicación original" cuando está
 * presente. Si el post solo existe aquí, simplemente omítelo.
 *
 * `date` es opcional y libre, ej. "Ene 2026". `tag` también es libre
 * (ej. "React", "Carrera") y además se usa para armar el menú de
 * categorías en `/blog` — usa el mismo texto en varias entradas para
 * agruparlas bajo una misma categoría.
 *
 * `image` es la portada de la tarjeta y de la página de detalle. Las
 * de abajo (`/images/blog/post-*.svg`) son ilustraciones originales
 * generadas para cada tema (no capturas reales) — cámbialas por una
 * foto o captura real cuando tengas una; si quitas `image` del todo,
 * cae de forma automática a un ícono genérico de artículo.
 *
 * `inlineImages` (opcional) agrega ilustraciones dentro del cuerpo del
 * artículo, no solo en la portada — mismo criterio que `image`
 * (ilustraciones originales, no capturas reales), pero colocadas justo
 * después del párrafo (`afterParagraph`, índice de `content` empezando
 * en 0) al que hacen referencia, para que el artículo no se sienta como
 * puro texto. `caption` es opcional.
 *
 * `videoUrl` (opcional) agrega un video incrustado en la página de
 * detalle — útil para un review o una demostración. Usa el link de
 * "insertar" de YouTube/Vimeo, ej.
 * "https://www.youtube.com/embed/VIDEO_ID" (mismo formato que
 * `Project.videoUrl`).
 *
 * `purchaseLinks` (opcional) agrega botones de "¿Dónde comprarlo?"
 * para posts que reseñan o promocionan un producto en venta — cada
 * entrada es un botón independiente, así puedes poner varias tiendas
 * (Amazon, Mercado Libre, tu propia tienda, etc.). Omítelo por
 * completo en un post que no vende nada.
 */
import type { BlogPost } from '../types'

export const blogPosts: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Cada vez nacen menos niños: por qué me preocupa (y no es solo por dinero)',
    excerpt:
      'La natalidad se está desplomando en México y en buena parte del mundo. Los salarios bajos de los jóvenes son parte del problema, pero la explicación completa es más interesante de lo que parece.',
    content: [
      'Una de las cosas que más me gusta de estar al tanto de la tecnología y de cómo funcionan las cosas es que, tarde o temprano, uno empieza a fijarse también en los problemas del presente que se van a arrastrar al futuro. Uno de esos problemas, del que se habla poco en el día a día pero que va a cambiar mucho las cosas en las próximas décadas, es la caída en la tasa de natalidad.',
      'En México la caída es fuerte: la tasa de fecundidad pasó de 6.8 hijos por mujer en los años 70 a apenas 1.6 actualmente, muy por debajo de los 2.1 que se necesitan para que la población se reemplace a sí misma sin crecer ni encogerse. La tendencia no es cosa de un solo año: los nacimientos por cada mil mujeres en edad fértil bajaron de 70.1 en 2015 a 47.7 en 2024, con tres años seguidos de descenso desde la pandemia.',
      'Una parte de esto tiene que ver justo con lo que mencionaba: salarios bajos y trabajo inestable entre los jóvenes. Cuando comprar una casa se siente imposible, cuando el empleo no da certeza de un mes a otro y cuando la independencia económica se retrasa cada vez más, formar una familia deja de ser una decisión de "cuándo" para convertirse en una de "si acaso". Es una lógica que cualquiera que haya intentado ahorrar con un sueldo de entrada entiende sin necesitar una estadística que se lo explique.',
      'Pero investigando un poco más para escribir esto me encontré con algo que no esperaba: a nivel mundial, la relación entre dinero y natalidad se invirtió. Durante buena parte del siglo XX, más prosperidad significaba más nacimientos — el ejemplo clásico es el "baby boom" después de la Segunda Guerra Mundial. Hoy es al revés: los países más ricos tienen, en general, menos hijos que los países pobres. Economistas como Claudia Goldin (Nobel de Economía) señalan que el factor que más pesa hoy no es la pobreza ni la riqueza, sino la mayor autonomía de las mujeres — a más acceso a educación, carrera y decisión propia, menos hijos —, junto con un desajuste entre lo que hombres y mujeres esperan de la vida familiar: ellas quieren carrera y familia, pero la carga de cuidar a los hijos sigue cayendo casi toda sobre ellas.',
      'Mi conclusión, después de leer sobre esto, es que no es un problema de una sola causa: los salarios bajos y la falta de certeza económica sí empujan a mi generación a posponer o descartar tener hijos, pero encima de eso hay un choque cultural más grande sobre cómo se reparten las responsabilidades en una familia, y casi ningún país tiene todavía un sistema de apoyo (guarderías accesibles, permisos parentales reales, horarios flexibles) que resuelva ambas cosas a la vez. Y las consecuencias no son abstractas: una población que envejece más rápido de lo que se renueva presiona las pensiones, reduce la fuerza laboral disponible y cambia por completo cómo van a funcionar la economía y hasta la tecnología en 20 o 30 años — justo el tipo de problema que, si no se atiende ahora, nos va a tocar cargar después, seamos o no quienes lo causamos.',
      'No tengo una solución que ofrecer, y sinceramente desconfío de cualquiera que diga tenerla lista y simple. Pero sí creo que vale la pena entender el problema completo antes de repetir la explicación fácil de "es que ya no quieren trabajar ni comprometerse" — la evidencia dice que es bastante más complicado que eso, y para mí eso es justo lo interesante: nunca se deja de aprender, ni siquiera sobre temas que a primera vista no tienen nada que ver con la tecnología.',
    ],
    image: '/images/blog/post-1.svg',
    inlineImages: [
      {
        afterParagraph: 1,
        src: '/images/blog/post-1-inline-1.svg',
        caption: 'Tasa de fecundidad en México: de 6.8 a 1.6 hijos por mujer.',
      },
      {
        afterParagraph: 3,
        src: '/images/blog/post-1-inline-2.svg',
        caption: 'La correlación entre riqueza y natalidad se invirtió a nivel mundial.',
      },
    ],
    date: 'Ago 2026',
    tag: 'Sociedad',
  },
  {
    id: 'post-2',
    title: 'De automatizar una hoja de cálculo a construir mi propio sistema: cómo terminé programando sin tener un puesto de TI',
    excerpt:
      'Entré al IEEA como prestador de servicio apoyando en formación de asesores. Hoy también soy el soporte técnico de toda la coordinación y construí Tlali, un sistema propio. Así fue pasando.',
    content: [
      'Cuando entré al IEEA lo hice como Prestador de Servicios (PVS) enfocado en la formación de asesores educativos: tomar las capacitaciones de la coordinación estatal, armar presentaciones y dar seguimiento a los círculos de estudio. En el papel, mi puesto no tenía nada que ver con programar. En la práctica, terminé siendo la persona a la que todos voltean a ver cuando algo en una computadora deja de funcionar o cuando un proceso a mano se vuelve insostenible.',
      'El primer caso fue el registro del Servicio Social: cada expediente se cotejaba, digitalizaba y daba seguimiento de forma manual, y con el volumen que manejamos eso significaba mucho tiempo y bastante margen de error. En vez de seguir haciéndolo a mano, me puse a diseñar una hoja de cálculo con fórmulas que automatizara buena parte del registro — nada muy sofisticado, pero suficiente para quitarle horas de trabajo repetitivo a la semana y reducir los errores de captura.',
      'De ahí seguí un patrón que se ha repetido varias veces: veo un proceso que se puede hacer mejor, y en lugar de solo señalarlo, intento construir algo que lo resuelva. Así desarrollé una página web informativa para apoyar las capacitaciones de los prestadores de Servicio Social, y después construí Tlali, un sistema web con base de datos propia que digitaliza ese registro y se puede usar desde cualquier dispositivo — el siguiente paso natural después de la hoja de cálculo y la página web.',
      'Nada de esto me lo pidieron cuando entré, y tampoco tomé un curso formal de "cómo automatizar procesos administrativos" antes de hacerlo. Fue más bien seguir la idea de que nunca se deja de aprender: si algo se puede hacer más rápido o mejor, vale la pena invertir el tiempo en entender cómo, aunque no sea exactamente tu función. Con el tiempo esa costumbre terminó ampliando mi puesto original mucho más allá de la formación de asesores — hoy también soy el enlace de Contraloría, el encargado del Servicio Social y el soporte técnico de toda la coordinación.',
      'Si algo me ha dejado esta experiencia es que las oportunidades de aprender no siempre llegan etiquetadas como "capacitación" — a veces son solo un proceso lento y manual esperando a que alguien decida automatizarlo.',
    ],
    image: '/images/blog/post-2.svg',
    inlineImages: [
      {
        afterParagraph: 1,
        src: '/images/blog/post-2-inline-1.svg',
        caption: 'De expedientes cotejados a mano a un registro automatizado.',
      },
      {
        afterParagraph: 3,
        src: '/images/blog/post-2-inline-2.svg',
        caption: 'El puesto original creció mucho más allá de la formación de asesores.',
      },
    ],
    date: 'Ago 2026',
    tag: 'Carrera',
  },
  {
    id: 'post-3',
    title: 'Domótica sin presupuesto de startup: lo que he aprendido instalando automatización en casas reales',
    excerpt:
      'La domótica y la electricidad son de los temas que más disfruto. Esto es lo que he aprendido instalando redes, cámaras y automatización para clientes locales bajo mi marca Tamux.',
    content: [
      'La domótica y la electricidad son de los temas que más me interesan fuera de mi trabajo formal — me gusta entender qué pasa detrás de cada instalación, no solo que "funcione". Parte de eso lo he podido llevar a la práctica de forma independiente, instalando redes, cámaras de seguridad y dispositivos de domótica para clientes locales en Ciudad Valles bajo mi marca personal, Tamux - Tech & Gaming.',
      'Cuando la gente piensa en "casa inteligente" muchas veces imagina algo caro y complicado: paneles centralizados, instalación profesional de varios miles de pesos, un ecosistema cerrado de una sola marca. En la práctica, la mayoría de lo que instalo para clientes locales empieza con dispositivos mucho más accesibles — enchufes y focos inteligentes, cámaras conectadas a la red del hogar, automatizaciones simples por horario o por sensor — y va creciendo poco a poco según el presupuesto y las necesidades reales de cada casa o negocio, no al revés.',
      'Lo que más trabajo da casi nunca es el dispositivo en sí, sino la base: una red doméstica bien configurada, con buena cobertura y sin cuellos de botella, es la diferencia entre una cámara que se ve fluida y una que se congela cada cinco segundos. Antes de recomendar cualquier automatización reviso siempre cómo está la instalación eléctrica y de red del lugar — muchas veces ahí está el verdadero problema, no en qué tan "inteligente" es el dispositivo que se quiere instalar.',
      'Es un área donde sigo aprendiendo con cada instalación distinta, y es justo lo que me gusta de ella: cada casa o negocio tiene su propia distribución, sus propios problemas de cobertura y su propio presupuesto, así que casi nunca hay una solución que se pueda copiar y pegar tal cual de un proyecto a otro.',
    ],
    image: '/images/blog/post-3.svg',
    inlineImages: [
      {
        afterParagraph: 1,
        src: '/images/blog/post-3-inline-1.svg',
        caption: 'La domótica accesible empieza con dispositivos simples y crece poco a poco.',
      },
      {
        afterParagraph: 2,
        src: '/images/blog/post-3-inline-2.svg',
        caption: 'La base de cualquier automatización: una red doméstica bien configurada.',
      },
    ],
    date: 'Ago 2026',
    tag: 'Domótica',
  },
  {
    id: 'post-4',
    title: 'La IA ya hace en un día lo que a un equipo le tomaba semanas: qué tan grave es el riesgo para el empleo',
    excerpt:
      'Cada vez veo más casos de una sola persona con IA haciendo el trabajo que antes necesitaba un equipo completo. Investigué qué tan fundado está ese miedo, sobre todo para América Latina — y los datos dicen algo más específico que "vamos a quedarnos sin trabajo".',
    content: [
      'Algo que me ha tocado vivir en chico, a mi propia escala, es automatizar tareas que antes le tomaban a varias personas mucho tiempo hacer a mano — la hoja de cálculo y la página web que desarrollé para el registro de Servicio Social en el IEEA reemplazaron horas de trabajo manual repetitivo. En chico se siente como una mejora obvia. Pero cuando ese mismo patrón se multiplica con herramientas de IA generativa, y una sola persona puede producir en un día lo que antes le tomaba días o semanas a un equipo completo, la pregunta deja de ser solo "qué tan eficiente es esto" y empieza a ser "qué va a pasar con todas las personas que antes formaban ese equipo".',
      'A nivel global, el Future of Jobs Report 2025 del Foro Económico Mundial (que encuestó a más de mil empleadores) estima que para 2030 la IA y otras fuerzas tecnológicas van a crear 170 millones de empleos nuevos y desplazar 92 millones — un saldo neto positivo de 78 millones, pero con una tasa de disrupción del 22% sobre el total de empleos actuales y casi el 40% de las habilidades que pide el mercado cambiando en el proceso. El propio reporte nombra puestos como cajeros, asistentes administrativos y, en particular, diseñadores gráficos como roles en declive directo por la IA generativa, mientras que puestos de primera línea (choferes de reparto, trabajadores de la construcción) y de cuidado (enfermería, docencia) crecen — pero más por cambios demográficos que por tecnología.',
      'Para América Latina específicamente, un análisis de la OIT y el Banco Mundial de 2024 encontró que entre 30% y 40% de los empleos de la región están expuestos de alguna forma a la IA generativa — hasta 88 millones de puestos —, pero solo entre 2% y 5% corren riesgo de automatización total. En México el nivel de exposición es de 35% (unos 20.5 millones de empleos). El detalle que más me llamó la atención es otro: solo entre 8% y 12% de esos empleos expuestos verían una mejora real de productividad, y de esos, la mitad está bloqueada porque no tiene la infraestructura digital necesaria para aprovecharla. Y las mujeres tienen el doble de riesgo de automatización que los hombres.',
      'Juntando ambos estudios, mi lectura es que la narrativa de "la IA nos va a dejar sin trabajo" no es exactamente lo que dicen los datos — a nivel global el saldo neto sigue siendo positivo, y la automatización total todavía es la minoría de los casos. Pero tampoco es una narrativa tranquilizadora: lo que sí muestran ambos reportes es que el problema real no es solo cuántos empleos sobreviven, sino quién se queda con las ganancias de productividad y quién se queda solo con la exposición al riesgo. Y ahí es donde América Latina está estructuralmente en desventaja — con menos inversión en infraestructura digital, mercados laborales más informales y menos programas de recapacitación que en las economías donde se está generando esta tecnología, es más fácil que la región termine del lado de la exposición que del lado del beneficio.',
      'No tengo forma de saber con certeza qué tan grave se va a poner esto para 2030 o más adelante, y prefiero no fingir una precisión que ningún estudio tiene todavía. Pero mi conclusión personal, viviendo esto desde mi propio trabajo, es la misma de siempre: la diferencia no la va a hacer evitar estas herramientas, sino ser quien las entiende y las usa antes de que sean la única forma de hacer el trabajo. Nunca se deja de aprender — y esta vez, más que nunca, se siente como que no aprender tiene un costo real.',
    ],
    image: '/images/blog/post-4.svg',
    inlineImages: [
      {
        afterParagraph: 1,
        src: '/images/blog/post-4-inline-1.svg',
        caption: 'Future of Jobs Report 2025 (Foro Económico Mundial): saldo neto global de +78M empleos hacia 2030.',
      },
      {
        afterParagraph: 2,
        src: '/images/blog/post-4-inline-2.svg',
        caption: 'OIT / Banco Mundial, 2024: exposición vs. riesgo real de automatización total en México.',
      },
    ],
    date: 'Ago 2026',
    tag: 'Tecnología',
  },
  {
    id: 'post-5',
    title: 'Señales de que la instalación eléctrica de tu casa necesita una revisión',
    excerpt:
      'Pastillas que se botan seguido, contactos calientes o focos que parpadean no son "mañas" de la casa: son avisos. Estas son las señales más comunes que veo y qué hacer con cada una.',
    content: [
      'Además de la computación, la electricidad es de las cosas que más disfruto entender y trabajar. Y algo que me toca ver seguido cuando me llaman para instalar un contacto o una lámpara es que la casa ya venía avisando desde hace tiempo que algo no estaba bien — solo que nadie le hizo caso porque "siempre ha sido así".',
      'La señal más común es que una pastilla (interruptor termomagnético) se bote con frecuencia. Eso no es una falla de la pastilla: es justo su trabajo, cortar la corriente cuando un circuito está sobrecargado o tiene un corto. Si pasa seguido, lo correcto es revisar qué está conectado a ese circuito y en qué estado está el cableado — no cambiar la pastilla por una de mayor capacidad, que es el "arreglo" más peligroso que existe.',
      'Otras señales que no conviene ignorar: contactos o apagadores que se sienten tibios o calientes al tacto, marcas oscuras o de quemado alrededor de un contacto, olor a plástico quemado, chispas al conectar algo, focos que parpadean o bajan de intensidad cuando arranca el refrigerador o el microondas, y el uso permanente de extensiones o "multicontactos" en cadena porque la casa no tiene suficientes contactos.',
      'En casas con varios años de antigüedad también es común encontrar instalaciones sin tierra física, contactos de dos patas donde se conectan equipos de tres, o empalmes hechos con cinta de aislar dentro de las paredes. Nada de eso se ve a simple vista, pero es justo lo que más riesgo representa para los aparatos y, sobre todo, para las personas.',
      'Mi recomendación general: tener un centro de carga en buen estado con las pastillas identificadas por zona, contactos con tierra física para computadoras y electrodomésticos, y protección contra fallas a tierra (contactos GFCI) en baños, cocina y exteriores, que es donde el agua y la electricidad se encuentran más seguido. En México la referencia para hacerlo bien es la norma NOM-001-SEDE, y vale la pena que quien trabaje en tu casa la conozca.',
      'Y lo más importante: antes de tocar cualquier cosa, bajar la pastilla del circuito y comprobar que de verdad no hay corriente. La mayoría de los accidentes eléctricos en casa pasan por confiarse en eso. Si notas alguna de estas señales y no estás seguro de qué hacer, lo mejor es pedir una revisión antes de que el problema crezca.',
    ],
    date: 'Sep 2026',
    tag: 'Electricidad',
  },
]
