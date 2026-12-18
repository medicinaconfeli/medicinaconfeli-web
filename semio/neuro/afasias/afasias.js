/* Consultorio de Afasias · @medicinaconfeli */
/* ======================= DATA ======================= */
const AF = {
  global:{name:"Afasia global",code:"000",fam:"peri",twin:"tcmixta",
    lesion:"Corteza frontotemporoparietal perisilviana extensa",terr:"Tronco de la ACM izquierda o carótida interna",
    signs:"Hemiplejía, hemianestesia y hemianopsia derechas",aware:"Variable (todo muy alterado)",
    den:"✗",lec:"✗",esc:"✗",
    speech:"To... to... to.",rate:.7,
    mnemo:"<b>Todo apagado.</b> Nada fluye, nada entra, nada se repite. Pensá en la tríada hemi-: plejía, anestesia, anopsia.",
    key:"<em>Todo ✗</em> + tríada hemi-"},
  tcmixta:{name:"Transcortical mixta",code:"001",fam:"trans",twin:"global",
    lesion:"Zonas limítrofes anterior y posterior; perisilviano intacto pero aislado",terr:"Fronteras ACA-ACM y ACM-ACP (hipoperfusión, hipoxia, CO)",
    signs:"Ecolalia; signos de hipoxia difusa",aware:"Escasa",
    den:"✗",lec:"✗",esc:"✗",
    speech:"¿Qué tal? ...Qué tal.",rate:.85,
    mnemo:"<b>Solo queda el loro.</b> Global que repite: el circuito de la repetición quedó aislado del resto del cerebro.",
    key:"Global que <em>repite</em> (ecolalia)"},
  broca:{name:"Afasia de Broca",code:"010",fam:"peri",twin:"tcmotora",
    lesion:"Pie de F3, áreas 44-45 (giro frontal inferior)",terr:"División superior de la ACM izquierda",
    signs:"Hemiparesia derecha faciobraquial; apraxia del habla",aware:"Sí: se frustra y se deprime",
    den:"✗",lec:"± comprende, lee mal en voz alta",esc:"✗ escasa, agramatical",
    speech:"Eh... mañana... nena... venir. Brazo... no. No... puedo.",rate:.75,
    mnemo:"<b>Broca, boca trabada.</b> Entiende todo y le cuesta decir todo. Telegráfico y agramatical.",
    key:"<em>Boca trabada</em>: entiende todo, se frustra"},
  tcmotora:{name:"Transcortical motora",code:"011",fam:"trans",twin:"broca",
    lesion:"Área motora suplementaria / frontal medial o anterior a Broca",terr:"ACA izquierda o frontera ACA-ACM",
    signs:"Paresia crural derecha, abulia, grasping",aware:"Sí",
    den:"±",lec:"✓",esc:"✗ escasa",
    speech:"...Bien. ...Cansado.",rate:.8,
    mnemo:"<b>Broca que repite.</b> No arranca a hablar, pero si le das la frase, la dice perfecta.",
    key:"Broca que <em>repite</em>; habla poco por falta de iniciativa"},
  wernicke:{name:"Afasia de Wernicke",code:"100",fam:"peri",twin:"tcsensorial",
    lesion:"T1 posterior, área 22",terr:"División inferior de la ACM izquierda",
    signs:"Sin paresia; cuadrantopsia o hemianopsia superior derecha",aware:"No: anosognosia, no se frustra",
    den:"✗",lec:"✗",esc:"✗ fluida pero vacía",
    speech:"Sí, sí, yo estaba bien, con la tarpela de siempre, y entonces vino el mismo del otro lado y me dijo que la cosa no era para el fondo, ¿vio?, porque ahora con los perlintos ya no se puede.",rate:1.1,
    mnemo:"<b>Habla mucho, entiende nada.</b> Ensalada de palabras: parafasias, neologismos y jerga, dichas con total tranquilidad.",
    key:"<em>Ensalada de palabras</em>, feliz e ignorante"},
  tcsensorial:{name:"Transcortical sensorial",code:"101",fam:"trans",twin:"wernicke",
    lesion:"Región temporo-parieto-occipital posterior al área 22",terr:"Frontera ACM-ACP o ACP izquierda",
    signs:"Hemianopsia; ecolalia",aware:"Escasa",
    den:"✗",lec:"± lee en voz alta sin comprender",esc:"✗",
    speech:"¿Cómo estoy? ¿Cómo estoy? Y, estoy con eso que tengo, con la cosa de la casa.",rate:1,
    mnemo:"<b>Wernicke que repite.</b> Un loro que no entiende lo que repite.",
    key:"Wernicke que <em>repite</em> (ecolálico)"},
  conduccion:{name:"Afasia de conducción",code:"110",fam:"peri",twin:"anomica",
    lesion:"Fascículo arcuato / opérculo parietal (supramarginal)",terr:"ACM izquierda, ramas posteriores",
    signs:"Hemihipoestesia derecha leve; apraxia ideomotora",aware:"Sí: intenta corregirse",
    den:"± parafasias fonémicas",lec:"✓ en silencio, ✗ en voz alta",esc:"± errores de letras",
    speech:"Ayer fui a la fama... a la farma... a la farmacia, y le pedí las pantillas... pastillas.",rate:1,
    mnemo:"<b>Cable cortado.</b> Entra bien y sale bien, pero lo que oye no llega a la boca. Se acerca a la palabra por intentos (conduite d'approche).",
    key:"<em>Cable cortado</em>: no repite y se autocorrige"},
  anomica:{name:"Afasia anómica",code:"111",fam:"ano",twin:"conduccion",
    lesion:"Variable: giro angular, temporal inferior; poco localizadora",terr:"Cualquiera; frecuente como afasia residual",
    signs:"Pocos o ninguno",aware:"Sí",
    den:"✗ (circunloquios)",lec:"✓",esc:"✓ o ±",
    speech:"Ayer fui a comprar eso, el... eso que se usa para cortar el pan, ¿cómo se llama?, el que tiene filo.",rate:.95,
    mnemo:"<b>Todo bien menos los nombres.</b> Vive en circunloquios: describe la función del objeto que no puede nombrar.",
    key:"Todo ✓ menos <em>el nombre</em>"}
};
const ORDER = ["broca","tcmotora","wernicke","tcsensorial","global","tcmixta","conduccion","anomica"];

const GLOSS = [
 // [término, categoría, definición, ejemplo]
 ["Afasia","Conceptos","Pérdida o trastorno del lenguaje (expresión, comprensión, repetición, lectura o escritura) por lesión cerebral adquirida del hemisferio dominante, en un paciente vigil y sin déficit sensorial o motor que lo explique."],
 ["Disfasia","Conceptos","Término usado a veces como sinónimo de afasia parcial. En la práctica se prefiere «afasia» para todos los grados."],
 ["Hemisferio dominante","Conceptos","El que contiene las áreas del lenguaje: el izquierdo en ~98 % de los diestros y en 60-70 % de los zurdos."],
 ["Perisilviano","Conceptos","Alrededor de la cisura de Silvio. Ahí están Broca, Wernicke y el fascículo arcuato: el circuito de la repetición."],
 ["Transcortical","Conceptos","Afasia por lesión fuera del anillo perisilviano, que lo desconecta del resto de la corteza. Se reconoce porque la repetición está conservada."],
 ["Zona limítrofe (watershed)","Conceptos","Territorio entre dos arterias cerebrales (ACA-ACM, ACM-ACP). Se infarta primero en la hipoperfusión global y produce las afasias transcorticales."],
 ["Afasia progresiva primaria","Conceptos","Deterioro insidioso y progresivo del lenguaje sin otro déficit inicial. Orienta a enfermedad neurodegenerativa, no a ACV."],

 ["Fluencia","Producción oral","Cantidad, ritmo y facilidad del habla espontánea. Fluente si supera ~50 palabras por minuto, sin esfuerzo y con frases de longitud normal."],
 ["Prosodia","Producción oral","Melodía del habla: entonación, ritmo, acento y pausas. Transmite emoción e intención (pregunta, ironía, enojo). Depende en buena parte del hemisferio derecho.","«¿Vino?» frente a «Vino.»: mismas palabras, distinta prosodia."],
 ["Aprosodia","Producción oral","Pérdida de la melodía del habla: voz monótona, sin carga emocional. Típica de lesiones del hemisferio no dominante y del parkinsonismo."],
 ["Disprosodia","Producción oral","Prosodia alterada o anómala, por ejemplo acentos fuera de lugar que dan la impresión de un acento extranjero."],
 ["Agramatismo","Producción oral","Omisión de artículos, preposiciones y conjugaciones; quedan sustantivos y verbos en infinitivo. Característico de Broca.","«Mañana... nena... venir.»"],
 ["Lenguaje telegráfico","Producción oral","Habla reducida a palabras de contenido, como un telegrama. Expresión clínica del agramatismo."],
 ["Paragramatismo","Producción oral","Uso incorrecto de la gramática dentro de un discurso fluente (concordancias y tiempos verbales errados). Propio de las afasias posteriores."],
 ["Logorrea / verborragia","Producción oral","Habla excesiva y difícil de interrumpir. Frecuente en Wernicke."],
 ["Mutismo","Producción oral","Ausencia total de habla. Puede verse en la fase aguda de una afasia global o en lesiones del área motora suplementaria (mutismo acinético)."],
 ["Estereotipia verbal","Producción oral","Sílaba, palabra o frase que el paciente emite una y otra vez ante cualquier intento de hablar. Típica de la afasia global.","«To... to... to.»"],
 ["Perseveración","Producción oral","Repetición inapropiada de una respuesta anterior cuando ya cambió la consigna. Sugiere compromiso frontal."],
 ["Palilalia","Producción oral","Repetición involuntaria y acelerada de las propias palabras o frases. Se ve en lesiones de ganglios basales.","«Me duele, me duele, me duele.»"],
 ["Latencia de respuesta","Producción oral","Tiempo que tarda en iniciar una respuesta. Muy prolongada en la transcortical motora."],

 ["Parafasia fonémica (literal)","Errores del lenguaje","Cambio, agregado u omisión de fonemas dentro de la palabra. La palabra sigue siendo reconocible.","«pantillas» por pastillas"],
 ["Parafasia semántica (verbal)","Errores del lenguaje","Reemplazo de una palabra por otra, a menudo de la misma categoría.","«lapicera» por reloj"],
 ["Neologismo","Errores del lenguaje","Palabra inventada, sin significado reconocible.","«perlinto», «tarpela»"],
 ["Jergafasia","Errores del lenguaje","Discurso tan cargado de neologismos y parafasias que se vuelve incomprensible. Típica de Wernicke."],
 ["Anomia","Errores del lenguaje","Dificultad para evocar el nombre de objetos o personas. Está en casi todas las afasias; si es la única falla, es una afasia anómica."],
 ["Circunloquio","Errores del lenguaje","Rodeo para describir lo que no se puede nombrar.","«Eso que sirve para ver la hora, en la muñeca...»"],
 ["Ecolalia","Errores del lenguaje","Repetición automática de lo que dice el interlocutor. Sugiere afasia transcortical sensorial o mixta.","«¿Cómo estoy? ¿Cómo estoy?»"],
 ["Conduite d'approche","Errores del lenguaje","Aproximaciones sucesivas a la palabra correcta, con autocorrección. Característica de la afasia de conducción.","«fama... farma... farmacia»"],
 ["Anosognosia","Errores del lenguaje","Falta de conciencia del propio déficit. En Wernicke el paciente no nota sus errores y no se frustra."],

 ["Alexia","Lectura, escritura y cálculo","Pérdida adquirida de la capacidad de leer. Distinta de la dislexia (del desarrollo) y del analfabetismo."],
 ["Alexia sin agrafia (alexia pura)","Lectura, escritura y cálculo","Escribe pero no lee, ni siquiera lo que acaba de escribir. ACP izquierda con lesión del esplenio del cuerpo calloso."],
 ["Agrafia","Lectura, escritura y cálculo","Pérdida adquirida de la escritura en alguien que sabía escribir."],
 ["Acalculia","Lectura, escritura y cálculo","Pérdida adquirida de la capacidad de calcular."],
 ["Agnosia digital","Lectura, escritura y cálculo","Incapacidad para reconocer, nombrar o señalar los dedos propios o ajenos. Parte de la tétrada de Gerstmann."],
 ["Síndrome de Gerstmann","Lectura, escritura y cálculo","Agrafia, acalculia, agnosia digital y desorientación derecha-izquierda, por lesión del giro angular dominante."],
 ["Sordera verbal pura","Lectura, escritura y cálculo","No comprende la palabra hablada, pero lee, escribe y habla bien. Lesión que desconecta la corteza auditiva de Wernicke."],
 ["Amusia","Lectura, escritura y cálculo","Pérdida de la capacidad de reconocer o producir música. Se asocia a lesiones temporales derechas."],

 ["Disartria","Habla motora y voz","Trastorno de la articulación por falla motora (piramidal, extrapiramidal, cerebelosa o de pares craneales). El lenguaje está intacto."],
 ["Anartria","Habla motora y voz","Grado máximo de disartria: imposibilidad de articular, con lenguaje conservado."],
 ["Habla escandida","Habla motora y voz","Habla silabeada, lenta, con énfasis explosivos. Disartria cerebelosa.","«em-pe-cé... a ca-mi-nar»"],
 ["Hipofonía","Habla motora y voz","Voz de bajo volumen, monótona. Típica de la enfermedad de Parkinson."],
 ["Disfonía","Habla motora y voz","Alteración del timbre, tono o intensidad de la voz por patología laríngea o del nervio recurrente."],
 ["Afonía","Habla motora y voz","Pérdida total de la voz; el paciente solo puede susurrar."],
 ["Voz bitonal","Habla motora y voz","Voz con dos tonos simultáneos por parálisis de una cuerda vocal (nervio laríngeo recurrente)."],
 ["Apraxia del habla","Habla motora y voz","Falla en la programación de los movimientos articulatorios, con errores inconsistentes y esfuerzo. Acompaña a Broca."],
 ["Apraxia bucofacial","Habla motora y voz","No puede realizar gestos orofaciales a la orden (soplar, sacar la lengua), aunque sí lo hace de forma automática."],
 ["Diadococinesia oral","Habla motora y voz","Capacidad de repetir sílabas alternantes rápido y con ritmo («pa-ta-ka»). Se altera en las disartrias."],
 ["Megalografía","Habla motora y voz","Letra grande e irregular. Acompaña al síndrome cerebeloso."],

 ["Prueba de Pierre Marie","Exploración","Tres papeles de distinto tamaño con tres órdenes encadenadas. Evalúa comprensión de órdenes complejas.","«Deme el mediano, rompa el grande, guárdese el chico.»"],
 ["Repetición","Exploración","Pedir que repita palabras y frases de complejidad creciente. Separa afasias perisilvianas (no repiten) de transcorticales (repiten)."],
 ["Denominación","Exploración","Pedir el nombre de objetos que se muestran. Evalúa anomia."],
 ["Ayuda fonémica","Exploración","Dar la primera sílaba de la palabra buscada. Si ayuda, el problema es de acceso y no de pérdida del concepto."],
 ["Prueba de Wada","Exploración","Inyección de amobarbital en una carótida que anestesia un hemisferio. Si aparece afasia, ese es el dominante."],

 ["Área de Broca","Anatomía y vascular","Áreas 44 y 45 de Brodmann, pie de la 3.ª circunvolución frontal. Programación motora y sintaxis."],
 ["Área de Wernicke","Anatomía y vascular","Área 22, tercio posterior de T1. Comprensión auditiva del lenguaje."],
 ["Fascículo arcuato","Anatomía y vascular","Haz de sustancia blanca que une Wernicke con Broca. Su lesión produce afasia de conducción."],
 ["Giro angular","Anatomía y vascular","Área 39, lóbulo parietal inferior. Integra lectura, escritura y cálculo."],
 ["Circunvolución de Heschl","Anatomía y vascular","Áreas 41 y 42, corteza auditiva primaria, dentro de la cisura de Silvio."],
 ["Área motora suplementaria","Anatomía y vascular","Cara medial del lóbulo frontal, territorio de la ACA. Inicia el habla voluntaria."],
 ["Asa de Meyer","Anatomía y vascular","Fibras de las radiaciones ópticas que pasan por el lóbulo temporal. Su lesión da cuadrantopsia superior contralateral, acompañante de Wernicke."],
 ["Hemianopsia homónima","Anatomía y vascular","Pérdida de la misma mitad del campo visual en ambos ojos, por lesión retroquiasmática contralateral."],
 ["Cuadrantopsia","Anatomía y vascular","Pérdida de un cuarto del campo visual. Superior: temporal (asa de Meyer). Inferior: parietal."],
 ["Ictal / ictus","Anatomía y vascular","De comienzo súbito, como un ACV. Una afasia ictal sugiere causa vascular."]
];

const EXAMS = [
  {id:"habla",label:"Conversación espontánea",ax:"Fluencia",doc:"«Cuénteme qué le pasó.»"},
  {id:"ordenes",label:"Órdenes verbales",ax:"Comprensión",doc:"«Cierre los ojos. Saque la lengua. Levante la mano izquierda.»"},
  {id:"pierre",label:"Prueba de Pierre Marie",ax:"Comprensión",doc:"«Deme el papel mediano, rompa el grande y guárdese el chico.»"},
  {id:"repeticion",label:"Repetición",ax:"Repetición",doc:"«Repita: casa. Ahora: los autos recorren las calles a gran velocidad.»"},
  {id:"denominacion",label:"Denominación",ax:"Nombrar",doc:"Le muestra un reloj: «¿Qué es esto?»"},
  {id:"lectura",label:"Lectura",ax:"Leer",doc:"Le muestra escrito: «CIERRE LOS OJOS».",},
  {id:"escritura",label:"Escritura",ax:"Escribir",doc:"«Escriba una oración.» Luego: «Lea lo que escribió.»"},
  {id:"articulacion",label:"Articulación y voz",ax:"Habla motora",doc:"«Diga pa-ta-ka lo más rápido que pueda.»"},
  {id:"gerstmann",label:"Cálculo, dedos, derecha-izquierda",ax:"Parietal",doc:"«¿Cuánto es 7 por 8? Muéstreme su dedo anular. Tóquese la oreja derecha con la mano izquierda.»"},
  {id:"motor",label:"Examen motor y ROT",ax:"Acompañantes",doc:"Fuerza, tono, reflejos y Babinski."},
  {id:"campo",label:"Campo visual",ax:"Acompañantes",doc:"Confrontación de los cuatro cuadrantes."}
];
const NORMAL = {
  habla:"Habla fluida, gramatical y sin parafasias.",
  ordenes:"Cumple órdenes simples y complejas.",
  pierre:"Completa la prueba correctamente.",
  repeticion:"Repite palabras y frases largas sin errores.",
  denominacion:"Denomina correctamente los objetos.",
  lectura:"Lee en voz alta y ejecuta la orden escrita.",
  escritura:"Escribe una oración correcta y la lee sin dificultad.",
  articulacion:"Articulación normal; diadococinesia oral rápida y regular. Voz de timbre normal.",
  gerstmann:"Calcula bien, nombra sus dedos y distingue derecha de izquierda.",
  motor:"Fuerza 5/5 en los cuatro miembros, ROT simétricos, sin Babinski.",
  campo:"Campos visuales normales por confrontación."
};
const DXL = {broca:"Afasia de Broca",wernicke:"Afasia de Wernicke",conduccion:"Afasia de conducción",global:"Afasia global",tcmotora:"Transcortical motora",tcsensorial:"Transcortical sensorial",tcmixta:"Transcortical mixta",anomica:"Afasia anómica",disartria:"Disartria (no es afasia)",alexia:"Alexia sin agrafia",gerstmann:"Síndrome de Gerstmann",disfonia:"Disfonía (no es afasia)"};
const KEY_AF = [["habla"],["ordenes","pierre"],["repeticion"]];
const SUP_AF = ["denominacion","motor","campo","lectura","escritura","articulacion"];

const CASES = [
 {id:"c1",lvl:"b",who:"Ramón G.",age:64,hand:"Diestro",why:"No puede hablar bien y tiene el brazo derecho débil.",
  hx:"Fibrilación auricular sin anticoagular. Su hija lo encontró así a las 8 h.",vit:"TA 160/90 · FC 112 irregular · vigil y colaborador",
  ex:{habla:["Habla escasa (unas 15 palabras por minuto), con gran esfuerzo y pausas largas. Omite artículos y conectores. Se golpea la pierna, frustrado.","Eh... mañana... nena... venir. Brazo... no. No... puedo... hablar."],
      ordenes:["Cierra los ojos, saca la lengua y levanta la mano izquierda. Con órdenes gramaticalmente complejas se demora, pero las simples las cumple."],
      pierre:["Entrega el papel mediano, rompe el grande y guarda el chico."],
      repeticion:["Repite «casa» con esfuerzo. La frase larga no la logra.","Lo... lo... auto... calle."],
      denominacion:["Tras un largo esfuerzo dice el nombre; la ayuda con la primera sílaba lo facilita.","Re... re... reloj."],
      lectura:["Comprende la orden escrita y cierra los ojos. Leer en voz alta le cuesta tanto como hablar."],
      escritura:["Con la mano izquierda escribe «casa... nena»: escritura escasa y agramatical, paralela al habla."],
      motor:["Hemiparesia derecha a predominio faciobraquial (MS 2/5, MI 4/5), parálisis facial central derecha, ROT vivos y Babinski derecho."],
      articulacion:["Articulación torpe y esforzada, con distorsión inconsistente de fonemas (apraxia del habla). Timbre de voz normal."]},
  dx:"broca",f:[0,1,0],
  topo:["División superior de la ACM izquierda (giro frontal inferior, áreas 44-45)","División inferior de la ACM izquierda (T1 posterior)","Arteria cerebral posterior izquierda","Arteria cerebral anterior izquierda"],
  teach:"La FA embolizó la división superior de la ACM izquierda. La hemiparesia faciobraquial acompaña a Broca porque la corteza motora de la cara y el brazo está al lado del área 44-45."},
 {id:"c2",lvl:"b",who:"Elsa M.",age:71,hand:"Diestra",why:"Desde el mediodía «habla de corrido pero no se le entiende nada».",
  hx:"Hipertensa, con FA. Está tranquila y no parece preocupada.",vit:"TA 150/85 · FC 98 irregular · vigil",
  ex:{habla:["Habla fluida y rápida, con prosodia normal (más de 120 palabras por minuto). Discurso vacío, con parafasias semánticas y neologismos. No nota sus errores.",AF.wernicke.speech],
      ordenes:["No cierra los ojos ni saca la lengua a la orden. Sonríe y responde con más jerga. Si el médico le hace el gesto, lo imita."],
      pierre:["Toma los tres papeles, los mira y empieza a doblarlos. No cumple ninguna consigna."],
      repeticion:["Al pedirle repetir «casa» responde otra cosa. La frase larga no la logra.","Tasa... la tasa de la mesa, eso."],
      denominacion:["Ante el reloj usa un neologismo.","Eso es un perlinto, para la hora de la cosa."],
      lectura:["No comprende la orden escrita; lee en voz alta con muchas parafasias."],
      escritura:["Escribe con fluidez y letra normal, pero el texto es jerga sin sentido."],
      motor:["Fuerza conservada en los cuatro miembros. Sin signos piramidales."],
      campo:["Cuadrantopsia homónima superior derecha."],
      articulacion:["Articula sin dificultad; voz normal."]},
  dx:"wernicke",f:[1,0,0],
  topo:["División inferior de la ACM izquierda (T1 posterior, área 22)","División superior de la ACM izquierda (áreas 44-45)","Tronco de la ACM izquierda","Hemisferio cerebeloso derecho"],
  teach:"Fluente, no comprende, no repite. Sin paresia y con defecto visual superior derecho (asa de Meyer): lóbulo temporal, territorio de la división inferior de la ACM."},
 {id:"c3",lvl:"i",who:"Jorge P.",age:58,hand:"Diestro",why:"Desde ayer «se traba al decir algunas palabras».",
  hx:"Diabético. Entiende todo y se da cuenta de sus errores.",vit:"TA 140/80 · FC 76 · vigil",
  ex:{habla:["Habla fluida, con frases de longitud normal y parafasias fonémicas. Se corrige por aproximaciones sucesivas.",AF.conduccion.speech],
      ordenes:["Cumple órdenes simples y complejas sin error."],
      pierre:["Completa la prueba correctamente."],
      repeticion:["Es el déficit más llamativo: en palabras largas y frases introduce parafasias fonémicas y no logra completarlas, aunque sabe lo que quiere decir.","Los au... los autos re... recon... recorren las cal... no, no sale."],
      denominacion:["Llega al nombre por aproximaciones y reconoce sus errores.","Un reco... relo... reloj."],
      lectura:["Comprende lo que lee en silencio; en voz alta comete parafasias fonémicas."],
      escritura:["Escritura con algunos errores en el orden de las letras."],
      motor:["Fuerza conservada. Leve hipoestesia en la mano derecha."],
      articulacion:["Articulación limpia: los errores son de selección de fonemas, no motores."]},
  dx:"conduccion",f:[1,1,0],
  topo:["Fascículo arcuato / opérculo parietal izquierdo (supramarginal)","Giro frontal inferior izquierdo","Cara medial del lóbulo frontal izquierdo (AMS)","Esplenio del cuerpo calloso"],
  teach:"Comprende bien y habla fluido, pero no puede repetir. Clásicamente se explica por la desconexión entre Wernicke y Broca a nivel del fascículo arcuato."},
 {id:"c4",lvl:"b",who:"Antonia R.",age:78,hand:"Diestra",why:"Llega a la guardia con «la mitad del cuerpo dormida» y sin poder hablar.",
  hx:"FA permanente. Suspendió el anticoagulante hace un mes.",vit:"TA 170/95 · FC 104 irregular · ojos abiertos, atenta",
  ex:{habla:["Prácticamente muda. Solo emite una sílaba estereotipada ante cualquier pregunta.",AF.global.speech],
      ordenes:["No cumple órdenes verbales simples. Solo responde a gestos muy evidentes."],
      pierre:["No comprende la consigna."],
      repeticion:["No logra repetir ni monosílabos.","To... to."],
      denominacion:["No denomina ningún objeto."],
      lectura:["No comprende material escrito."],
      escritura:["No escribe, tampoco con la mano izquierda."],
      motor:["Hemiplejía derecha completa faciobraquiocrural y hemianestesia derecha. Desviación de la mirada a la izquierda."],
      campo:["Hemianopsia homónima derecha: no parpadea ante la amenaza desde la derecha."],
      articulacion:["No es posible evaluarla: no produce habla voluntaria."]},
  dx:"global",f:[0,0,0],
  topo:["Tronco de la ACM izquierda o carótida interna izquierda","División inferior de la ACM izquierda","Arteria basilar","Arteria cerebral anterior izquierda"],
  teach:"Todo alterado más la tríada hemiplejía, hemianestesia y hemianopsia derechas: infarto de todo el territorio de la ACM izquierda."},
 {id:"c5",lvl:"i",who:"Néstor A.",age:66,hand:"Diestro",why:"Desde hace 2 días «casi no habla», está apático y la pierna derecha está débil.",
  hx:"Hipertenso y dislipémico.",vit:"TA 155/90 · FC 80 · vigil, poco reactivo",
  ex:{habla:["Habla muy escasa, con latencias largas y respuestas de una o dos palabras. No inicia la conversación. La gramática de lo poco que dice es aceptable.",AF.tcmotora.speech],
      ordenes:["Cumple órdenes simples y complejas."],
      pierre:["Completa la prueba correctamente."],
      repeticion:["Repite frases largas de forma impecable, a una velocidad que contrasta con su habla espontánea.","Los autos recorren las calles a gran velocidad."],
      denominacion:["Denomina con latencia, pero correctamente."],
      lectura:["Lee y comprende."],
      escritura:["Escribe poco: frases cortas y correctas."],
      motor:["Paresia a predominio crural derecho (MI 3/5, MS 4+/5), Babinski derecho y reflejo de prensión (grasping) en la mano derecha."]},
  dx:"tcmotora",f:[0,1,1],
  topo:["Frontal medial izquierdo / AMS (territorio de la ACA) o frontera ACA-ACM","División inferior de la ACM izquierda","Fascículo arcuato","Giro angular izquierdo"],
  teach:"No fluente pero repite perfecto: transcortical. La paresia crural y el grasping ubican la lesión en territorio de la ACA (área motora suplementaria) o en la frontera ACA-ACM."},
 {id:"c6",lvl:"a",who:"Rosa D.",age:74,hand:"Diestra",why:"Habla mucho pero «no entiende lo que le dicen».",
  hx:"Paro cardíaco recuperado hace una semana (hipoperfusión).",vit:"TA 110/70 · FC 88 · vigil",
  ex:{habla:["Habla fluida, con parafasias semánticas y discurso poco informativo. Tiende a repetir las preguntas del examinador (ecolalia).",AF.tcsensorial.speech],
      ordenes:["No cumple órdenes; repite la orden en voz alta en lugar de ejecutarla.","Cierre los ojos... cierre los ojos."],
      pierre:["Repite la consigna textualmente, pero no la ejecuta."],
      repeticion:["Repite frases largas con exactitud, aun sin entender su significado.","Los autos recorren las calles a gran velocidad."],
      denominacion:["Denominación muy alterada, con parafasias semánticas.","Eso es una lapicera."],
      lectura:["Lee en voz alta, pero no comprende lo que lee."],
      escritura:["Escritura fluida con errores semánticos."],
      motor:["Sin paresia."],
      campo:["Hemianopsia homónima derecha."]},
  dx:"tcsensorial",f:[1,0,1],
  topo:["Zona limítrofe ACM-ACP izquierda (temporo-parieto-occipital)","Giro frontal inferior izquierdo","Tronco de la ACM izquierda","Arteria cerebral anterior izquierda"],
  teach:"Parece un Wernicke, pero repite bien. La hipoperfusión del paro dañó la zona limítrofe posterior y respetó el circuito perisilviano."},
 {id:"c7",lvl:"i",who:"Carlos B.",age:60,hand:"Diestro",why:"Tras un ACV hace 3 semanas, persiste que «no le salen los nombres de las cosas».",
  hx:"Se recuperó bien del resto de los síntomas.",vit:"TA 130/80 · FC 72 · vigil",
  ex:{habla:["Habla fluida y gramatical, con pausas para buscar palabras y circunloquios.",AF.anomica.speech],
      repeticion:["Repite frases largas sin errores.","Los autos recorren las calles a gran velocidad."],
      denominacion:["No encuentra el nombre; lo reconoce cuando se lo ofrecen.","Esto sirve para ver la hora, lo uso en la muñeca... no me sale."],
      escritura:["Escribe bien, con alguna palabra faltante."]},
  dx:"anomica",f:[1,1,1],
  topo:["Red del lenguaje fuera del eje perisilviano (giro angular o temporal inferior izquierdo); poco localizadora","División superior de la ACM izquierda","Tronco de la ACM izquierda","Hemisferio cerebeloso izquierdo"],
  teach:"Fluente, comprende y repite: queda la anómica. Es la afasia residual más frecuente tras la recuperación de otras y localiza poco."},
 {id:"c8",lvl:"a",who:"Hilda F.",age:69,hand:"Diestra",why:"Recuperó la conciencia tras una intoxicación, pero «no se comunica».",
  hx:"Intoxicación por monóxido de carbono con hipoxia prolongada.",vit:"TA 120/75 · FC 90 · vigil, mirada vaga",
  ex:{habla:["Casi no habla espontáneamente. Repite de forma automática lo que oye.",AF.tcmixta.speech],
      ordenes:["No cumple órdenes; las repite."],
      pierre:["No comprende la consigna; repite partes de ella."],
      repeticion:["Repite frases completas con exactitud.","Los autos recorren las calles a gran velocidad."],
      denominacion:["No denomina."],
      lectura:["No comprende lo escrito."],
      escritura:["No escribe espontáneamente."],
      motor:["Debilidad proximal de ambos brazos, sin otros signos focales."]},
  dx:"tcmixta",f:[0,0,1],
  topo:["Zonas limítrofes ACA-ACM y ACM-ACP (aislamiento del área del lenguaje)","Fascículo arcuato","División superior de la ACM izquierda","Esplenio del cuerpo calloso"],
  teach:"No fluente, no comprende, pero repite: aislamiento del área del lenguaje. El circuito perisilviano quedó intacto pero desconectado del resto de la corteza."},
 {id:"c9",lvl:"i",who:"Martín S.",age:45,hand:"Diestro",why:"Desde ayer habla «como borracho» y camina inestable. No tomó alcohol.",
  hx:"Tabaquista. Hipertenso sin tratamiento.",vit:"TA 175/100 · FC 84 · vigil",
  ex:{habla:["Contenido normal, ordenado y gramatical. La articulación es lenta, entrecortada y con énfasis explosivos (habla escandida).","Ayer... a la tar-de... em-pe-cé... a ca-mi-nar... co-mo... ma-re-a-do."],
      repeticion:["Repite la frase completa, sin errores de contenido, con la misma articulación escandida."],
      lectura:["Lee y comprende; en voz alta, escandido."],
      escritura:["Escribe una oración correcta, con letra grande e irregular (megalografía)."],
      motor:["Fuerza 5/5. Dismetría índice-nariz, adiadococinesia y temblor intencional a izquierda. Romberg negativo, marcha atáxica."],
      articulacion:["Diadococinesia oral (pa-ta-ka) lenta e irregular. Variaciones bruscas del volumen de la voz.","Pa... TA... ka... pa... ta... KA."]},
  dx:"disartria",f:null,key:[["habla"],["articulacion"],["ordenes","pierre"],["escritura","denominacion"]],sup:["repeticion","lectura","motor","campo"],
  clue:"Comprende, denomina y escribe bien: el lenguaje está intacto. Falla la ejecución motora del habla.",
  topo:["Hemisferio cerebeloso izquierdo y sus vías","Giro frontal inferior izquierdo","División inferior de la ACM izquierda","Nervio laríngeo recurrente"],
  teach:"Es disartria, no afasia. La dismetría del lado izquierdo ubica la lesión en el hemisferio cerebeloso izquierdo: el cerebelo da signos homolaterales."},
 {id:"c10",lvl:"a",who:"Susana L.",age:63,hand:"Diestra",why:"Desde hace dos días «no puede leer el diario». Cambió los anteojos y siguió igual.",
  hx:"Consultó primero al oftalmólogo: agudeza visual normal.",vit:"TA 145/85 · FC 70 · vigil",
  ex:{habla:["Habla fluida, sin parafasias.","Veo las letras pero no sé qué dicen, es rarísimo."],
      lectura:["No puede leer palabras; a veces identifica letras sueltas deletreando con lentitud.","Ce... a... ese... a... ¿casa?"],
      escritura:["Escribe al dictado una oración completa sin errores. Cuando se le pide que la lea, no puede leer lo que acaba de escribir."],
      campo:["Hemianopsia homónima derecha."]},
  dx:"alexia",f:null,key:[["lectura"],["escritura"],["habla"]],sup:["ordenes","pierre","repeticion","denominacion","campo","motor"],
  clue:"Habla, comprende y escribe; solo no lee, ni siquiera lo que ella misma escribió.",
  topo:["ACP izquierda: corteza occipital izquierda + esplenio del cuerpo calloso","Giro angular izquierdo aislado","División superior de la ACM izquierda","Quiasma óptico"],
  teach:"Alexia sin agrafia, el primer síndrome de desconexión descrito (Dejerine). Lo que ve el hemisferio derecho no llega al giro angular izquierdo porque el esplenio está lesionado."},
 {id:"c11",lvl:"a",who:"Diego T.",age:52,hand:"Diestro",why:"Contador. Desde ayer «no puede hacer cuentas» ni escribir bien en el trabajo.",
  hx:"Sin antecedentes relevantes.",vit:"TA 135/85 · FC 78 · vigil",
  ex:{habla:["Habla fluida; leve dificultad para encontrar algunas palabras."],
      denominacion:["Denomina con alguna latencia."],
      lectura:["Lee con algunos errores."],
      escritura:["No logra escribir una oración: omite y confunde letras, aunque la fuerza de la mano es normal."],
      gerstmann:["No resuelve 7 × 8 ni 23 + 18. No señala su dedo anular ni el índice del examinador. Confunde su mano derecha con la izquierda."]},
  dx:"gerstmann",f:null,key:[["gerstmann"],["escritura"],["habla"]],sup:["ordenes","pierre","repeticion","denominacion","lectura","motor","campo"],
  clue:"Agrafia, acalculia, agnosia digital y desorientación derecha-izquierda, con lenguaje oral casi conservado.",
  topo:["Giro angular del lóbulo parietal izquierdo (área 39)","Lóbulo parietal derecho","Giro frontal inferior izquierdo","Frontal medial izquierdo"],
  teach:"Tétrada de Gerstmann por lesión del giro angular dominante. Distinguila de una afasia: el habla y la comprensión están casi intactas."},
 {id:"c12",lvl:"i",who:"Olga V.",age:55,hand:"Diestra",why:"Hace un mes la voz «se le puso ronca y como doble».",
  hx:"Estenosis mitral conocida, con disnea de esfuerzo.",vit:"TA 120/70 · FC 96 irregular · vigil",
  ex:{habla:["Lenguaje normal en contenido y gramática. Voz ronca y débil, con un tono doble al hablar fuerte.","Desde hace un mes la voz se me pone así, ronca, y me canso al hablar."],
      articulacion:["Consonantes bien articuladas (pa-ta-ka correcto). Lo alterado es la voz: disfonía bitonal."]},
  dx:"disfonia",f:null,key:[["articulacion"],["habla"],["ordenes","pierre"]],sup:["repeticion","denominacion","motor","escritura","lectura"],
  clue:"Lenguaje y articulación conservados; falla la voz.",
  topo:["Nervio laríngeo recurrente izquierdo comprimido por la aurícula izquierda (síndrome de Ortner)","Núcleo ambiguo bulbar","Giro frontal inferior izquierdo","Hemisferio cerebeloso"],
  teach:"No es afasia ni disartria: la falla es laríngea. La aurícula izquierda dilatada por la estenosis mitral comprime el recurrente izquierdo (síndrome de Ortner)."}
];

/* ======================= HELPERS ======================= */
const $ = s=>document.querySelector(s);
const h = (tag,attrs={},html="")=>{const e=document.createElement(tag);for(const k in attrs){if(k==="class")e.className=attrs[k];else if(k.startsWith("on"))e.addEventListener(k.slice(2),attrs[k]);else e.setAttribute(k,attrs[k]);}if(html)e.innerHTML=html;return e};
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const trio = code=>`<span class="trio" aria-label="Fluencia ${code[0]==="1"?"sí":"no"}, comprensión ${code[1]==="1"?"sí":"no"}, repetición ${code[2]==="1"?"sí":"no"}">${["F","C","R"].map((l,i)=>`<span class="${code[i]==="1"?"y":"n"}">${l}${code[i]==="1"?"✓":"✗"}</span>`).join("")}</span>`;
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>t.hidden=true,2600)}

/* ---- voice ---- */
const PLAYICON='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11 5.5c1 .8 1 4.2 0 5M12.8 4c2 1.6 2 6.4 0 8" stroke="currentColor" fill="none" stroke-width="1.3" stroke-linecap="round"/></svg>';
let voice=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices();const pref=["es-AR","es-419","es-US","es-MX","es-ES"];for(const p of pref){const v=vs.find(v=>v.lang&&v.lang.replace("_","-").toLowerCase().startsWith(p.toLowerCase()));if(v){voice=v;return}}voice=vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith("es"))||null}catch(e){}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
function speak(text,rate=1){
  if(!("speechSynthesis" in window)){toast("Este navegador no tiene voz sintética. Leé la transcripción.");return}
  try{speechSynthesis.cancel();
    const parts=text.split(/\.\.\.|…/).map(s=>s.trim()).filter(Boolean);
    parts.forEach(p=>{const u=new SpeechSynthesisUtterance(p);u.lang=voice?voice.lang:"es-AR";if(voice)u.voice=voice;u.rate=rate;speechSynthesis.speak(u)});
    if(!voice)toast("No encontré una voz en español en este dispositivo; puede sonar con acento.");
  }catch(e){toast("No se pudo reproducir la voz.")}
}
const playBtn=(text,rate)=>{const b=h("button",{class:"play",type:"button","aria-label":"Escuchar al paciente"},PLAYICON+"Escuchar");b.addEventListener("click",()=>speak(text,rate));return b};
const speechBlock=(text,rate,label="Transcripción")=>{const d=h("div",{class:"speech"});const l=h("div",{class:"lbl"},`<span class="eyebrow">${label}</span>`);l.append(playBtn(text,rate));d.append(l,h("q",{},esc(text)));return d};

/* ======================= RED ======================= */
const sel={f:null,c:null,r:null};
const QS=[["f","¿Es fluente?",">50 palabras/min, sin esfuerzo","Fluente","No fluente"],["c","¿Comprende?","Órdenes simples, Pierre Marie","Comprende","No comprende"],["r","¿Repite?","«Los autos recorren...»","Repite","No repite"]];
function renderQ(){
  const row=$("#qrow");row.innerHTML="";
  QS.forEach(([k,t,hint,yes,no],i)=>{
    const q=h("div",{class:"q"},`<span class="num">PASO ${i+1}</span><span class="qt">${t}</span><span class="hint">${hint}</span>`);
    const seg=h("div",{class:"seg",role:"group","aria-label":t});
    [[1,yes],[0,no]].forEach(([v,lab])=>{const b=h("button",{type:"button","aria-pressed":String(sel[k]===v)},lab);b.addEventListener("click",()=>{sel[k]=sel[k]===v?null:v;update()});seg.append(b)});
    q.append(seg);row.append(q);
  });
}
function codeOf(){return (sel.f===null||sel.c===null||sel.r===null)?null:`${sel.f}${sel.c}${sel.r}`}
function renderResult(){
  const box=$("#result");const code=codeOf();box.innerHTML="";
  if(!code){const done=[sel.f,sel.c,sel.r].filter(v=>v!==null).length;
    const cand=ORDER.filter(k=>{const c=AF[k].code;return (sel.f===null||+c[0]===sel.f)&&(sel.c===null||+c[1]===sel.c)&&(sel.r===null||+c[2]===sel.r)});
    box.append(h("div",{class:"panel"},`<span class="eyebrow">${done} de 3 respondidas</span><p style="margin-top:6px">Quedan <b>${cand.length}</b> posibilidades: ${cand.map(k=>AF[k].name).join(" · ")}.</p>`));return}
  const k=ORDER.find(k=>AF[k].code===code);const a=AF[k];
  const card=h("div",{class:"result"});
  const left=h("div",{class:"block",style:"gap:12px"},`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${trio(a.code)}<span class="eyebrow">${a.fam==="peri"?"Perisilviana":a.fam==="trans"?"Transcortical":"Fuera del eje perisilviano"}</span></div><span class="name">${a.name}</span><span class="twin">Gemela: ${AF[a.twin].name} (${a.fam==="trans"?"no repite":"repite"})</span><div class="mnemo">${a.mnemo}</div>`);
  left.append(speechBlock(a.speech,a.rate,"Así suena"));
  const right=h("dl",{class:"facts"},`<dt>Lesión</dt><dd>${a.lesion}</dd><dt>Arteria</dt><dd>${a.terr}</dd><dt>Acompaña</dt><dd>${a.signs}</dd><dt>¿Lo nota?</dt><dd>${a.aware}</dd><dt>Nombra</dt><dd>${a.den}</dd><dt>Lee</dt><dd>${a.lec}</dd><dt>Escribe</dt><dd>${a.esc}</dd>`);
  card.append(left,right);box.append(card);
}
function leafHTML(k){const a=AF[k];return `<span class="ln">${a.name.replace("Afasia ","").replace(/^de /,"")}</span><span class="rp">${a.code[2]==="1"?"repite ✓":"no repite ✗"}</span><span class="lt">${a.terr.split(/[(;,]/)[0]}</span>`}
function renderTree(){
  const t=$("#tree");
  const leaf=(k)=>`<button type="button" class="leaf ${AF[k].fam}" data-k="${k}">${leafHTML(k)}</button>`;
  const sub=(f)=>[1,0].map(c=>{const ks=ORDER.filter(k=>AF[k].code.startsWith(`${f}${c}`)).sort((a,b)=>AF[b].code[2]-AF[a].code[2]);
    return `<div class="br" data-p="${f}${c}"><div class="node" data-n="${f}${c}">${c?"Comprende":"No comprende"}</div><div class="leaves">${ks.map(leaf).join("")}</div></div>`}).join("");
  t.innerHTML=`<div class="node root" data-n="root">Afasia<small>lesión adquirida, hemisferio dominante</small></div><div class="stem"></div>
  <div class="branches">${[1,0].map(f=>`<div class="br" data-p="${f}"><div class="node" data-n="${f}">${f?"Fluente":"No fluente"}<small>${f?"> 50 pal/min · posterior":"< 50 pal/min · anterior"}</small></div><div class="sub">${sub(f)}</div></div>`).join("")}</div>`;
  t.querySelectorAll(".leaf").forEach(b=>b.addEventListener("click",()=>{const c=AF[b.dataset.k].code;sel.f=+c[0];sel.c=+c[1];sel.r=+c[2];update();$("#qrow").scrollIntoView({behavior:"smooth",block:"start"})}));
}
function highlightTree(){
  const t=$("#tree");t.querySelectorAll(".on,.dim").forEach(e=>e.classList.remove("on","dim"));
  if(sel.f===null&&sel.c===null&&sel.r===null)return;
  t.querySelectorAll(".node[data-n]").forEach(n=>{const id=n.dataset.n;if(id==="root"){n.classList.add("on");return}
    const ok=(sel.f===null||+id[0]===sel.f)&&(id.length<2||sel.c===null||+id[1]===sel.c);
    const exact=(+id[0]===sel.f)&&(id.length<2||+id[1]===sel.c);
    n.classList.add(exact?"on":ok?"x":"dim")});
  t.querySelectorAll(".leaf").forEach(l=>{const c=AF[l.dataset.k].code;
    const ok=(sel.f===null||+c[0]===sel.f)&&(sel.c===null||+c[1]===sel.c)&&(sel.r===null||+c[2]===sel.r);
    l.classList.add(ok?(codeOf()?"on":"x"):"dim")});
}
function update(){renderQ();renderResult();highlightTree()}
function renderTwins(){
  const pairs=[["broca","tcmotora"],["wernicke","tcsensorial"],["global","tcmixta"],["conduccion","anomica"]];
  const tags=["Comprende y no fluye","Fluye y no comprende","Ni fluye ni comprende","Fluye y comprende"];
  $("#twins").innerHTML=pairs.map(([a,b],i)=>`<div class="twin-card"><span class="eyebrow">${tags[i]}</span><div class="pair"><b>${AF[a].name.replace("Afasia ","")}</b>${trio(AF[a].code)}<b>${AF[b].name.replace("Afasia ","")}</b>${trio(AF[b].code)}</div><span class="tag">${i===3?"La anómica es la conducción que logra repetir: solo le queda la falla para nombrar.":"Misma fluencia y comprensión; la transcortical <b>sí repite</b>."}</span></div>`).join("");
}

/* ======================= CUADRO ======================= */
function mk(v){const s=String(v);const c=s.startsWith("✓")?"y":s.startsWith("✗")?"n":"";return `<span class="mk ${c}" style="${c?"":"background:var(--amber-soft);color:var(--amber)"}">${esc(s)}</span>`}
function renderMaster(){
  const rows=[["Perisilvianas: no repiten",["broca","wernicke","conduccion","global"]],["Transcorticales: repiten",["tcmotora","tcsensorial","tcmixta"]],["Fuera del eje",["anomica"]]];
  let html=`<thead><tr><th>Afasia</th><th>F · C · R</th><th>Nombra</th><th>Lee</th><th>Escribe</th><th>Lesión</th><th>Arteria</th><th>Acompaña</th><th>¿Lo nota?</th><th>Clave para recordar</th></tr></thead><tbody>`;
  rows.forEach(([g,ks])=>{html+=`<tr class="grp"><td>${g}</td><td colspan="9"></td></tr>`;
    ks.forEach(k=>{const a=AF[k];html+=`<tr><td class="an">${a.name.replace("Afasia ","")}</td><td>${trio(a.code)}</td><td>${mk(a.den)}</td><td>${mk(a.lec)}</td><td>${mk(a.esc)}</td><td>${a.lesion}</td><td>${a.terr}</td><td>${a.signs}</td><td>${a.aware}</td><td class="key">${a.key}</td></tr>`})});
  $("#master").innerHTML=html+"</tbody>";
}
let glCat="Todos";
const norm=t=>t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
function renderGloss(){
  const cats=["Todos",...new Set(GLOSS.map(g=>g[1]))];
  $("#gl-cats").innerHTML="";
  cats.forEach(c=>{const b=h("button",{class:"opt",type:"button","aria-pressed":String(c===glCat)},c);b.addEventListener("click",()=>{glCat=c;renderGloss()});$("#gl-cats").append(b)});
  const q=norm($("#gl-q").value.trim());
  const list=GLOSS.filter(g=>(glCat==="Todos"||g[1]===glCat)&&(!q||norm(g[0]+" "+g[2]).includes(q))).sort((a,b)=>a[0].localeCompare(b[0],"es"));
  $("#gl-count").textContent=`${list.length} término${list.length===1?"":"s"}`;
  $("#gloss").innerHTML=list.length?list.map(([t,c,d,ex])=>`<div><span class="cat">${c}</span><dt>${t}</dt><dd>${d}${ex?` <span class="ex">${ex}</span>`:""}</dd></div>`).join(""):`<div><dd>No encontré «${esc($("#gl-q").value)}». Probá con otra palabra.</dd></div>`;
}
$("#gl-q").addEventListener("input",renderGloss);

/* ======================= MAPA ======================= */
const REG={
 broca:{t:"Área de Broca",ba:"Áreas 44 y 45",w:"Pie de la 3.ª circunvolución frontal (giro frontal inferior)",f:"Programación motora y sintaxis del habla.",l:"Afasia de Broca: no fluente, comprende, no repite.",a:"División superior de la ACM",af:"broca",col:"var(--accent)"},
 wernicke:{t:"Área de Wernicke",ba:"Área 22",w:"Tercio posterior de la 1.ª circunvolución temporal (T1)",f:"Comprensión auditiva y selección semántica de las palabras.",l:"Afasia de Wernicke: fluente, no comprende, no repite.",a:"División inferior de la ACM",af:"wernicke",col:"var(--teal)"},
 arcuato:{t:"Fascículo arcuato",ba:"Sustancia blanca",w:"Profundo al opérculo parietotemporal, rodea el extremo posterior de la cisura de Silvio",f:"Conecta Wernicke con Broca: lo que se oye llega a la boca. Base de la repetición.",l:"Afasia de conducción: fluente, comprende, no repite.",a:"Ramas posteriores de la ACM",af:"conduccion",col:"var(--amber)"},
 angular:{t:"Giro angular",ba:"Área 39",w:"Lóbulo parietal inferior, alrededor del final del surco temporal superior",f:"Integra lo visual con el lenguaje: lectura, escritura y cálculo.",l:"Síndrome de Gerstmann; alexia con agrafia; también anomia.",a:"ACM (ramas posteriores)",col:"var(--violet)"},
 heschl:{t:"Corteza auditiva primaria (Heschl)",ba:"Áreas 41 y 42",w:"Cara superior de T1, dentro de la cisura de Silvio",f:"Recibe la información auditiva y la entrega a Wernicke.",l:"Lesión bilateral: sordera cortical. Unilateral: poco déficit.",a:"ACM",col:"var(--teal)"},
 motora:{t:"Corteza motora primaria",ba:"Área 4",w:"Circunvolución precentral",f:"Homúnculo de Penfield. La cara y la mano están justo por encima de Broca.",l:"Por eso Broca trae hemiparesia faciobraquial derecha.",a:"ACM (cara y brazo) · ACA (pierna, cara medial)",col:"var(--slate)"},
 visual:{t:"Corteza visual",ba:"Áreas 17, 18 y 19",w:"Polo occipital y cara medial (cisura calcarina)",f:"Visión primaria y asociación visual.",l:"Hemianopsia. Con el esplenio del cuerpo calloso: alexia sin agrafia.",a:"Arteria cerebral posterior",col:"var(--slate)"},
 ams:{t:"Área motora suplementaria",ba:"Área 6 medial",w:"Cara medial del lóbulo frontal (no se ve en vista lateral)",f:"Inicia el habla voluntaria.",l:"Afasia transcortical motora: no fluente, comprende, repite; con paresia crural.",a:"Arteria cerebral anterior",af:"tcmotora",col:"var(--slate)"},
 wsA:{t:"Frontera ACA-ACM",ba:"Zona limítrofe anterior",w:"Frontal, entre los territorios de la ACA y la ACM",f:"Primera en sufrir con la hipoperfusión.",l:"Transcortical motora.",a:"Limítrofe ACA-ACM",af:"tcmotora",col:"var(--ink)"},
 wsP:{t:"Frontera ACM-ACP",ba:"Zona limítrofe posterior",w:"Temporo-parieto-occipital",f:"Desconecta Wernicke del resto de la corteza sin romper el circuito de repetición.",l:"Transcortical sensorial. Si fallan ambas fronteras: transcortical mixta.",a:"Limítrofe ACM-ACP",af:"tcsensorial",col:"var(--ink)"}
};
let layer="areas",selReg="broca";
const BRAIN="M78 238 C56 178 86 104 160 70 C236 40 336 34 412 52 C492 70 550 117 564 182 C576 234 558 270 522 288 C492 302 457 302 432 298 C407 320 362 336 312 336 C264 336 224 320 210 294 C200 276 207 260 224 254 C186 262 122 264 78 238 Z";
function renderBrain(){
  const s=$("#brain");const areas=layer==="areas";
  const reg=(id,shape,lx,ly,label)=>`<g class="rg ${selReg===id?"sel":""}" data-r="${id}" tabindex="0" role="button" aria-label="${REG[id].t}">${shape}${label?`<text class="lbl-svg" x="${lx}" y="${ly}" text-anchor="middle">${label}</text>`:""}</g>`;
  let g=`<defs><clipPath id="cp"><path d="${BRAIN}"/></clipPath>
  <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="none"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink)" stroke-width="1.6" opacity=".55"/></pattern>
  <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--amber)"/></marker></defs>`;
  g+=`<path d="${BRAIN}" fill="${areas?"var(--brain)":"var(--acm)"}" stroke="var(--brain-line)" stroke-width="2"/>`;
  if(!areas){
    g+=`<g clip-path="url(#cp)"><path d="M70 150 C140 50 330 10 520 80" stroke="var(--aca)" stroke-width="70" fill="none"/>
      <ellipse cx="560" cy="235" rx="95" ry="85" fill="var(--acp)"/><path d="M300 350 C390 345 460 320 540 285" stroke="var(--acp)" stroke-width="44" fill="none"/></g>`;
  }
  // sulci
  g+=`<path d="M222 254 C272 240 330 230 392 220 C424 214 446 198 462 182" fill="none" stroke="var(--brain-line)" stroke-width="2.2"/>
  <path d="M336 44 C324 92 350 132 330 172 C320 196 334 210 326 228" fill="none" stroke="var(--brain-line)" stroke-width="2"/>
  <path d="M250 300 C320 288 400 276 470 250" fill="none" stroke="var(--brain-line)" stroke-width="1.2" opacity=".6"/>
  <path d="M130 150 C190 130 250 125 300 130" fill="none" stroke="var(--brain-line)" stroke-width="1.2" opacity=".6"/>`;
  if(areas){
    g+=reg("motora",`<path class="shape" d="M306 46 C294 94 320 134 300 174 C292 196 304 212 298 232" fill="none" stroke="var(--slate)" stroke-width="20" stroke-linecap="round" opacity=".55"/>`,282,64,"4");
    g+=reg("broca",`<path class="shape" d="M196 228 C200 200 238 190 268 200 C288 208 286 236 262 244 C236 252 200 250 196 228Z" fill="var(--accent)" opacity=".85"/>`,240,225,"44·45");
    g+=reg("heschl",`<ellipse class="shape" cx="346" cy="236" rx="22" ry="9" fill="var(--teal)" opacity=".45"/>`,346,256,"41·42");
    g+=reg("wernicke",`<path class="shape" d="M372 236 C398 222 446 224 452 244 C458 266 418 278 388 272 C364 266 356 246 372 236Z" fill="var(--teal)" opacity=".85"/>`,410,254,"22");
    g+=reg("angular",`<ellipse class="shape" cx="486" cy="190" rx="34" ry="26" fill="var(--violet)" opacity=".75"/>`,486,194,"39");
    g+=reg("visual",`<path class="shape" d="M540 160 C566 190 568 240 544 274 C526 262 518 196 540 160Z" fill="var(--slate)" opacity=".55"/>`,560,218,"17");
    g+=reg("arcuato",`<path class="shape" d="M400 250 C452 246 476 206 444 186 C400 160 310 182 262 210" fill="none" stroke="var(--amber)" stroke-width="5" stroke-dasharray="9 6" marker-end="url(#arr)"/><path d="M400 250 C452 246 476 206 444 186 C400 160 310 182 262 210" fill="none" stroke="transparent" stroke-width="18"/>`,388,172,"arcuato");
    g+=reg("ams",`<circle class="shape" cx="290" cy="34" r="15" fill="none" stroke="var(--slate)" stroke-width="2" stroke-dasharray="4 3"/>`,290,18,"AMS (medial)");
  }else{
    g+=reg("wsA",`<path class="shape" d="M118 128 C170 88 250 70 330 72 L326 100 C252 100 186 116 140 150Z" fill="url(#hatch)" stroke="var(--ink)" stroke-width="1"/>`,226,112,"ACA-ACM");
    g+=reg("wsP",`<path class="shape" d="M440 150 C470 150 486 200 470 250 C458 290 420 306 392 306 L404 282 C436 276 448 246 450 214 C452 190 446 168 432 160Z" fill="url(#hatch)" stroke="var(--ink)" stroke-width="1"/>`,474,292,"ACM-ACP");
    g+=`<text class="lbl-svg" x="200" y="62" style="font-weight:500">ACA</text><text class="lbl-svg" x="300" y="200" style="font-weight:500">ACM</text><text class="lbl-svg" x="548" y="246" style="font-weight:500">ACP</text>`;
  }
  g+=`<text class="lbl-svg" x="94" y="360" fill="var(--muted)">◀ frontal</text><text class="lbl-svg" x="520" y="360" fill="var(--muted)">occipital ▶</text>`;
  s.innerHTML=g;
  s.querySelectorAll(".rg").forEach(n=>{const go=()=>{selReg=n.dataset.r;renderBrain();renderInfo()};n.addEventListener("click",go);n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
}
function renderInfo(){
  const r=REG[selReg];const box=$("#info");
  box.innerHTML=`<span class="eyebrow">${r.ba}</span><h3 style="margin:4px 0 6px">${r.t}</h3><p class="where">${r.w}</p>
  <dl class="facts" style="margin-top:14px"><dt>Función</dt><dd>${r.f}</dd><dt>Si se lesiona</dt><dd>${r.l}</dd><dt>Arteria</dt><dd>${r.a}</dd></dl>`;
  if(r.af){const a=AF[r.af];const d=h("div",{style:"margin-top:14px;display:flex;flex-direction:column;gap:10px"});d.append(h("div",{},trio(a.code)));d.append(speechBlock(a.speech,a.rate,a.name));box.append(d)}
}

/* ======================= CONSULTORIO ======================= */
const SKEY="afasias.consultorio.v1";
let prog={};
try{prog=JSON.parse(localStorage.getItem(SKEY)||"{}")||{}}catch(e){prog={}}
const save=()=>{try{localStorage.setItem(SKEY,JSON.stringify(prog))}catch(e){}};
const starsOf=p=>p>=90?3:p>=70?2:p>=40?1:0;
const starHTML=n=>`<span class="stars" aria-label="${n} de 3 estrellas">${[0,1,2].map(i=>i<n?"★":`<span class="off">★</span>`).join("")}</span>`;
function renderStats(){
  const done=CASES.filter(c=>prog[c.id]);const att=done.reduce((s,c)=>s+prog[c.id].n,0);const ok=done.reduce((s,c)=>s+prog[c.id].ok,0);
  const avg=done.length?Math.round(done.reduce((s,c)=>s+prog[c.id].best,0)/done.length):0;
  const st=CASES.reduce((s,c)=>s+(prog[c.id]?starsOf(prog[c.id].best):0),0);
  $("#stats").innerHTML=`<div class="stat"><b>${done.length}/${CASES.length}</b><span>pacientes atendidos</span></div><div class="stat"><b>${att?Math.round(ok/att*100):0}%</b><span>diagnósticos correctos</span></div><div class="stat"><b>${avg}</b><span>mejor puntaje promedio</span></div><div class="stat"><b>${st}/${CASES.length*3}</b><span>estrellas</span></div>`;
}
const LV={b:"Básico",i:"Intermedio",a:"Avanzado"};
function renderCases(){
  $("#cases").innerHTML="";
  CASES.forEach(c=>{const p=prog[c.id];const b=h("button",{class:"case-card",type:"button"},
    `<div class="row"><span class="lvl ${c.lvl}">${LV[c.lvl]}</span>${p?starHTML(starsOf(p.best)):`<span class="eyebrow">Nuevo</span>`}</div><span class="who">${c.who}, ${c.age}</span><span class="why">${c.why}</span>`);
    b.addEventListener("click",()=>openCase(c.id));$("#cases").append(b)});
  renderStats();
}
let cur=null;
function openCase(id){
  const c=CASES.find(x=>x.id===id);
  cur={c,done:[],dx:null,topo:null,order:shuffle([0,1,2,3])};
  $("#c-list").hidden=true;const v=$("#c-case");v.hidden=false;v.innerHTML="";
  const back=h("button",{class:"btn ghost",type:"button",style:"align-self:flex-start"},"← Volver a pacientes");back.addEventListener("click",closeCase);
  const chart=h("dl",{class:"chart"},`<div class="pid"><h3>${c.who}, ${c.age} años</h3><span class="lvl ${c.lvl}">${LV[c.lvl]}</span></div>
   <dt>Motivo</dt><dd>${c.why}</dd><dt>Antecedentes</dt><dd>${c.hx}</dd><dt>Ingreso</dt><dd>${c.vit}</dd><dt>Lateralidad</dt><dd>${c.hand}</dd>`);
  const bench=h("div",{class:"bench"});
  const exams=h("div",{class:"exams",id:"exams"});
  const log=h("div",{class:"log",id:"log"},`<div class="empty" id="empty">Elegí qué examinar. Los hallazgos van a aparecer acá.</div>`);
  bench.append(exams,log);
  v.append(back,chart,bench);
  renderExams();window.scrollTo({top:0,behavior:"smooth"});
}
function renderExams(){
  const e=$("#exams");e.innerHTML="";
  e.append(h("div",{style:"display:flex;justify-content:space-between;align-items:baseline"},`<span class="eyebrow">Exploración</span><span class="clock" id="clock">${cur.done.length} examen${cur.done.length===1?"":"es"}</span>`));
  const list=h("div",{class:"exam-list"});
  EXAMS.forEach(x=>{const b=h("button",{class:"ex-btn"+(cur.done.includes(x.id)?" done":""),type:"button"},`<span>${x.label}</span><span class="ax">${x.ax}</span>`);b.addEventListener("click",()=>runExam(x.id));list.append(b)});
  e.append(list);
  const go=h("button",{class:"btn primary",type:"button",style:"justify-content:center;margin-top:4px"},"Diagnosticar");go.addEventListener("click",openDx);e.append(go);
}
function runExam(id){
  const c=cur.c;const x=EXAMS.find(e=>e.id===id);
  if(cur.done.includes(id)){const el=document.getElementById("en-"+id);if(el)el.scrollIntoView({behavior:"smooth",block:"center"});return}
  cur.done.push(id);
  const r=(c.ex[id])||[NORMAL[id]];const af=c.dx in AF?AF[c.dx]:null;
  const em=$("#empty");if(em)em.remove();
  const en=h("div",{class:"entry",id:"en-"+id},`<div class="eh"><b>${x.label}</b><span class="eyebrow">${x.ax}</span></div><span class="doc">${x.doc}</span><p>${r[0]}</p>`);
  if(r[1]){const rate=id==="habla"&&af?af.rate:(c.id==="c9"?.8:(af?af.rate:1));en.append(speechBlock(r[1],rate,"El paciente"))}
  $("#log").append(en);renderExams();
  if(window.matchMedia("(max-width:820px)").matches)en.scrollIntoView({behavior:"smooth",block:"center"});
}
function openDx(){
  const e=$("#exams");e.innerHTML="";
  const box=h("div",{class:"panel dx"});
  box.append(h("div",{},`<span class="eyebrow">Paso 1 · Diagnóstico sindromático</span>`));
  const o1=h("div",{class:"opts"});
  Object.keys(DXL).forEach(k=>{const b=h("button",{class:"opt",type:"button","aria-pressed":String(cur.dx===k)},DXL[k]);b.addEventListener("click",()=>{cur.dx=k;o1.querySelectorAll(".opt").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true");chk()});o1.append(b)});
  box.append(o1,h("div",{},`<span class="eyebrow">Paso 2 · Topografía</span>`));
  const o2=h("div",{class:"opts col"});
  cur.order.forEach(i=>{const b=h("button",{class:"opt",type:"button","aria-pressed":"false"},cur.c.topo[i]);b.addEventListener("click",()=>{cur.topo=i;o2.querySelectorAll(".opt").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true");chk()});o2.append(b)});
  box.append(o2);
  const row=h("div",{style:"display:flex;gap:8px;flex-wrap:wrap"});
  const ok=h("button",{class:"btn primary",type:"button",disabled:""},"Confirmar diagnóstico");ok.addEventListener("click",finish);
  const bk=h("button",{class:"btn",type:"button"},"Seguir examinando");bk.addEventListener("click",renderExams);
  row.append(ok,bk);box.append(row);
  function chk(){ok.disabled=!(cur.dx&&cur.topo!==null)}
  e.append(box);if(window.matchMedia("(max-width:820px)").matches)box.scrollIntoView({behavior:"smooth",block:"start"});
}
function finish(){
  const c=cur.c;const keys=c.key||KEY_AF;const sup=c.sup||SUP_AF;
  const dxOk=cur.dx===c.dx,topoOk=cur.topo===0;
  const missing=keys.filter(g=>!g.some(e=>cur.done.includes(e)));
  const useful=new Set(keys.flat().concat(sup));
  const extra=cur.done.filter(e=>!useful.has(e));
  let pts=(dxOk?60:0)+(topoOk?25:0)+Math.max(0,15-3*extra.length)-10*missing.length;
  pts=Math.max(0,Math.min(100,pts));
  const p=prog[c.id]||{best:0,n:0,ok:0};p.n++;if(dxOk)p.ok++;p.best=Math.max(p.best,pts);p.last=cur.dx;prog[c.id]=p;save();
  const lbl=id=>EXAMS.find(e=>e.id===id).label;
  const v=$("#c-case");const ex=$("#exams");ex.remove();$(".bench").style.gridTemplateColumns="1fr";
  const fb=h("div",{class:"panel block",style:"gap:16px"});
  fb.innerHTML=`<div class="score"><span class="pts">${pts}</span><div>${starHTML(starsOf(pts))}<p class="note">${pts>=90?"Diagnóstico preciso y exploración eficiente.":pts>=70?"Bien encaminado.":pts>=40?"Revisá el razonamiento.":"Volvé a la red conceptual y reintentá."}</p></div></div>
  <div class="verdict">
   <div class="vline"><span class="mk ${dxOk?"y":"n"}">${dxOk?"✓ +60":"✗ 0"}</span><span>Diagnóstico: <b>${DXL[c.dx]}</b>${dxOk?"":` · elegiste ${DXL[cur.dx]}`}</span></div>
   <div class="vline"><span class="mk ${topoOk?"y":"n"}">${topoOk?"✓ +25":"✗ 0"}</span><span>Topografía: <b>${c.topo[0]}</b></span></div>
   <div class="vline"><span class="mk ${missing.length?"n":"y"}">${missing.length?"−"+missing.length*10:"✓"}</span><span>${missing.length?"Diagnosticaste sin evaluar: "+missing.map(g=>g.map(lbl).join(" o ")).join("; ")+".":"Evaluaste todo lo indispensable."}</span></div>
   <div class="vline"><span class="mk ${extra.length?"n":"y"}">${extra.length?"−"+Math.min(15,extra.length*3):"✓ +15"}</span><span>${extra.length?"Exámenes que no aportaban en este caso: "+extra.map(lbl).join(", ")+".":"Exploración eficiente."}</span></div>
  </div>`;
  const grid=h("div",{class:"feedback"});
  const l=h("div",{class:"block",style:"gap:8px"});
  if(c.f){const code=c.f.join("");l.innerHTML=`<span class="eyebrow">Camino en la red</span><div>${trio(code)}</div><p>${["Fluencia","Comprensión","Repetición"].map((n,i)=>`${n}: <b>${c.f[i]?"conservada":"alterada"}</b>`).join(" · ")} → <b>${AF[c.dx].name}</b></p><div class="mnemo">${AF[c.dx].mnemo}</div>`}
  else{l.innerHTML=`<span class="eyebrow">Hallazgo clave</span><p>${c.clue}</p>`}
  const r=h("div",{class:"block",style:"gap:8px"},`<span class="eyebrow">Perla docente</span><p>${c.teach}</p>`);
  grid.append(l,r);fb.append(grid);
  const row=h("div",{style:"display:flex;gap:8px;flex-wrap:wrap"});
  const nx=h("button",{class:"btn primary",type:"button"},"Próximo paciente");nx.addEventListener("click",()=>openCase(nextCase(c.id)));
  const rt=h("button",{class:"btn",type:"button"},"Reintentar este caso");rt.addEventListener("click",()=>openCase(c.id));
  const bk=h("button",{class:"btn ghost",type:"button"},"Volver a pacientes");bk.addEventListener("click",closeCase);
  row.append(nx,rt,bk);fb.append(row);
  v.append(fb);fb.scrollIntoView({behavior:"smooth",block:"start"});
}
function nextCase(id){const pend=CASES.filter(c=>!prog[c.id]&&c.id!==id);if(pend.length)return pend[0].id;
  const weak=CASES.filter(c=>c.id!==id).sort((a,b)=>(prog[a.id]?.best||0)-(prog[b.id]?.best||0));return weak[0].id}
function closeCase(){try{speechSynthesis.cancel()}catch(e){}$("#c-case").hidden=true;$("#c-list").hidden=false;renderCases();window.scrollTo({top:0})}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
$("#rnd").addEventListener("click",()=>openCase(CASES[Math.floor(Math.random()*CASES.length)].id));
$("#reset").addEventListener("click",()=>{$("#reset-confirm").hidden=false});
$("#reset-no").addEventListener("click",()=>{$("#reset-confirm").hidden=true});
$("#reset-yes").addEventListener("click",()=>{prog={};save();$("#reset-confirm").hidden=true;renderCases();toast("Progreso reiniciado")});

/* ======================= ROUTER ======================= */
const VIEWS=["red","cuadro","mapa","consultorio","diferenciales","glosario"];
function route(){let v=(location.hash||"#red").slice(1);if(!VIEWS.includes(v))v="red";
  VIEWS.forEach(x=>{$("#v-"+x).hidden=x!==v});
  document.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",String(t.dataset.view===v)));
  try{speechSynthesis.cancel()}catch(e){}}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{location.hash=t.dataset.view;window.scrollTo({top:0})}));
window.addEventListener("hashchange",route);
$("#ly-areas").addEventListener("click",()=>{layer="areas";selReg="broca";$("#ly-areas").setAttribute("aria-pressed","true");$("#ly-vasc").setAttribute("aria-pressed","false");renderBrain();renderInfo()});
$("#ly-vasc").addEventListener("click",()=>{layer="vasc";selReg="wsA";$("#ly-vasc").setAttribute("aria-pressed","true");$("#ly-areas").setAttribute("aria-pressed","false");renderBrain();renderInfo()});

/* init: example selection so the page opens in a working state */
sel.f=0;sel.c=1;sel.r=0;
renderTree();update();renderTwins();renderMaster();renderGloss();renderBrain();renderInfo();renderCases();route();
