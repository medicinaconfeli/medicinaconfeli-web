/* Historia clínica interactiva · @medicinaconfeli */
CONTENT["historia-clinica"]=()=>`
<div class="doc hc">${MCF.wm(26)}
<div class="frase"><b>Frase de entrada</b>"La historia clínica es la narración ordenada de los acontecimientos psicofísicos y sociales de una persona. Voy a recorrerla en el orden en que la voy a escribir: anamnesis, examen físico de arriba hacia abajo y de afuera hacia adentro, y el resumen semiológico al final."</div>
<div class="bx key"><h5>Cómo usar esta página</h5><p>Son los <b>60 pasos</b> del examen completo, en el orden de la planilla del Hospital Penna: examino en el mismo orden en que voy a escribir. Abrí cada etapa, tocá cada paso para ver el comentario y tildalo cuando lo hiciste. La regla general: <b>de afuera hacia adentro, de arriba hacia abajo, comparando los dos lados, y lo neurológico al final</b>.</p></div>
<div class="hcbar"><span class="cnt" id="hccnt">0 de 60 pasos</span><span class="prog"><i id="hcprog"></i></span><span class="acts"><button type="button" data-hc="all">Abrir todo</button><button type="button" data-hc="none">Cerrar todo</button><button type="button" data-hc="reset">Reiniciar</button></span></div>
<div class="rail"><a href="#hc-0"><i>0</i>Historia clínica</a><a href="#hc-1"><i>1</i>Impresión general y signos vitales</a><a href="#hc-2"><i>2</i>Piel, faneras y TCS</a><a href="#hc-3"><i>3</i>Cabeza, cuello, adenopatías y columna</a><a href="#hc-4"><i>4</i>Tórax respiratorio</a><a href="#hc-5"><i>5</i>Mamas</a><a href="#hc-6"><i>6</i>Área precordial</a><a href="#hc-7"><i>7</i>Arterial y venoso periférico</a><a href="#hc-8"><i>8</i>Abdomen</a><a href="#hc-9"><i>9</i>Tacto rectal, genitales y locomotor</a><a href="#hc-10"><i>10</i>Fondo de ojo y neurológico</a><a href="#hc-11"><i>11</i>Cierre: resumen semiológico</a></div>

<details class="et" id="hc-0" open><summary><span class="k">0</span><span class="tt"><b>Historia clínica</b><span>Antes de tocar: quién es → por qué vino → qué le pasa → qué le pasó antes → cómo vive → su familia</span></span><span class="ch" data-ch="0">0/10</span></summary>
<div class="body">
<details class="step" data-et="0"><summary><span class="n">1</span><p>Saludo, me presento, me lavo las manos y pido permiso. Me paro a la <b>derecha</b> del paciente.</p><span class="done"><input type="checkbox" data-n="1" aria-label="Marcar el paso 1 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Explicar qué voy a hacer antes de cada maniobra.</div></details>
<details class="step" data-et="0"><summary><span class="n">2</span><p><b>Filiación</b>: nombre, edad, sexo, nacionalidad, residencia, ocupación. Preguntar por viajes recientes.</p><span class="done"><input type="checkbox" data-n="2" aria-label="Marcar el paso 2 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Ocupación y residencia orientan: neumoconiosis, Chagas.</div></details>
<details class="step" data-et="0"><summary><span class="n">3</span><p><b>Motivo de ingreso</b>: síntomas + tiempo de evolución.</p><span class="done"><input type="checkbox" data-n="3" aria-label="Marcar el paso 3 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Nunca un diagnóstico ni «derivado por el Dr. X».</div></details>
<details class="step" data-et="0"><summary><span class="n">4</span><p><b>Enfermedad actual</b>, en orden cronológico; cada síntoma con su <b>ALICIA</b>.</p><span class="done"><input type="checkbox" data-n="4" aria-label="Marcar el paso 4 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Dejo hablar primero; después pregunto dirigido.</div></details>
<details class="step" data-et="0"><summary><span class="n">5</span><p><b>Antecedentes de la enfermedad actual</b>: estudios, tratamientos, internaciones previas.</p><span class="done"><input type="checkbox" data-n="5" aria-label="Marcar el paso 5 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Pedir la HC de la cama y los estudios.</div></details>
<details class="step" data-et="0"><summary><span class="n">6</span><p><b>Síntomas por aparatos</b>, en el orden del Penna: respiratorio, cardiovascular, digestivo, urinario, gineco-obstétrico, osteoarticular, endocrino, neuropsíquico.</p><span class="done"><input type="checkbox" data-n="6" aria-label="Marcar el paso 6 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Cardiovascular: disnea paroxística nocturna, claudicación, HTA (desde cuándo, cifras, tratamiento).</div></details>
<details class="step" data-et="0"><summary><span class="n">7</span><p><b>Antecedentes personales</b>: infancia, adolescencia, hepatitis, asma, alergias, reumatismo, venéreas, traumatismos, cirugías e internaciones.</p><span class="done"><input type="checkbox" data-n="7" aria-label="Marcar el paso 7 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Las alergias a fármacos van resaltadas.</div></details>
<details class="step" data-et="0"><summary><span class="n">8</span><p><b>Hábitos</b>: infusiones, alcohol (tipo y cantidad), tabaco (paquetes/año), medicamentos, drogas.</p><span class="done"><input type="checkbox" data-n="8" aria-label="Marcar el paso 8 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Paq/año = cigarrillos por día × años / 20.</div></details>
<details class="step" data-et="0"><summary><span class="n">9</span><p><b>Medio</b>: ocupaciones, vivienda, escolaridad, servicio militar.</p><span class="done"><input type="checkbox" data-n="9" aria-label="Marcar el paso 9 como hecho"></span></summary>
<div class="tip none">Sin recordatorio extra para este paso.</div></details>
<details class="step" data-et="0"><summary><span class="n">10</span><p><b>Heredofamiliares</b>: padres, hermanos, cónyuge, hijos; DBT, HTA, gota, cardiopatía, enfermedad mental.</p><span class="done"><input type="checkbox" data-n="10" aria-label="Marcar el paso 10 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Edad y causa de muerte de los fallecidos.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Las 3 vueltas</b><div><ul><li><b>Abierta</b>: lo dejo hablar, armo el borrador.</li><li><b>Dirigida</b>: profundizo cada síntoma.</li><li><b>Barrido por aparatos</b>: encuentro lo que no mencionó y registro los negativos.</li></ul></div></div>
<div class="row"><b>ALICIA</b><div><ul><li><b>A</b>parición: cuándo y cómo empezó (súbito o progresivo), qué estaba haciendo.</li><li><b>L</b>ocalización: dónde; que lo señale con el dedo.</li><li><b>I</b>rradiación: hacia dónde se corre.</li><li><b>C</b>arácter: opresivo, punzante, urente, cólico…</li><li><b>I</b>ntensidad: escala 0-10; si le impide dormir o trabajar.</li><li><b>A</b>tenuantes y agravantes, acompañantes y evolución.</li></ul></div></div>
<div class="row"><b>No me olvido</b><div><ul><li>Motivo de ingreso con <b>síntomas + tiempo</b>, nunca un diagnóstico.</li><li><b>Alergias</b> a fármacos.</li><li><b>Medicación habitual</b> con dosis.</li><li>Tabaco en <b>paquetes/año</b> y alcohol en g/día.</li><li>Resumen semiológico <b>en prosa y solo con datos positivos</b>.</li><li>Síndromes nombrados <b>aparato + de qué</b>.</li></ul></div></div>
<div class="row"><b>Datos duros</b><div><ul><li>La anamnesis da el diagnóstico en <b>más del 50 %</b> de los casos.</li><li><b>Paq/año = cigarrillos por día × años / 20</b>.</li><li>Alcohol de riesgo (OMS): &gt; 40-60 g/día en el hombre, &gt; 20-40 g/día en la mujer.</li><li>Diuresis ≈ 1,5 L/día; oliguria &lt; 500 mL; poliuria &gt; 3.000 mL.</li><li>Partes de la HC: anamnesis, examen físico, resumen semiológico, consideraciones diagnósticas, evolución y epicrisis.</li><li>La HC es un documento médico, científico, legal, económico y humano.</li></ul></div></div>
</div>
<div class="rep"><b class="l">Frase de reporte</b><p>«La historia clínica es la narración ordenada de los acontecimientos psicofísicos y sociales de una persona, que surge de la anamnesis, el examen físico y la elaboración intelectual del médico.»</p><p>«Consta de anamnesis, examen físico, resumen semiológico, consideraciones diagnósticas, evolución y epicrisis. La anamnesis es la parte más importante: da el diagnóstico en más de la mitad de los casos.»</p></div>
</div></details>

<details class="et" id="hc-1"><summary><span class="k">1</span><span class="tt"><b>Impresión general y signos vitales</b><span>Desde la puerta: cómo está, cómo se ve, cómo está acostado, de qué está hecho</span></span><span class="ch" data-ch="1">0/7</span></summary>
<div class="body">
<details class="step" data-et="1"><summary><span class="n">11</span><p><b>Conciencia</b>: nivel (vigilia → somnolencia → estupor → coma) y orientación en tiempo, espacio y persona.</p><span class="done"><input type="checkbox" data-n="11" aria-label="Marcar el paso 11 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Glasgow si está alterada: ≤ 8 = coma.</div></details>
<details class="step" data-et="1"><summary><span class="n">12</span><p><b>Facies, actitud y decúbito</b> (indiferente u obligado; activo o pasivo).</p><span class="done"><input type="checkbox" data-n="12" aria-label="Marcar el paso 12 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Ortopnea, plegaria mahometana, trepopnea.</div></details>
<details class="step" data-et="1"><summary><span class="n">13</span><p><b>Hábito</b> constitucional, estado de nutrición, peso y talla (IMC).</p><span class="done"><input type="checkbox" data-n="13" aria-label="Marcar el paso 13 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Peso y talla al principio: si no, me los olvido.</div></details>
<details class="step" data-et="1"><summary><span class="n">14</span><p><b>Hidratación</b>: mucosas, lengua, axilas, signo del pliegue; edema.</p><span class="done"><input type="checkbox" data-n="14" aria-label="Marcar el paso 14 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>El pliegue es poco confiable en ancianos.</div></details>
<details class="step" data-et="1"><summary><span class="n">15</span><p><b>TA en los dos brazos</b> (método palpatorio primero) y ortostatismo si corresponde.</p><span class="done"><input type="checkbox" data-n="15" aria-label="Marcar el paso 15 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Diferencia entre brazos &gt; 10-15 mmHg = patológica.</div></details>
<details class="step" data-et="1"><summary><span class="n">16</span><p><b>Pulso radial</b> (FC, ritmo, amplitud), FR, temperatura axilar y saturación.</p><span class="done"><input type="checkbox" data-n="16" aria-label="Marcar el paso 16 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>FR normal 12-24/min; contar 1 minuto si es irregular.</div></details>
<details class="step" data-et="1"><summary><span class="n">17</span><p><b>Dispositivos</b>: sondas, drenajes, venoclisis.</p><span class="done"><input type="checkbox" data-n="17" aria-label="Marcar el paso 17 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>El Penna tiene un casillero para cada uno.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Inspección</b><div><ul><li><b>Conciencia</b>: nivel y contenido (orientación en las tres esferas).</li><li><b>Facies</b>: compuesta; mitral, neumónica, de luna llena, hipertiroidea, parkinsoniana, del síndrome mediastínico.</li><li><b>Actitud</b>: compuesta; ortopnea, plegaria mahometana, decúbito antálgico.</li><li><b>Decúbito</b>: indiferente u obligado; activo o pasivo; trepopnea.</li><li><b>Hábito</b>: mesolíneo, longilíneo, brevilíneo.</li><li>Marcha si deambula; nutrición (peso, talla, IMC) e hidratación.</li></ul></div></div>
<div class="row"><b>Cómo tomo la TA</b><div><ul><li>Sentado 3-5 min, brazo a la altura del corazón, manguito 2 cm sobre el pliegue del codo.</li><li>Primero <b>método palpatorio</b>: inflar hasta perder el radial + 20-30 mmHg (evita el pozo auscultatorio).</li><li>Después campana sobre la braquial y desinflar a 2 mmHg/s.</li><li><b>Korotkoff</b>: fase I = PAS; fase V = PAD (fase IV en insuficiencia aórtica y estados hipercinéticos).</li><li><b>Ortostatismo</b> en ancianos, diabéticos o sospecha de hipovolemia.</li></ul></div></div>
<div class="row"><b>Maniobras clave</b><div>Método palpatorio de la TA, ortostatismo, signo del pliegue, escala de Glasgow.</div></div>
<div class="row"><b>Datos duros</b><div><ul><li>Glasgow 3-15: ocular 1-4, verbal 1-5, motora 1-6; <b>≤ 8 = coma</b>.</li><li>FR normal <b>12-24/min</b> (≈ 18); FC 60-100 lpm.</li><li>Diferencia de PAS entre brazos ≥ 10 mmHg (Consenso 2025) o &gt; 15 mmHg (Argente) → obstrucción arterial o disección.</li><li>Ortostatismo positivo: caída de PAS ≥ 20 o PAD ≥ 10 mmHg al pararse.</li><li>Consenso 2025: normal &lt; 130/80; limítrofe 130-139/80-89; HTA nivel 1 140-159/90-99; nivel 2 ≥ 160/100; sistólica aislada ≥ 140 con PAD &lt; 90.</li><li>IMC normal 18,5-24,9; obesidad ≥ 30.</li></ul></div></div>
</div>
<figure class="ph"><img src="/img/semio/actitudes.jpg" alt="Las 12 actitudes que más se preguntan, con la patología que las explica." loading="lazy"><figcaption>Las 12 actitudes que más se preguntan, con la patología que las explica.</figcaption></figure>
<div class="rep"><b class="l">Frase de reporte</b><p>«Paciente lúcido, orientado en tiempo, espacio y persona, con facies y actitud compuestas, decúbito dorsal indiferente y activo, hábito mesolíneo, normohidratado y normonutrido (IMC ___). TA ___ en el brazo derecho y ___ en el izquierdo, FC ___ regular, FR ___, temperatura axilar ___, saturación ___ % a aire ambiente.»</p></div>
</div></details>

<details class="et" id="hc-2"><summary><span class="k">2</span><span class="tt"><b>Piel, faneras y TCS</b><span>Color → lesiones → temperatura y humedad → faneras → edema</span></span><span class="ch" data-ch="2">0/4</span></summary>
<div class="body">
<details class="step" data-et="2"><summary><span class="n">18</span><p><b>Color</b>: palidez, ictericia, cianosis (central o periférica), rubicundez.</p><span class="done"><input type="checkbox" data-n="18" aria-label="Marcar el paso 18 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Ictericia con luz natural en la esclera (bilirrubina &gt; 2 mg/dL).</div></details>
<details class="step" data-et="2"><summary><span class="n">19</span><p><b>Lesiones</b>: hematomas, petequias, cicatrices, arañas vasculares, eritema palmar, úlceras, escaras.</p><span class="done"><input type="checkbox" data-n="19" aria-label="Marcar el paso 19 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Escaras en el sacro y los talones si está postrado.</div></details>
<details class="step" data-et="2"><summary><span class="n">20</span><p><b>Temperatura, humedad y trofismo</b>; uñas (acropaquia, ángulo de Lovibond), pelo y vello.</p><span class="done"><input type="checkbox" data-n="20" aria-label="Marcar el paso 20 como hecho"></span></summary>
<div class="tip none">Sin recordatorio extra para este paso.</div></details>
<details class="step" data-et="2"><summary><span class="n">21</span><p><b>TCS</b>: edema (dónde, fóvea, grado), nódulos, tofos, lipomas.</p><span class="done"><input type="checkbox" data-n="21" aria-label="Marcar el paso 21 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Si está en cama, el edema se busca en el sacro.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Maniobras clave</b><div><ul><li><b>Vitropresión</b>: la mácula vascular y la cianosis desaparecen; la púrpura no.</li><li><b>Fóvea (Godet)</b>: presión 10 s sobre un plano óseo (tibia, maléolo, dorso del pie; <b>sacro</b> si está en cama).</li><li><b>Signo del pliegue</b>: poco confiable en ancianos.</li></ul></div></div>
<div class="row"><b>Tipos de edema</b><div><ul><li><b>Cardíaco</b>: bilateral, declive, vespertino, frío, indoloro, con fóvea; con ingurgitación yugular.</li><li><b>Renal</b>: matinal, palpebral, blando, pálido; anasarca en el nefrótico.</li><li><b>Hepático</b>: blando, con ascitis y estigmas de hepatopatía.</li><li><b>Linfedema</b>: asimétrico, duro, sin fóvea, piel de naranja.</li><li><b>Mixedema</b>: sin fóvea, piel seca y áspera (hipotiroidismo; pretibial en Graves).</li></ul></div></div>
<div class="row"><b>No me olvido</b><div><ul><li><b>Edema sacro y escaras</b> en el paciente postrado.</li><li>Ictericia <b>con luz natural</b> en la esclera.</li><li><b>Acropaquia</b>.</li><li><b>Púrpura</b> y petequias (síndrome hemorragíparo).</li><li><b>Arañas vasculares y eritema palmar</b> (hepatopatía crónica).</li></ul></div></div>
<div class="row"><b>Datos duros</b><div><ul><li>Ictericia clínica con bilirrubina <b>&gt; 2 mg/dL</b>.</li><li>Cianosis con Hb reducida <b>&gt; 5 g/dL</b> en capilares.</li><li>Edema grados 1 a 4: el grado 4 deja fóvea de ~1 cm que persiste 2-5 min.</li><li>El aumento de peso precede al edema visible.</li></ul></div></div>
</div>
<figure class="ph"><img src="/img/semio/ictericias.jpg" alt="Coloraciones patológicas: las cuatro ictericias, palidez y cianosis." loading="lazy"><figcaption>Coloraciones patológicas: las cuatro ictericias, palidez y cianosis.</figcaption></figure>
<figure class="ph"><img src="/img/semio/lesiones-primarias.jpg" alt="Lesiones elementales primarias, con el corte de piel al lado." loading="lazy"><figcaption>Lesiones elementales primarias, con el corte de piel al lado.</figcaption></figure>
<figure class="ph"><img src="/img/semio/lesiones-secundarias.jpg" alt="Lesiones secundarias y hemorrágicas. Erosión = solo epidermis; úlcera = dermis, con cicatriz." loading="lazy"><figcaption>Lesiones secundarias y hemorrágicas. Erosión = solo epidermis; úlcera = dermis, con cicatriz.</figcaption></figure>
<figure class="ph"><img src="/img/semio/signos-hepatopatia.jpg" alt="Araña vascular, eritema palmar y estrías." loading="lazy"><figcaption>Araña vascular, eritema palmar y estrías.</figcaption></figure>
<figure class="ph"><img src="/img/semio/unas.jpg" alt="Alteraciones de las uñas: cóncava = ferropenia, hipocratismo = pulmón o corazón, astilla = endocarditis, blanca = albúmina baja." loading="lazy"><figcaption>Alteraciones de las uñas: cóncava = ferropenia, hipocratismo = pulmón o corazón, astilla = endocarditis, blanca = albúmina baja.</figcaption></figure>
<div class="rep"><b class="l">Frase de reporte</b><p>Normal: «Piel normocoloreada, normotérmica e hidratada, sin lesiones; faneras de distribución normal; TCS sin edemas.»</p><p>Patológico: «Edema de miembros inferiores bilateral y simétrico, frío, indoloro, con fóvea grado 2 hasta el tercio medio de la pierna, de predominio vespertino; por sus características es de tipo cardíaco; diferenciales: renal, hepático y venoso.»</p></div>
</div></details>

<details class="et" id="hc-3"><summary><span class="k">3</span><span class="tt"><b>Cabeza, cuello, adenopatías y columna</b><span>Cuello = Y-C-T-T: Yugulares, Carótidas, Tiroides, Tráquea</span></span><span class="ch" data-ch="3">0/8</span></summary>
<div class="body">
<details class="step" data-et="3"><summary><span class="n">22</span><p><b>Ojos</b>: conjuntivas (palidez), escleras (ictericia), pupilas, xantelasmas.</p><span class="done"><input type="checkbox" data-n="22" aria-label="Marcar el paso 22 como hecho"></span></summary>
<div class="tip none">Sin recordatorio extra para este paso.</div></details>
<details class="step" data-et="3"><summary><span class="n">23</span><p><b>Boca</b>: mucosas (hidratación), lengua, dientes, fauces.</p><span class="done"><input type="checkbox" data-n="23" aria-label="Marcar el paso 23 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Cianosis central en la lengua y la mucosa sublingual.</div></details>
<details class="step" data-et="3"><summary><span class="n">24</span><p><b>Yugulares a 45°</b>: ingurgitación, reflujo hepatoyugular, signo de Kussmaul.</p><span class="done"><input type="checkbox" data-n="24" aria-label="Marcar el paso 24 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Los pulsos venosos se miran; los arteriales se palpan.</div></details>
<details class="step" data-et="3"><summary><span class="n">25</span><p><b>Carótidas</b>: palpar de a una y auscultar soplos.</p><span class="done"><input type="checkbox" data-n="25" aria-label="Marcar el paso 25 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Nunca palpar las dos a la vez.</div></details>
<details class="step" data-et="3"><summary><span class="n">26</span><p><b>Tiroides</b>: inspección con deglución; palpación (De Quervain de atrás, Lahey o Crile de adelante); auscultación.</p><span class="done"><input type="checkbox" data-n="26" aria-label="Marcar el paso 26 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Pemberton si hay bocio.</div></details>
<details class="step" data-et="3"><summary><span class="n">27</span><p><b>Tráquea</b> centrada; motilidad del cuello.</p><span class="done"><input type="checkbox" data-n="27" aria-label="Marcar el paso 27 como hecho"></span></summary>
<div class="tip none">Sin recordatorio extra para este paso.</div></details>
<details class="step" data-et="3"><summary><span class="n">28</span><p><b>Ganglios</b>: cervicales, supraclaviculares, axilares, epitrocleares, inguinales.</p><span class="done"><input type="checkbox" data-n="28" aria-label="Marcar el paso 28 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>De cada uno: tamaño, consistencia, dolor, movilidad y adherencia. Virchow = supraclavicular izquierdo.</div></details>
<details class="step" data-et="3"><summary><span class="n">29</span><p><b>Columna</b>: curvas, palpación y puñopercusión de las apófisis, movilidad.</p><span class="done"><input type="checkbox" data-n="29" aria-label="Marcar el paso 29 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Aprovecho que está sentado para el tórax posterior.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Maniobras clave</b><div>De Quervain (por detrás), Lahey (por delante, bimanual, desplazando la tráquea), Crile (monomanual), <b>Pemberton</b> (pletora facial al elevar los brazos, por bocio retroesternal) y reflujo hepatoyugular.</div></div>
<div class="row"><b>Ganglio: qué describo</b><div>Localización, <b>tamaño</b>, forma, <b>consistencia</b>, <b>sensibilidad</b>, <b>movilidad y adherencia</b>, si forman conglomerado y cómo está la piel que los cubre.<ul><li>Normal: elipsoidal, &lt; 1 cm, blando, móvil, indoloro.</li><li>Inflamatorio: doloroso y blando.</li><li>Linfoma: firme, «goma de borrar».</li><li>Metástasis: duro o pétreo, fijo, indoloro.</li></ul></div></div>
<div class="row"><b>No me olvido</b><div><ul><li><b>Virchow</b> (supraclavicular izquierdo): metástasis de adenocarcinoma abdominal, sobre todo gástrico.</li><li>Carótidas <b>de a una</b>.</li><li>Tiroides <b>con deglución</b>.</li><li>Yugulares <b>a 45°</b>.</li><li>Buscar ganglios también en epitrocleares e inguinales.</li></ul></div></div>
<div class="row"><b>Datos duros</b><div><ul><li>Adenomegalia: eje mayor <b>&gt; 1 cm</b> (inguinal &gt; 1,5-2 cm).</li><li>Nódulo tiroideo palpable en el 4-7 %; malignidad: duro, irregular, fijo, indoloro, con adenopatías.</li><li>Tiroiditis de De Quervain: bocio doloroso + fiebre + VSG &gt; 50-100 mm/h + captación abolida.</li></ul></div></div>
</div>
<div class="rep"><b class="l">Frase de reporte</b><p>«Cuello simétrico, sin ingurgitación yugular a 45°, latidos carotídeos simétricos sin soplos, tiroides no visible ni palpable, tráquea centrada, sin adenopatías palpables en las cadenas cervicales, supraclaviculares, axilares, epitrocleares ni inguinales.»</p></div>
</div></details>

<details class="et" id="hc-4"><summary><span class="k">4</span><span class="tt"><b>Tórax respiratorio</b><span>I-P-P-A, siempre comparando los dos lados; la columna decide entre condensación y derrame</span></span><span class="ch" data-ch="4">0/4</span></summary>
<div class="body">
<details class="step" data-et="4"><summary><span class="n">30</span><p><b>Inspección estática</b> (forma, simetría, cicatrices, circulación colateral) y <b>dinámica</b> (tipo, FR, ritmo, profundidad).</p><span class="done"><input type="checkbox" data-n="30" aria-label="Marcar el paso 30 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Tiraje, aleteo nasal, cornaje, músculos accesorios, signo de Hoover.</div></details>
<details class="step" data-et="4"><summary><span class="n">31</span><p><b>Palpación</b>: expansión de vértices (Rouault) y de bases; vibraciones vocales («treinta y tres»).</p><span class="done"><input type="checkbox" data-n="31" aria-label="Marcar el paso 31 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>VV aumentadas = condensación con bronquio permeable.</div></details>
<details class="step" data-et="4"><summary><span class="n">32</span><p><b>Percusión</b> comparativa, excursión de las bases y <b>percusión de la columna</b>.</p><span class="done"><input type="checkbox" data-n="32" aria-label="Marcar el paso 32 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Columna sonora: condensación o atelectasia. Columna mate: derrame.</div></details>
<details class="step" data-et="4"><summary><span class="n">33</span><p><b>Auscultación</b>: murmullo vesicular, ruidos agregados (hago toser) y voz (broncofonía, pectoriloquia áfona, egofonía).</p><span class="done"><input type="checkbox" data-n="33" aria-label="Marcar el paso 33 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Los crepitantes no cambian con la tos; los roncus sí.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Los 4 síndromes</b><div><ul><li><b>Condensación</b>: VV aumentadas, matidez, <b>columna sonora</b>, soplo tubario, crepitantes, pectoriloquia áfona.</li><li><b>Atelectasia obstructiva</b>: VV abolidas, matidez, <b>columna sonora</b>, silencio.</li><li><b>Derrame</b>: VV abolidas, matidez con curva de Damoiseau, <b>columna mate</b>, silencio; soplo pleurítico y egofonía en el borde superior.</li><li><b>Neumotórax</b>: VV abolidas, <b>timpanismo</b>, silencio, soplo anfórico.</li></ul></div></div>
<div class="row"><b>Maniobras clave</b><div>Rouault, vibraciones vocales, percusión de la columna, hacer toser ante ruidos agregados, pectoriloquia áfona y egofonía. En el derrame: curva de Damoiseau-Ellis y los triángulos de <b>Garland</b> (sonoridad por encima) y <b>Grocco</b> (matidez paravertebral contralateral).</div></div>
<div class="row"><b>No me olvido</b><div><ul><li><b>Comparar los dos hemitórax</b> en cada paso.</li><li><b>Percutir la columna</b>.</li><li><b>Hacer toser</b> ante ruidos agregados.</li><li><b>Auscultar la voz</b>.</li><li>En el postrado, <b>sentarlo</b> para las bases posteriores.</li><li>Contar la FR.</li></ul></div></div>
<div class="row"><b>Datos duros</b><div><ul><li>FR 12-24/min; taquipnea &gt; 24, bradipnea &lt; 12.</li><li>Las VV aumentan solo con parénquima condensado <b>y bronquio permeable</b>.</li><li>Broncorrea y vómica: &gt; 200 mL.</li><li>Tos aguda &lt; 3 semanas, subaguda 3-8, crónica &gt; 8.</li></ul></div></div>
</div>
<figure class="ph"><img src="/img/semio/mapa-auscultacion.svg" alt="El árbol completo de la auscultación pulmonar: normales, agregados, frote, soplos y voz." loading="lazy"><figcaption>El árbol completo de la auscultación pulmonar: normales, agregados, frote, soplos y voz.</figcaption></figure>
<div class="rep"><b class="l">Frase de reporte</b><p>Normal: «Tórax normoconformado, simétrico, respiración costoabdominal, FR ___, expansión conservada, vibraciones vocales conservadas, sonoridad pulmonar con columna sonora, murmullo vesicular conservado sin ruidos agregados.»</p><p>Derrame pleural: «Es la acumulación de líquido en la cavidad pleural. Al examen hay disminución de la expansión del hemitórax afectado, vibraciones vocales disminuidas o abolidas, matidez de límite superior parabólico (Damoiseau) con columna mate, murmullo vesicular abolido y, en el borde superior, soplo pleurítico y egofonía. Diferencial con la condensación: allí las VV están aumentadas, la columna es sonora y hay soplo tubario y pectoriloquia áfona.»</p></div>
</div></details>

<details class="et" id="hc-5"><summary><span class="k">5</span><span class="tt"><b>Mamas</b><span>Sentada → acostada → axila</span></span><span class="ch" data-ch="5">0/2</span></summary>
<div class="body">
<details class="step" data-et="5"><summary><span class="n">34</span><p><b>Inspección sentada</b>: simetría, retracción de piel o pezón, piel de naranja, secreción.</p><span class="done"><input type="checkbox" data-n="34" aria-label="Marcar el paso 34 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Pedir permiso; hacerlo siempre que el docente lo pida o haya motivo.</div></details>
<details class="step" data-et="5"><summary><span class="n">35</span><p><b>Palpación por cuadrantes</b> en decúbito (mano en la nuca) + axila y fosas supraclaviculares.</p><span class="done"><input type="checkbox" data-n="35" aria-label="Marcar el paso 35 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Del nódulo: tamaño, consistencia, movilidad y adherencia.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Semiotecnia</b><div><ul><li>Inspección <b>sentada</b> con los brazos al costado, arriba y en la cintura.</li><li>Palpación <b>acostada</b> con la mano en la nuca, por cuadrantes.</li><li>Siempre axila y fosas supraclaviculares.</li><li>Del nódulo: tamaño, bordes, consistencia, movilidad y adherencia, y ubicación por cuadrante.</li></ul></div></div>
</div>
</div></details>

<details class="et" id="hc-6"><summary><span class="k">6</span><span class="tt"><b>Área precordial</b><span>Punta → Dressler → 5 focos: «A Pedro El Tío Mira» (Aórtico, Pulmonar, Erb, Tricuspídeo, Mitral)</span></span><span class="ch" data-ch="6">0/3</span></summary>
<div class="body">
<details class="step" data-et="6"><summary><span class="n">36</span><p><b>Inspección</b>: latidos visibles, choque de punta.</p><span class="done"><input type="checkbox" data-n="36" aria-label="Marcar el paso 36 como hecho"></span></summary>
<div class="tip none">Sin recordatorio extra para este paso.</div></details>
<details class="step" data-et="6"><summary><span class="n">37</span><p><b>Palpación</b>: choque de punta (5.º EII, línea hemiclavicular; Pachón si no lo encuentro), Dressler, frémitos, latidos anormales.</p><span class="done"><input type="checkbox" data-n="37" aria-label="Marcar el paso 37 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Punta desplazada abajo y afuera = agrandamiento del VI.</div></details>
<details class="step" data-et="6"><summary><span class="n">38</span><p><b>Auscultación</b> en los 5 focos con membrana y campana: R1, R2, silencios, R3/R4, soplos.</p><span class="done"><input type="checkbox" data-n="38" aria-label="Marcar el paso 38 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Del soplo: fase, foco, irradiación e intensidad. Pachón (mitral), Azoulay (aórtico), Rivero-Carvallo (derechos).</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Pulso venoso (se mira)</b><div><ul><li>Paciente a <b>30-45°</b>, cuello rotado al lado opuesto.</li><li><b>Ingurgitación</b>: la cima de la columna venosa &lt; 3 cm sobre el ángulo de Louis es normal.</li><li><b>Reflujo hepatoyugular</b>: compresión del hipocondrio derecho 15-30 s; ascenso sostenido = IC derecha.</li><li><b>Signo de Kussmaul</b>: ascenso inspiratorio (taponamiento, constrictiva, IAM de VD).</li><li>Ondas a, x, v, y; onda a en cañón en la disociación AV; onda s regurgitante en la insuficiencia tricuspídea.</li></ul></div></div>
<div class="row"><b>Pulso arterial (se palpa)</b><div>FRITA: frecuencia, ritmo, igualdad, tensión y amplitud.<ul><li><b>Parvus y tardus</b>: estenosis aórtica.</li><li><b>Magnus y celer</b> (Corrigan): insuficiencia aórtica.</li><li><b>Filiforme</b>: shock.</li><li><b>Paradójico</b>: caída de PAS &gt; 10 mmHg en inspiración; taponamiento.</li><li><b>Alternante</b>: IC izquierda grave.</li></ul></div></div>
<div class="row"><b>Precordio</b><div><ul><li><b>Choque de punta</b>: 5.º EII por dentro de la línea hemiclavicular; si no lo encuentro, <b>Pachón</b> (decúbito lateral izquierdo). Desplazado abajo y afuera = agrandamiento del VI; en cúpula de Bard = HVI.</li><li><b>Dressler</b>: talón de la mano en el 3.º-4.º espacio paraesternal izquierdo; latido = VD agrandado.</li><li><b>Chávez</b>: latido en el 2.º EII + R2 aumentado = hipertensión pulmonar.</li><li><b>Frémitos</b> = soplos de grado 4 o más.</li></ul></div></div>
<div class="row"><b>Los 5 focos</b><div>Aórtico (2.º EID), pulmonar (2.º EII), Erb (3.º EII), tricuspídeo (4.º EII paraesternal) y mitral (5.º EII, ápex). Membrana para los agudos (R1, R2, soplos de regurgitación); campana para los graves (R3, R4, rolido mitral).<br>R1 = cierre AV · R2 = cierre sigmoideo · <b>R3 = galope de la IC</b> · R4 = ventrículo rígido (HVI, HTA, estenosis aórtica).</div></div>
<div class="row"><b>Los 4 soplos clave</b><div><ul><li><b>Estenosis aórtica</b>: mesosistólico romboidal, irradia a carótidas.</li><li><b>Insuficiencia mitral</b>: holosistólico en barra, irradia a la axila.</li><li><b>Insuficiencia aórtica</b>: holodiastólico aspirativo en decrescendo, en Erb (Azoulay).</li><li><b>Estenosis mitral</b>: mesotelediastólico con chasquido de apertura, en el ápex (Pachón).</li></ul></div></div>
<div class="row"><b>Datos duros</b><div><ul><li>IC por <b>Framingham</b>: 2 criterios mayores o 1 mayor + 2 menores.</li><li>Aumento de peso &gt; 2 kg por semana = congestión.</li><li>Pulso paradójico &gt; 10 mmHg.</li></ul></div></div>
</div>
<div class="rep"><b class="l">Frase de reporte</b><p>Normal: «Sin ingurgitación yugular a 45°, reflujo hepatoyugular negativo, choque de punta en el 5.º EII por dentro de la línea hemiclavicular, R1 y R2 normofonéticos en los cuatro focos, silencios libres, sin R3 ni R4.»</p><p>Insuficiencia cardíaca: «Es el síndrome de signos y síntomas por una anomalía estructural o funcional del corazón que lleva a presiones intracardíacas elevadas o gasto inadecuado. Izquierda: disnea, ortopnea, DPN, crepitantes y R3. Derecha: ingurgitación yugular, reflujo hepatoyugular, hepatomegalia congestiva y edemas. Diagnóstico clínico por Framingham. Diferenciales del edema: renal, hepático y venoso.»</p></div>
</div></details>

<details class="et" id="hc-7"><summary><span class="k">7</span><span class="tt"><b>Arterial y venoso periférico</b><span>De arriba abajo y de los dos lados: carotídeo → radial → humeral → femoral → poplíteo → tibial posterior → pedio</span></span><span class="ch" data-ch="7">0/3</span></summary>
<div class="body">
<details class="step" data-et="7"><summary><span class="n">39</span><p><b>Pulsos</b>: los 7, comparando lados; soplos femorales.</p><span class="done"><input type="checkbox" data-n="39" aria-label="Marcar el paso 39 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Simetría y amplitud; la ausencia de un pulso indica obstrucción.</div></details>
<details class="step" data-et="7"><summary><span class="n">40</span><p><b>Trofismo</b> de miembros inferiores: temperatura, vello, uñas, úlceras; relleno capilar.</p><span class="done"><input type="checkbox" data-n="40" aria-label="Marcar el paso 40 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Buerger si sospecho isquemia.</div></details>
<details class="step" data-et="7"><summary><span class="n">41</span><p><b>Venas</b>: várices, edema asimétrico, signos de TVP (Homans, empastamiento, diferencia de perímetros).</p><span class="done"><input type="checkbox" data-n="41" aria-label="Marcar el paso 41 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Diferencia ≥ 2-3 cm en la pantorrilla.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Arterial</b><div><ul><li>Pulsos carotídeo, radial, humeral, femoral, poplíteo, tibial posterior y pedio, siempre comparando lados.</li><li>Trofismo: temperatura, color, vello, uñas, úlceras, gangrena.</li><li><b>Prueba de Buerger</b>: elevar el miembro 45° un minuto (palidez) y luego colgarlo (rubicundez tardía).</li><li>Relleno capilar y soplos femorales.</li></ul></div></div>
<div class="row"><b>Venoso</b><div><ul><li><b>De pie</b>: várices (safena interna y externa) y circulación colateral.</li><li>Insuficiencia venosa crónica: edema vespertino, dermatitis ocre, úlcera supramaleolar interna.</li><li><b>TVP</b>: asimetría de perímetros, calor, empastamiento, cordón palpable y Homans (poco sensible).</li><li>Trendelenburg y Perthes están hoy reemplazadas por el eco-Doppler.</li></ul></div></div>
<div class="row"><b>Datos duros</b><div><ul><li><b>ITB</b> normal ≈ 1; &lt; 0,9 = enfermedad arterial periférica; &lt; 0,5 = isquemia crítica.</li><li>TVP: diferencia ≥ 2-3 cm en la pantorrilla, medida 10 cm bajo la tuberosidad tibial.</li></ul></div></div>
</div>
<div class="rep"><b class="l">Frase de reporte</b><p>Normal: «Pulsos periféricos presentes y simétricos en los cuatro miembros, sin soplos; miembros inferiores sin edemas, sin várices ni signos de TVP.»</p><p>TVP: «Edema unilateral de la pierna izquierda, con aumento de 3 cm del perímetro, calor, empastamiento y Homans positivo; sospecho trombosis venosa profunda; diferenciales: celulitis, quiste de Baker roto e insuficiencia venosa.»</p></div>
</div></details>

<details class="et" id="hc-8"><summary><span class="k">8</span><span class="tt"><b>Abdomen</b><span>I-A-P-P: inspección → auscultación → percusión → palpación. Auscultar antes de tocar</span></span><span class="ch" data-ch="8">0/6</span></summary>
<div class="body">
<details class="step" data-et="8"><summary><span class="n">42</span><p><b>Inspección</b>: forma, cicatrices, circulación colateral, hernias, ombligo; maniobra del esfuerzo.</p><span class="done"><input type="checkbox" data-n="42" aria-label="Marcar el paso 42 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Cabeza de medusa vs. cava-cava. Cullen y Grey Turner.</div></details>
<details class="step" data-et="8"><summary><span class="n">43</span><p><b>Auscultación</b>: RHA (5-30/min) y soplos.</p><span class="done"><input type="checkbox" data-n="43" aria-label="Marcar el paso 43 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>RHA de lucha = íleo mecánico; silencio = íleo paralítico.</div></details>
<details class="step" data-et="8"><summary><span class="n">44</span><p><b>Percusión</b>: timpanismo, matidez hepática, Traube, punto de Castell, ascitis (matidez desplazable, onda ascítica).</p><span class="done"><input type="checkbox" data-n="44" aria-label="Marcar el paso 44 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Matidez en flancos con concavidad superior = ascitis.</div></details>
<details class="step" data-et="8"><summary><span class="n">45</span><p><b>Palpación superficial</b> (mano de escultor, defensa, Blumberg) y <b>profunda</b>: hígado, vesícula (Murphy), bazo (Schuster/Merlo), riñones (Guyón, peloteo).</p><span class="done"><input type="checkbox" data-n="45" aria-label="Marcar el paso 45 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Empezar lejos del dolor. Del hígado: borde, consistencia y superficie.</div></details>
<details class="step" data-et="8"><summary><span class="n">46</span><p><b>Puntos ureterales</b> y puñopercusión lumbar.</p><span class="done"><input type="checkbox" data-n="46" aria-label="Marcar el paso 46 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>La puñopercusión, con el paciente sentado.</div></details>
<details class="step" data-et="8"><summary><span class="n">47</span><p><b>Hernias</b> inguinales y umbilical.</p><span class="done"><input type="checkbox" data-n="47" aria-label="Marcar el paso 47 como hecho"></span></summary>
<div class="tip none">Sin recordatorio extra para este paso.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Inspección</b><div><ul><li>Forma: plano, globoso, <b>en batracio</b> (ascitis antigua), excavado, en tabla.</li><li>Piel: circulación colateral porto-cava (cabeza de medusa) o cava-cava; <b>Cullen</b> (periumbilical) y <b>Grey Turner</b> (flancos); cicatrices; ombligo evertido en la ascitis a tensión; nódulo de la hermana María José.</li><li><b>Maniobra del esfuerzo</b>: la masa parietal persiste, la intraabdominal desaparece.</li></ul></div></div>
<div class="row"><b>Percusión</b><div>Radiada desde el xifoides. Timpanismo; <b>matidez hepática</b> desde el 5.º EID; <b>Traube</b> (mate en esplenomegalia); <b>punto de Castell</b>; ascitis con matidez en flancos de concavidad superior y <b>matidez desplazable</b>. <b>Jobert</b>: desaparece la matidez hepática (neumoperitoneo).</div></div>
<div class="row"><b>Palpación</b><div><ul><li>Superficial: <b>mano de escultor de Merlo</b>, defensa, <b>Blumberg</b>, Guéneau de Mussy, McBurney y punto cístico.</li><li>Profunda: marco colónico (Glenard, Hausmann).</li><li><b>Hígado</b>: mano en cuchara, Chauffard, Gilbert; describir borde, consistencia, superficie y sensibilidad.</li><li><b>Vesícula</b>: Murphy; Courvoisier-Terrier.</li><li><b>Bazo</b>: no se palpa normal; posición de Schuster y maniobra de Merlo.</li><li><b>Riñones</b>: bimanual de Guyón en espiración y peloteo renal; puñopercusión sentado; puntos ureterales superior, medio e inferior.</li></ul></div></div>
<div class="row"><b>Síndrome ascítico</b><div><ul><li>Grado 1 solo por eco; grado 2 con matidez desplazable; grado 3 a tensión.</li><li><b>Matidez desplazable</b> desde ~1.500 mL; la eco detecta desde 100 mL.</li><li><b>Onda ascítica</b> (mano en la línea media para frenar la pared): en las masivas.</li><li><b>Signo del témpano</b>: el hígado o el bazo rebotan.</li><li><b>GASA ≥ 1,1 g/dL</b> = hipertensión portal; <b>PBE: PMN ≥ 250/mm³</b>.</li></ul></div></div>
<div class="row"><b>No me olvido</b><div><ul><li><b>Auscultar antes de palpar</b>.</li><li><b>Empezar lejos del dolor</b>.</li><li>Del hígado: borde, consistencia y superficie.</li><li>Bazo en Schuster y Castell.</li><li>Ascitis: flancos + matidez desplazable.</li><li>Estigmas de hepatopatía: ictericia, arañas, eritema palmar, circulación colateral, asterixis.</li><li>Puñopercusión y puntos ureterales.</li></ul></div></div>
<div class="row"><b>Datos duros</b><div><ul><li>RHA 5-30/min.</li><li>Murphy: sensibilidad 65 %, especificidad 87 %.</li><li>Hígado congestivo: borde romo, liso, doloroso. Cirrótico: duro, borde filoso, nodular. Metastásico: pétreo y nodular.</li></ul></div></div>
</div>
<div class="rep"><b class="l">Frase de reporte</b><p>Normal: «Abdomen plano, simétrico, sin cicatrices ni circulación colateral, RHA presentes, timpánico, blando, depresible e indoloro, sin visceromegalias; Murphy negativo; puñopercusión y puntos ureterales negativos.»</p><p>Ascitis: «Es la acumulación de líquido libre en la cavidad peritoneal. Signos: distensión, abdomen en batracio, ombligo evertido y circulación colateral porto-cava. Semiotecnia: matidez en flancos de concavidad superior, matidez desplazable en decúbito lateral (desde ~1.500 mL), onda ascítica en las masivas y signo del témpano. Diferenciales: obesidad, meteorismo, globo vesical y quiste de ovario gigante. Con GASA ≥ 1,1 orienta a hipertensión portal.»</p></div>
</div></details>

<details class="et" id="hc-9"><summary><span class="k">9</span><span class="tt"><b>Tacto rectal, genitales y locomotor</b><span>Si no lo hago, igual lo escribo: «no realizado»</span></span><span class="ch" data-ch="9">0/3</span></summary>
<div class="body">
<details class="step" data-et="9"><summary><span class="n">48</span><p><b>Tacto rectal y genitales</b>: consignar si se hizo o «no realizado».</p><span class="done"><input type="checkbox" data-n="48" aria-label="Marcar el paso 48 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>En el práctico se suele dejar constancia.</div></details>
<details class="step" data-et="9"><summary><span class="n">49</span><p><b>Articulaciones</b>: deformidad, signos de flogosis, movilidad activa y pasiva.</p><span class="done"><input type="checkbox" data-n="49" aria-label="Marcar el paso 49 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Flogosis: dolor, rubor, calor, tumor e impotencia funcional.</div></details>
<details class="step" data-et="9"><summary><span class="n">50</span><p><b>Músculos</b>: trofismo; maniobras si hay dolor lumbar (Lasègue, Schober).</p><span class="done"><input type="checkbox" data-n="50" aria-label="Marcar el paso 50 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Si limitan la activa y la pasiva = articular; solo la activa = periarticular.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Osteoarticular</b><div><ul><li><b>Inspección</b>: deformidades, tumefacción, rubor, trofismo muscular; columna de pie (cifosis, lordosis, escoliosis con <b>Adams</b>).</li><li><b>Palpación</b>: calor con el dorso de los dedos, puntos dolorosos, derrame (<b>choque rotuliano</b>), crepitaciones.</li><li>Movilidad <b>activa y luego pasiva</b>.</li><li><b>Lasègue</b>: dolor radicular antes de los 70° (Bragard para confirmar). <b>Schober</b>: aumento &gt; 3 cm (Argente) o &gt; 5 cm (apunte de Reuma).</li></ul></div></div>
<div class="row"><b>Genitourinario</b><div>Tacto rectal: tono, próstata, fecaloma, sangre en el guante, Douglas doloroso. En el práctico, consignar si se hizo o «no realizado».</div></div>
</div>
<div class="rep"><b class="l">Frase de reporte</b><p>Normal: «Articulaciones sin deformidades ni signos de flogosis, con movilidad activa y pasiva conservada. Tacto rectal y genitales: no realizados.»</p></div>
</div></details>

<details class="et" id="hc-10"><summary><span class="k">10</span><span class="tt"><b>Fondo de ojo y neurológico</b><span>Orden del Penna: «Mi Mamá Revisa Con Mucha Sensibilidad Pares»</span></span><span class="ch" data-ch="10">0/8</span></summary>
<div class="body">
<details class="step" data-et="10"><summary><span class="n">51</span><p><b>Fondo de ojo</b>: consignar «no realizado» o describir la papila (bordes, color).</p><span class="done"><input type="checkbox" data-n="51" aria-label="Marcar el paso 51 como hecho"></span></summary>
<div class="tip none">Sin recordatorio extra para este paso.</div></details>
<details class="step" data-et="10"><summary><span class="n">52</span><p><b>Marcha</b> (si deambula) y actitud; mano dominante.</p><span class="done"><input type="checkbox" data-n="52" aria-label="Marcar el paso 52 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Segador = piramidal; estepaje; parkinsoniana.</div></details>
<details class="step" data-et="10"><summary><span class="n">53</span><p><b>Motor</b>: trofismo, tono (navaja vs. rueda dentada), fuerza (MRC 0-5, Mingazzini, Barré), movimientos involuntarios.</p><span class="done"><input type="checkbox" data-n="53" aria-label="Marcar el paso 53 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Atrofia + fasciculaciones = 2.ª motoneurona.</div></details>
<details class="step" data-et="10"><summary><span class="n">54</span><p><b>Reflejos</b>: maseterino, bicipital (C5-C6), tricipital (C7), estilorradial, rotuliano (L3-L4), aquiliano (S1), cutaneoabdominales, Babinski y sucedáneos, clonus.</p><span class="done"><input type="checkbox" data-n="54" aria-label="Marcar el paso 54 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Siempre comparando los dos lados.</div></details>
<details class="step" data-et="10"><summary><span class="n">55</span><p><b>Coordinación</b>: Romberg, índice-nariz, talón-rodilla, diadococinesia.</p><span class="done"><input type="checkbox" data-n="55" aria-label="Marcar el paso 55 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Romberg positivo = sensitivo o vestibular; en el cerebeloso no se sostiene ni con los ojos abiertos.</div></details>
<details class="step" data-et="10"><summary><span class="n">56</span><p><b>Meníngeo</b>: fotofobia, rigidez de nuca, Kernig, Brudzinski, Lasègue.</p><span class="done"><input type="checkbox" data-n="56" aria-label="Marcar el paso 56 como hecho"></span></summary>
<div class="tip none">Sin recordatorio extra para este paso.</div></details>
<details class="step" data-et="10"><summary><span class="n">57</span><p><b>Sensibilidad</b>: táctil, térmica, dolorosa, vibratoria, posicional, estereognosia.</p><span class="done"><input type="checkbox" data-n="57" aria-label="Marcar el paso 57 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Con los ojos cerrados.</div></details>
<details class="step" data-et="10"><summary><span class="n">58</span><p><b>Pares craneales</b> I a XII.</p><span class="done"><input type="checkbox" data-n="58" aria-label="Marcar el paso 58 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>El VII central respeta la frente; el periférico toma toda la hemicara.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Motilidad</b><div><ul><li><b>Trofismo</b>: atrofia neurógena precoz con fasciculaciones vs. atrofia por desuso.</li><li><b>Tono</b>: espasticidad <b>en navaja</b> (piramidal), rigidez <b>en rueda dentada</b> (extrapiramidal), hipotonía (2.ª motoneurona, cerebelo).</li><li><b>Fuerza</b>: escala MRC 0-5; <b>Mingazzini</b> (brazos y muslos a 90°) y <b>Barré</b> (decúbito ventral, piernas flexionadas).</li></ul></div></div>
<div class="row"><b>Reflejos</b><div>Maseterino (protuberancia), <b>bicipital C5-C6</b>, estilorradial C5-C6, <b>tricipital C7</b>, <b>rotuliano L3-L4</b>, <b>aquiliano S1</b>. Grados 0 a 4+. Cutaneoabdominales: superior T7-T9, medio T9-T11, inferior T11-T12; cremasteriano L1-L2. <b>Babinski</b> y sucedáneos (Oppenheim, Gordon, Schaeffer); clonus.</div></div>
<div class="row"><b>Pares craneales</b><div>I olfato por fosa · II agudeza, campo por confrontación, fondo de ojo · III, IV y VI movimientos en «H» y reflejos pupilares · V sensibilidad en las tres ramas, maseteros, corneal · <b>VII central respeta la frente, periférico toma toda la hemicara</b> · VIII cuchicheo, Weber y Rinne, nistagmo · IX-X «diga A», <b>velo hacia el lado sano</b> · XI ECM y trapecio · XII <b>lengua hacia el lado lesionado</b>.</div></div>
<div class="row"><b>Fondo de ojo</b><div>Reflejo rojo; papila (bordes, color, excavación): <b>papiledema</b> en la hipertensión endocraneana, atrofia óptica; vasos con relación arteria-vena 2:3. En el práctico suele consignarse «no realizado».</div></div>
<div class="row"><b>Datos duros</b><div>Glasgow <b>≤ 8</b> = coma. MRC 3 = vence la gravedad, no la resistencia; MRC 2 = solo sin gravedad.</div></div>
</div>
<div class="rep"><b class="l">Frase de reporte</b><p>Normal: «Lúcido, orientado, lenguaje conservado; pares craneales sin alteraciones; trofismo, tono y fuerza conservados (5/5), Mingazzini y Barré negativos; ROT 2+ simétricos, plantar flexor bilateral; sensibilidad conservada; Romberg negativo, pruebas cerebelosas sin dismetría; marcha normal; sin signos meníngeos.»</p><p>Síndrome piramidal: «Es el conjunto de signos por lesión de la vía corticoespinal (1.ª motoneurona). Deficitarios: paresia o plejía de distribución piramidal. De liberación: espasticidad en navaja, hiperreflexia con aumento del área y clonus, Babinski y sucedáneos, abolición de cutaneoabdominales y cremasteriano. En la fase aguda hay flacidez y arreflexia. Diferencial con la 2.ª motoneurona: flacidez, arreflexia, atrofia precoz con fasciculaciones y sin Babinski.»</p></div>
</div></details>

<details class="et" id="hc-11"><summary><span class="k">11</span><span class="tt"><b>Cierre: resumen semiológico</b><span>Datos positivos → síndromes (aparato + de qué) → diferenciales</span></span><span class="ch" data-ch="11">0/2</span></summary>
<div class="body">
<details class="step" data-et="11"><summary><span class="n">59</span><p><b>Resumen semiológico</b> en prosa, solo con los datos positivos.</p><span class="done"><input type="checkbox" data-n="59" aria-label="Marcar el paso 59 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Incluir hábitos, residencia, ocupación y medicación relevantes.</div></details>
<details class="step" data-et="11"><summary><span class="n">60</span><p><b>Síndromes</b>: primero el aparato, después de qué. Ej.: «síndrome respiratorio de condensación en base derecha».</p><span class="done"><input type="checkbox" data-n="60" aria-label="Marcar el paso 60 como hecho"></span></summary>
<div class="tip"><b class="l">No me olvido de…</b>Un síndrome no es un diagnóstico.</div></details>
<div class="ficha"><h5>Ficha de la etapa</h5>
<div class="row"><b>Plantilla con huecos</b><div>Paciente de ___ años, sexo ___, de nacionalidad ___, residente en ___, ocupación ___.<br><b>Motivo de ingreso</b>: ___ de ___ de evolución.<br><b>Enfermedad actual</b>: paciente con antecedentes de ___ que comienza hace ___ con ___ (ALICIA). Consultó en ___, donde se le realizó ___ y se indicó ___. Evoluciona con ___, motivo por el cual se interna.<br><b>Antecedentes personales</b>: ___. Alergias: ___. Cirugías e internaciones: ___.<br><b>Hábitos</b>: tabaco ___ paq/año; alcohol ___ g/día; infusiones ___; drogas ___. Medicación habitual: ___ (dosis).<br><b>Heredofamiliares</b>: padre ___; madre ___; hermanos ___; hijos ___.<br><b>Resumen semiológico</b>: ___ (solo datos positivos, en prosa).<br><b>Síndromes</b>: síndrome ___ (aparato) de ___ (qué).</div></div>
</div>
<div class="rep"><b class="l">Frase de reporte</b><p>«En mi paciente, el motivo de ingreso fue ___ de ___ de evolución, y del resumen semiológico surge un síndrome ___ de ___, con diferenciales ___.»</p></div>
</div></details>

<section class="sec"><h3><span class="num">!</span>Trampas que confunden</h3>
<div class="traps">
<div class="t"><span class="w">⚠</span><span>La <b>columna sonora</b> va con condensación o atelectasia; la <b>columna mate</b>, con derrame.</span></div>
<div class="t"><span class="w">⚠</span><span>Las <b>vibraciones vocales</b> aumentan solo si hay condensación <b>con bronquio permeable</b>.</span></div>
<div class="t"><span class="w">⚠</span><span>Los <b>crepitantes no cambian</b> con la tos; los <b>roncus sí</b>.</span></div>
<div class="t"><span class="w">⚠</span><span>Los pulsos <b>venosos se miran</b>; los <b>arteriales se palpan</b>.</span></div>
<div class="t"><span class="w">⚠</span><span>Las <b>carótidas se palpan de a una</b>, nunca las dos juntas.</span></div>
<div class="t"><span class="w">⚠</span><span>En el abdomen se <b>ausculta antes de palpar</b>, porque la palpación cambia los ruidos.</span></div>
<div class="t"><span class="w">⚠</span><span>El <b>Romberg</b> es positivo en la ataxia sensitiva y en la vestibular, <b>no</b> en la cerebelosa.</span></div>
<div class="t"><span class="w">⚠</span><span>El <b>VII central respeta la frente</b>; el periférico toma toda la hemicara.</span></div>
<div class="t"><span class="w">⚠</span><span>El <b>coma es Glasgow ≤ 8</b>, no «8/15».</span></div>
<div class="t"><span class="w">⚠</span><span>El motivo de ingreso es <b>síntomas + tiempo</b>: nunca un diagnóstico.</span></div>
</div></section>
<div class="frase"><b>Frase de cierre</b>"La anamnesis da el diagnóstico en más de la mitad de los casos: el examen físico confirma lo que el interrogatorio ya sugirió."</div>
<p class="src">Lámina armada por @medicinaconfeli a partir de la «Guía de examen físico completo · Final Semio» y de la pestaña Historia clínica del resumen de Generalidades, siguiendo el orden de la planilla de HC del Hospital Penna. Es material de repaso para estudiantes: verificalo con tu cátedra y tu bibliografía.</p>
</div>`;

window.HCWIRE=function(pane){
 const hc=pane.querySelector(".hc"); if(!hc) return;
 const boxes=[...hc.querySelectorAll(".step input[type=checkbox]")];
 const KEY="mcf-hc-v1";
 let saved={}; try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
 function paint(){
  let done=0;
  boxes.forEach(b=>{const st=b.closest(".step");st.classList.toggle("ok",b.checked);if(b.checked)done++});
  hc.querySelectorAll("[data-ch]").forEach(el=>{
   const k=el.getAttribute("data-ch");
   const g=boxes.filter(b=>b.closest(".step").getAttribute("data-et")===k);
   el.textContent=g.filter(b=>b.checked).length+"/"+g.length;
  });
  const cnt=hc.querySelector("#hccnt"), pr=hc.querySelector("#hcprog");
  if(cnt)cnt.textContent=done+" de "+boxes.length+" pasos";
  if(pr)pr.style.width=(boxes.length?done/boxes.length*100:0)+"%";
 }
 function save(){
  const o={}; boxes.forEach(b=>{if(b.checked)o[b.dataset.n]=1});
  try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
 }
 boxes.forEach(b=>{
  if(saved[b.dataset.n])b.checked=true;
  b.addEventListener("click",ev=>ev.stopPropagation());
  b.addEventListener("change",()=>{paint();save()});
 });
 hc.querySelectorAll("[data-hc]").forEach(btn=>btn.addEventListener("click",()=>{
  const a=btn.dataset.hc, ets=[...hc.querySelectorAll("details.et")];
  if(a==="all")ets.forEach(d=>d.open=true);
  if(a==="none")ets.forEach(d=>d.open=false);
  if(a==="reset"){boxes.forEach(b=>b.checked=false);paint();save()}
 }));
 hc.querySelectorAll('.rail a').forEach(a=>a.addEventListener("click",()=>{
  const d=hc.querySelector(a.getAttribute("href")); if(d)d.open=true;
 }));
 paint();
};
