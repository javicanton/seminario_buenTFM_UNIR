(function () {
  "use strict";

  var CLAVE = "tfm-taller-progreso-v1";
  var EJERCICIOS = ["test-camino", "ejercicio-problema", "verbos", "piezas", "laboratorio", "diseno", "ia"];
  var seq = 0;
  var verboCogido = null;
  var crono = { id: null, total: 0, restante: 0, marcha: false, acabado: false };
  var estado = cargar();

  function cargar() {
    var base = { visited: {}, exercises: {}, checklist: {}, borradores: {} };
    try {
      var raw = localStorage.getItem(CLAVE);
      if (!raw) return base;
      var data = JSON.parse(raw);
      base.visited = data.visited || {};
      base.exercises = data.exercises || {};
      base.checklist = data.checklist || {};
      base.borradores = data.borradores || {};
    } catch (e) {
      return base;
    }
    return base;
  }

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch (e) {
      /* El navegador puede bloquear el almacenamiento. El recorrido sigue en memoria. */
    }
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function uid(prefijo) {
    seq += 1;
    return prefijo + "-" + seq;
  }

  function normaliza(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function parada(n) {
    return window.CONTENIDO.paradas.find(function (p) { return p.id === n; });
  }

  function termino(id) {
    return window.CONTENIDO.glosario.find(function (g) { return g.id === id; });
  }

  function anunciar(texto) {
    var zona = document.getElementById("aviso-vivo");
    if (!zona) return;
    zona.textContent = "";
    window.setTimeout(function () { zona.textContent = texto; }, 30);
  }

  function icono(nombre) {
    var trazos = {
      chevron: '<path d="m6 9 6 6 6-6"/>',
      lupa: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
      camino: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M12 19V5"/><path d="M12 8 6 17"/><path d="m12 8 6 9"/>',
      check: '<path d="m5 12 5 5 9-9"/>',
      copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
      play: '<path d="m8 5 11 7-11 7z"/>',
      pause: '<path d="M9 5v14M15 5v14"/>',
      rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
      imprimir: '<path d="M6 9V3h12v6"/><path d="M6 14H4V9h16v5h-2"/><rect x="6" y="13" width="12" height="8"/>'
    };
    return '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (trazos[nombre] || "") + "</svg>";
  }

  function viaMarca(via, texto) {
    var clase = via === "int" ? "int" : "inv";
    var picto = via === "int" ? "camino" : "lupa";
    return '<p class="marca-via ' + clase + '">' + icono(picto) + '<span class="punto" aria-hidden="true"></span> ' + esc(texto) + "</p>";
  }

  function paras(lista) {
    return (lista || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  }

  function desplegable(titulo, cuerpo, abierto) {
    var id = uid("panel");
    return '<div><button type="button" class="desplegable" aria-expanded="' + (abierto ? "true" : "false") + '" aria-controls="' + id + '" data-accion="desplegable"><span>' + esc(titulo) + "</span>" + icono("chevron") + '</button><div id="' + id + '" class="desplegable-panel"' + (abierto ? "" : " hidden") + ">" + cuerpo + "</div></div>";
  }

  function figura(archivo, alt, pie, clase) {
    return '<figure class="gif-figura' + (clase ? " " + clase : "") + '"><img alt="' + esc(alt) + '" data-gif="' + esc(archivo) + '" onerror="this.closest(\'figure\').classList.add(\'sin-archivo\')" src="assets/' + archivo + '"><figcaption><span class="gif-pie">' + esc(pie) + '</span><span class="pista-asset">No se ha podido cargar la animación.</span></figcaption></figure>';
  }

  function hechoHtml(id) {
    var hecho = estado.exercises[id] && estado.exercises[id].done;
    return '<p class="estado-ejercicio" data-estado="' + id + '">' + (hecho ? "Ejercicio hecho. Puedes repetirlo cuando quieras." : "") + "</p>";
  }

  function marcarEjercicio(id, extra) {
    var prev = estado.exercises[id] || {};
    var next = { done: true };
    Object.keys(prev).forEach(function (k) { next[k] = prev[k]; });
    next.done = true;
    if (extra) Object.keys(extra).forEach(function (k) { next[k] = extra[k]; });
    estado.exercises[id] = next;
    guardar();
    var nodo = document.querySelector('[data-estado="' + id + '"]');
    if (nodo) nodo.textContent = "Ejercicio hecho. Puedes repetirlo cuando quieras.";
  }

  function botonesCopia(id) {
    return '<div class="acciones-fila"><button type="button" class="btn btn-secundario" data-accion="copiar" data-copia="' + id + '">' + icono("copy") + "Copiar</button><button type=\"button\" class=\"btn btn-secundario\" data-accion=\"limpiar\" data-limpia=\"" + id + "\">Limpiar</button></div>";
  }

  function pager(id) {
    var anterior = id === 1
      ? '<a class="btn btn-secundario" href="#/inicio">Anterior <span class="sr-only">: Inicio</span></a>'
      : '<a class="btn btn-secundario" href="#/parada/' + (id - 1) + '">Anterior <span class="sr-only">: ' + esc(parada(id - 1).titulo) + "</span></a>";
    var siguiente = id === 8
      ? '<a class="btn" href="#/idea">Siguiente: idea central</a>'
      : '<a class="btn" href="#/parada/' + (id + 1) + '">Siguiente parada <span class="sr-only">: ' + esc(parada(id + 1).titulo) + "</span></a>";
    return '<nav class="pager" aria-label="Entre paradas">' + anterior + siguiente + "</nav>";
  }

  function cabeceraParada(p) {
    var estrella = p.nucleo ? " parada-estrella" : "";
    var banda = p.nucleo ? " banda-estrella" : "";
    var gif = p.id === 3
      ? figura("diana.gif", "Animación de una diana: los objetivos como centro del TFM", "Los objetivos son el centro del trabajo: guían todo lo demás.", "gif-diana")
      : "";
    return '<header class="cabecera-parada' + estrella + '"><p class="parada-num">' + p.numero + "</p><h1>" + esc(p.titulo) + '</h1><p class="banda' + banda + '">' + esc(p.gancho) + "</p>" + gif + '<p class="ayuda">Duración orientativa en el taller: ' + p.minutos + " min." + (p.nucleo ? " Núcleo del taller." : "") + "</p></header>";
  }

  function listaTerminos(ids) {
    return '<div class="pila">' + ids.map(function (id) {
      var t = termino(id);
      if (!t) return "";
      return desplegable(t.termino, "<p>" + esc(t.definicion) + '</p><p><a href="#/glosario/' + t.id + '">Ver en el glosario</a></p>');
    }).join("") + "</div>";
  }

  function tarjetaGira(t) {
    return '<button type="button" class="gira" aria-expanded="false" data-accion="girar"><span class="gira-inner"><span class="frente"><span class="h-tarjeta">' + esc(t.titulo) + '</span><span class="texto-tarjeta">' + esc(t.frente) + '</span><span class="ayuda">Pulsa para ver el consejo. Con el teclado, Intro o Espacio.</span></span><span class="reverso" aria-hidden="true"><span class="h-tarjeta">' + esc(t.titulo) + '</span><span class="texto-tarjeta">' + esc(t.reverso) + "</span></span></span></button>";
  }

  function parseRuta(hash) {
    var partes = String(hash || "").replace(/^#/, "").split("/").filter(Boolean);
    if (!partes.length || partes[0] === "inicio") return { pagina: "inicio" };
    if (partes[0] === "parada") {
      var n = Number(partes[1]);
      if (n >= 1 && n <= 8) return { pagina: "parada", id: n, ancla: partes[2] || "" };
      return { pagina: "no" };
    }
    if (["idea", "preguntas", "glosario", "cierre"].indexOf(partes[0]) !== -1) {
      return { pagina: partes[0], ancla: partes[1] || "" };
    }
    return { pagina: "no" };
  }

  function htmlInicio() {
    var m = window.CONTENIDO.meta;
    var visitadas = window.CONTENIDO.paradas.filter(function (p) { return estado.visited[String(p.id)]; }).length;
    var hechas = EJERCICIOS.filter(function (id) { return estado.exercises[id] && estado.exercises[id].done; }).length;
    var casillas = Object.keys(estado.checklist).filter(function (k) { return estado.checklist[k]; }).length;
    var totalCasillas = 0;
    parada(7).grupos.forEach(function (g) { totalCasillas += g.items.length; });
    var mapa = window.CONTENIDO.paradas.map(function (p) {
      var vista = !!estado.visited[String(p.id)];
      return '<li><a href="#/parada/' + p.id + '"><span class="mapa-top"><span class="mapa-num">' + p.numero + "</span>" + (p.nucleo ? '<span class="insignia">Núcleo del taller</span>' : "") + '</span><h2>' + esc(p.titulo) + '</h2><p class="mapa-meta">' + p.minutos + ' min en el taller</p><p class="estado-visita">' + (vista ? "Visitada" : "Sin visitar") + "</p></a></li>";
    }).join("");
    return '<article class="cartel"><figure class="cartel-foto"><img alt="Cabecera del taller ¿Intervenir o investigar?" onerror="this.closest(\'figure\').classList.add(\'sin-archivo\')" src="assets/cabecera.jpg"></figure><div class="cartel-cuerpo"><p class="antetitulo">' + esc(m.antetitulo) + "</p><h1>" + esc(m.titulo) + '</h1><hr class="filete"><p class="cartel-sub">' + esc(m.subtitulo) + '</p><p class="cartel-meta">' + esc(m.fecha) + '</p><p class="cartel-meta">' + esc(m.imparte) + '</p><img class="logo-color" alt="Logotipo" onerror="this.classList.add(\'sin-archivo\')" src="assets/logo_color.png"></div></article><div class="inicio-cuerpo"><div class="inicio-bienvenida">' + paras(m.bienvenida) + "<p>" + esc(m.notaRecorrido) + "</p><p>" + esc(m.notaNucleo) + '</p></div><div class="progreso-casa"><p>Has visitado ' + visitadas + " de 8 paradas.</p><p>Ejercicios completados: " + hechas + " de " + EJERCICIOS.length + ".</p><p>Lista de revisión: " + casillas + " de " + totalCasillas + " casillas.</p></div>" + figura("world-cup-football-gif-by-dazn.gif", "Animación de un futbolista que arranca con energía", "Ocho paradas. Vamos a ello.", "gif-reaccion") + "<div class=\"acciones-fila\"><a class=\"btn btn-granate\" href=\"#/parada/1/test\">Empieza por el test: ¿cuál es tu camino?</a></div><h2>Mapa del recorrido</h2><ol class=\"mapa\">" + mapa + "</ol></div>";
  }

  function htmlCierre() {
    var m = window.CONTENIDO.meta;
    var c = window.CONTENIDO.cierre;
    return '<article class="cartel"><figure class="cartel-foto"><img alt="Cabecera del taller ¿Intervenir o investigar?" onerror="this.closest(\'figure\').classList.add(\'sin-archivo\')" src="assets/cabecera.jpg"></figure><div class="cartel-cuerpo"><p class="antetitulo">' + esc(m.antetitulo) + '</p><h1 class="cierre-titulo">' + esc(c.gracias) + '</h1><hr class="filete"><p class="cartel-sub">' + esc(c.animo) + "</p><p>" + esc(c.mapa) + "</p><p>" + esc(c.recordatorio) + '</p><p class="cartel-meta">' + esc(c.nombre) + '</p><p><a href="' + esc(m.web) + '">' + esc(m.webTexto) + '</a></p><img class="logo-color" alt="Logotipo" onerror="this.classList.add(\'sin-archivo\')" src="assets/logo_color.png"></div></article>';
  }

  function htmlIdea() {
    var idea = window.CONTENIDO.idea;
    var pasos = idea.pasos.map(function (p) {
      var extra = p.n === "5"
        ? '<p><a href="#/parada/5">Ir a la parada 5, la estructura</a></p>'
        : (p.n === "6" ? '<p><a href="#/parada/7">Ir a la parada 7, la revisión</a></p>' : "");
      return '<li><a class="paso-enlace" href="' + p.href + '"><span class="n">' + esc(p.n) + '</span><span><strong>' + esc(p.titulo) + "</strong><br>" + esc(p.texto) + "</span></a>" + extra + "</li>";
    }).join("");
    return '<article><p class="antetitulo">Si te quedas con una sola idea</p><h1 class="idea-frase">' + esc(idea.frase) + '</h1><hr class="filete"><p class="lead">' + esc(idea.nota) + '</p><ol class="pasos-idea">' + pasos + "</ol></article>";
  }

  function htmlPreguntas() {
    var bloques = window.CONTENIDO.preguntas.map(function (p) {
      var cuerpo = paras(p.respuesta);
      var id = "faq-" + p.id;
      return '<div class="bloque"><button type="button" class="desplegable" aria-expanded="false" aria-controls="' + id + '" data-accion="desplegable"><span>' + esc(p.pregunta) + "</span>" + icono("chevron") + '</button><div id="' + id + '" class="desplegable-panel" hidden>' + cuerpo + "</div></div>";
    }).join("");
    var otras = window.CONTENIDO.preguntas.some(function (p) { return p.otras; });
    return '<article><h1>Preguntas frecuentes</h1><p class="lead">En el taller había 30 minutos para preguntas. Aquí tienes las que sirven para arrancar' + (otras ? ", y otras que suelen aparecer" : "") + ".</p>" + figura("thats-me-smiling-woman-gif-by-jackie-james.gif", "Animación de una persona levantando la mano", "Levanta la duda cuando te salga. Si no está aquí, apúntala para tu director o directora.", "gif-reaccion") + '<div class="buscador campo"><label for="busca-faq">Buscar en las preguntas</label><input id="busca-faq" type="search" data-busca="faq" autocomplete="off"></div><div id="lista-faq" class="pila">' + bloques + '</div><p id="faq-vacio" class="vacio-busqueda" hidden>Ninguna pregunta coincide con esa búsqueda.</p></article>';
  }

  function htmlGlosario() {
    var lista = window.CONTENIDO.glosario.slice().sort(function (a, b) {
      return a.termino.localeCompare(b.termino, "es", { sensitivity: "base" });
    });
    var letra = "";
    var html = lista.map(function (t) {
      var inicial = normaliza(t.termino).charAt(0).toUpperCase();
      var cabeza = "";
      if (inicial !== letra) {
        letra = inicial;
        cabeza = '<h2 class="letra-glosario" id="letra-' + esc(inicial) + '">' + esc(inicial) + "</h2>";
      }
      return cabeza + '<article class="glosario-item" id="glosario-' + t.id + '" data-glosario="' + esc(normaliza(t.termino + " " + (t.alias || "") + " " + t.definicion)) + '"><h3>' + esc(t.termino) + '</h3><p>' + esc(t.definicion) + '</p><p><a href="#/parada/' + t.parada + '">Se trabaja en la parada ' + t.parada + "</a></p></article>";
    }).join("");
    return '<article><h1>Glosario</h1><p class="lead">Los términos del taller, por orden alfabético. Cada uno enlaza con la parada donde se trabaja.</p><div class="acciones-fila no-imprimir"><button type="button" class="btn btn-secundario" data-accion="imprimir">' + icono("imprimir") + "Imprimir glosario</button></div><div class=\"buscador campo\"><label for=\"busca-glosario\">Buscar un término</label><input id=\"busca-glosario\" type=\"search\" data-busca=\"glosario\" autocomplete=\"off\"></div><div id=\"lista-glosario\">" + html + '</div><p id="glosario-vacio" class="vacio-busqueda" hidden>Ningún término coincide con esa búsqueda.</p></article>';
  }

  function htmlNo() {
    return '<article><h1>Esa página no está en el recorrido</h1><p><a href="#/inicio">Volver al inicio</a></p></article>';
  }

  function htmlParada1(p) {
    var eslabones = p.eslabones.map(function (e, i) {
      var id = "eslabon-" + e.id;
      return '<li><button type="button" data-accion="eslabon" aria-expanded="false" aria-controls="' + id + '"><span class="cadena-n">' + (i + 1) + '</span><span class="h-tarjeta">' + esc(e.titulo) + '</span></button><div id="' + id + '" class="eslabon-panel" hidden><p>' + esc(e.texto) + "</p></div></li>";
    }).join("");
    var puntos = p.tresPuntos.map(function (t) {
      return "<article class=\"tarjeta\"><h3>" + esc(t.titulo) + "</h3><p>" + esc(t.texto) + "</p></article>";
    }).join("");
    var cols = p.caminos.columnas.map(function (c) {
      var filas = c.filas.map(function (f) {
        return '<p class="fila-dato"><strong>' + esc(f[0]) + "</strong> " + esc(f[1]) + "</p>";
      }).join("");
      return '<article class="col-camino ' + c.via + '" data-col="' + c.id + '">' + viaMarca(c.via, c.nombre) + "<h3>" + esc(c.nombre) + "</h3>" + filas + '<p data-resalte-texto hidden><strong>Resaltada</strong></p></article>';
    }).join("");
    var test = p.test.preguntas.map(function (q) {
      var guardado = (estado.exercises["test-camino"] && estado.exercises["test-camino"].respuestas) || {};
      var ops = q.opciones.map(function (op) {
        var checked = guardado[q.id] === op.id ? " checked" : "";
        return '<label class="opcion"><input type="radio" name="test-' + q.id + '" value="' + op.id + '"' + checked + "> <span>" + esc(op.etiqueta) + "</span></label>";
      }).join("");
      return '<fieldset class="pregunta-test" id="test-' + q.id + '"><legend>' + esc(q.texto) + "</legend>" + ops + "</fieldset>";
    }).join("");
    var resultadoInicial = "";
    var resp = (estado.exercises["test-camino"] && estado.exercises["test-camino"].respuestas) || null;
    if (resp) {
      var ev = evaluarTest(resp, p.test);
      if (ev) resultadoInicial = htmlResultadoTest(ev, p.test);
    }
    var aliados = p.aliados.map(tarjetaGira).join("");
    return cabeceraParada(p) + '<div class="prosa">' + paras(p.intro) + "</div>" + figura("cadena.gif", "Animación de una cadena: la coherencia del TFM", "Un buen TFM es una cadena, no un collage.") + '<section class="bloque"><h2>La cadena</h2><div class="rejilla">' + puntos + '</div><ol class="cadena">' + eslabones + '</ol><div class="acciones-fila"><button type="button" class="btn btn-granate" data-accion="romper" aria-expanded="false" aria-controls="eslabon-roto">Romper un eslabón</button></div><div id="eslabon-roto" class="llamada" hidden><p>' + esc(p.eslabonRoto) + "</p></div></section>" + figura("caminos.gif", "Animación de dos caminos: investigación e intervención", "Dos caminos posibles. El tema puede ser el mismo.") + '<section class="bloque" data-comparador data-resalte=""><h2>Dos caminos</h2><p>' + esc(p.caminos.ojo) + '</p><div class="interruptor" role="group" aria-label="Resaltar una modalidad"><button type="button" class="btn btn-secundario inv" data-accion="resaltar" data-via="investigacion" aria-pressed="false">' + icono("lupa") + 'Investigación Social</button><button type="button" class="btn btn-secundario int" data-accion="resaltar" data-via="intervencion" aria-pressed="false">' + icono("camino") + 'Proyecto de Intervención</button></div><div class="comparador-cols">' + cols + "</div>" + p.caminos.matices.map(function (t) { return '<p class="llamada">' + esc(t) + "</p>"; }).join("") + desplegable("TFE y TFM", "<p>" + esc(p.caminos.notaTfe) + "</p>") + "</section>" + '<section class="bloque" id="test-camino"><h2>Test: ¿cuál es tu camino?</h2>' + hechoHtml("test-camino") + "<p>" + esc(p.test.intro) + "</p>" + test + '<button type="button" class="btn" data-accion="test-ver">Ver mi pista</button><div data-salida="test" aria-live="polite">' + resultadoInicial + "</div></section>" + '<section class="bloque"><h2>Tus cuatro aliados</h2><p>' + esc(p.aliadosIntro) + '</p><div class="aliados">' + aliados + "</div></section>" + pager(1);
  }

  function evaluarTest(respuestas, test) {
    var inv = 0;
    var inter = 0;
    var amplio = 0;
    var detalles = [];
    var completo = true;
    test.preguntas.forEach(function (q) {
      var op = q.opciones.find(function (o) { return o.id === respuestas[q.id]; });
      if (!op) {
        completo = false;
        return;
      }
      if (op.via === "investigacion") inv += 1;
      else if (op.via === "intervencion") inter += 1;
      else amplio += 1;
      detalles.push({ porque: op.porque, via: op.via });
    });
    if (!completo) return null;
    var via = "amplio";
    if (amplio > inv && amplio > inter) via = "amplio";
    else if (inv === inter) via = "amplio";
    else via = inv > inter ? "investigacion" : "intervencion";
    return { via: via, detalles: detalles, amplio: amplio };
  }

  function htmlResultadoTest(ev, test) {
    var titulo = ev.via === "investigacion" ? "Investigación Social" : (ev.via === "intervencion" ? "Proyecto de Intervención Social" : "Tu tema todavía es amplio");
    var viaClase = ev.via === "intervencion" ? "int" : "inv";
    var marca = ev.via === "amplio"
      ? "<p><strong>" + esc(titulo) + "</strong></p>"
      : viaMarca(viaClase, titulo);
    var porques = ev.detalles.map(function (d) { return "<li>" + esc(d.porque) + "</li>"; }).join("");
    var extra = "";
    if (ev.via !== "amplio" && ev.amplio > 0) {
      extra = "<p>Hay alguna respuesta abierta. No borra la pista, pero conviene cerrarla en la parada 2.</p>";
    }
    var enlace = ev.via === "amplio" ? '<p><a href="#/parada/2">Ir a la parada 2</a></p>' : '<p><a href="#/parada/2">Cuando quieras, delimita el problema en la parada 2</a></p>';
    return '<div class="resultado">' + marca + "<p>" + esc(test.resultados[ev.via]) + "</p><ul>" + porques + "</ul>" + extra + "<p>" + esc(test.cierre) + "</p>" + enlace + "</div>";
  }

  function htmlParada2(p) {
    var e = p.embudo;
    var campos = p.acotarCampos.map(function (c) {
      var valor = (estado.borradores.acotador && estado.borradores.acotador[c.id]) || "";
      return '<label class="campo" for="acota-' + c.id + '"><span>' + esc(c.etiqueta) + " · " + esc(c.pregunta) + '</span><input id="acota-' + c.id + '" type="text" data-campo="' + c.id + '" value="' + esc(valor) + '" placeholder="' + esc(c.placeholder) + '" autocomplete="off"><span class="ayuda">' + esc(c.ayuda) + "</span></label>";
    }).join("");
    var filtros = p.filtros.map(function (f) {
      return '<button type="button" class="btn btn-secundario ' + f.via + '" data-accion="filtro" data-filtro="' + f.id + '" aria-pressed="false">' + (f.via === "int" ? icono("camino") : icono("lupa")) + esc(f.etiqueta) + "</button>";
    }).join("");
    var paneles = p.filtros.map(function (f) {
      return '<div data-panel-filtro="' + f.id + '" hidden><p>' + esc(f.resumen) + "</p>" + listaTerminos(f.terminos) + "</div>";
    }).join("");
    return cabeceraParada(p) + '<div class="prosa">' + paras(p.intro) + "</div>" + figura("embudo.gif", "Animación de un embudo: del tema amplio al problema concreto", "Tema, problema y pregunta no son lo mismo.") + '<section class="bloque"><h2>Tema, problema y pregunta</h2><div class="embudo" id="embudo"><article class="embudo-nivel"><small>Tema</small><strong>' + esc(e.tema.texto) + "</strong><span>" + esc(e.tema.nota) + '</span></article><article class="embudo-nivel"><small>Problema</small><strong>' + esc(e.problema.texto) + "</strong><span>" + esc(e.problema.nota) + '</span></article><article class="embudo-nivel inv" id="embudo-ultimo" data-modo="pregunta"><small id="embudo-etiqueta">' + esc(e.pregunta.etiqueta) + '</small><strong id="embudo-texto">' + esc(e.pregunta.texto) + '</strong><span id="embudo-nota">' + esc(e.pregunta.nota) + '</span></article></div><div class="interruptor" role="group" aria-label="Último nivel del embudo"><button type="button" class="btn btn-secundario inv" data-accion="embudo" data-modo="pregunta" aria-pressed="true">' + icono("lupa") + 'Pregunta de investigación</button><button type="button" class="btn btn-secundario int" data-accion="embudo" data-modo="proposito" aria-pressed="false">' + icono("camino") + 'Propósito de intervención</button></div><p class="llamada">' + esc(e.justificacion) + "</p></section>" + '<section class="bloque" data-herramienta="acotador"><h2>Acota, acota y acota</h2><p>' + esc(p.acotarIntro) + "</p>" + campos + '<div class="frase-viva" data-salida="acotador" aria-live="polite"></div><div data-avisos="acotador"></div>' + botonesCopia("acotador") + "</section>" + figura("thinking-math-gif.gif", "Animación de alguien desbordado entre fórmulas y datos", "Si intentas abarcarlo todo, el trabajo se te viene encima.", "gif-reaccion") + '<section class="bloque"><h2>Herramientas para plantear el problema</h2><p>' + esc(p.herramientasIntro) + '</p><div class="interruptor" role="group" aria-label="Filtrar herramientas">' + filtros + '</div><div class="herramientas-grid">' + paneles + "</div></section>" + htmlEjercicioProblema(p) + pager(2);
  }

  function htmlEjercicioProblema(p) {
    var b = estado.borradores.ejercicio || {};
    var tipo = b.tipo || "pregunta";
    return '<section class="bloque" id="ejercicio-problema"><h2>Del tema amplio al problema concreto</h2>' + hechoHtml("ejercicio-problema") + figura("tick-doctor-who-gif-by-feliks-tomasz-konczakowski.gif", "Animación de un reloj en cuenta atrás", "Date un rato. Dónde, quiénes, qué exactamente y hasta dónde.", "gif-reaccion") + "<p>" + esc(p.ejercicio.intro) + '</p><label class="campo" for="ej-problematica"><span>1. Problemática específica, dentro de familias y salud mental</span><input id="ej-problematica" type="text" data-ej="problematica" value="' + esc(b.problematica || "") + '" autocomplete="off"></label><label class="campo" for="ej-contexto"><span>2. Contexto: ¿dónde?</span><input id="ej-contexto" type="text" data-ej="contexto" value="' + esc(b.contexto || "") + '" autocomplete="off"></label><label class="campo" for="ej-poblacion"><span>2. Población: ¿quiénes?</span><input id="ej-poblacion" type="text" data-ej="poblacion" value="' + esc(b.poblacion || "") + '" autocomplete="off"></label><fieldset class="pregunta-test"><legend>3. ¿Qué formulas?</legend><label class="opcion"><input type="radio" name="ej-tipo" value="pregunta"' + (tipo !== "proposito" ? " checked" : "") + "> <span>Una pregunta de investigación</span></label><label class=\"opcion\"><input type=\"radio\" name=\"ej-tipo\" value=\"proposito\"" + (tipo === "proposito" ? " checked" : "") + "> <span>Un propósito de intervención</span></label></fieldset><label class=\"campo\" for=\"ej-formula\"><span>Tu pregunta o tu propósito</span><textarea id=\"ej-formula\" data-ej=\"formula\">" + esc(b.formula || "") + '</textarea></label><button type="button" class="btn" data-accion="ejercicio-ver">He terminado: ver el ejemplo</button><div data-salida="ejercicio" aria-live="polite"></div></section>';
  }

  function htmlParada3(p) {
    var cualidades = p.cualidades.map(function (c) {
      return desplegable(c.titulo, "<p>" + esc(c.texto) + "</p>");
    }).join("");
    var errores = p.errores.map(function (e, i) {
      return desplegable((i + 1) + ". " + e.titulo, "<p>" + esc(e.texto) + "</p>");
    }).join("");
    var objetivos = '<div class="comparador-cols"><article class="tarjeta objetivo-ejemplo">' + viaMarca("inv", "Investigación Social · verbo de saber") + "<p><span class=\"verbo-marca inv\">" + esc(p.dosObjetivos.investigacion.verbo) + "</span> " + esc(p.dosObjetivos.investigacion.resto) + "</p><p>" + esc(p.dosObjetivos.investigacion.nota) + '</p></article><article class="tarjeta tarjeta-int objetivo-ejemplo">' + viaMarca("int", "Proyecto de Intervención · verbo de cambiar") + "<p><span class=\"verbo-marca int\">" + esc(p.dosObjetivos.intervencion.verbo) + "</span> " + esc(p.dosObjetivos.intervencion.resto) + "</p><p>" + esc(p.dosObjetivos.intervencion.nota) + "</p></article></div>";
    return cabeceraParada(p) + '<div class="prosa">' + paras(p.intro) + "</div>" + '<section class="bloque"><h2>Para qué sirven</h2><div class="comparador-cols"><article class="tarjeta"><h3>Objetivo general</h3><p>' + esc(p.general) + '</p></article><article class="tarjeta"><h3>Objetivos específicos</h3><p>' + esc(p.especificos) + "</p></article></div><h3>Cuatro cualidades</h3><div class=\"pila\">" + cualidades + "</div>" + desplegable("Un truco al leerlos", "<p>" + esc(p.truco) + "</p>") + "</section>" + htmlVerbos(p) + '<section class="bloque"><h2>Mismo tema, dos objetivos</h2><p><strong>Tema: </strong>' + esc(p.dosObjetivos.tema) + "</p><p>" + esc(p.dosObjetivos.nota) + "</p>" + objetivos + "</section>" + '<section class="bloque"><h2>Cinco errores frecuentes</h2><p>' + esc(p.erroresIntro) + '</p><div class="pila">' + errores + "</div><p>" + esc(p.errorBonus) + "</p>" + figura("facepalm-gif.gif", "Animación de alguien llevándose la mano a la frente", "Todos hemos escrito alguno de estos objetivos alguna vez.", "gif-reaccion") + "</section>" + htmlPiezas(p) + htmlLaboratorio(p) + pager(3);
  }

  function htmlVerbos(p) {
    var coloc = estado.borradores.verbos || {};
    var zonas = { banco: [], saber: [], cambiar: [], vacio: [] };
    p.verbos.forEach(function (v) {
      var z = zonas[coloc[v.id]] ? coloc[v.id] : "banco";
      zonas[z].push('<button type="button" class="chip" draggable="true" data-accion="verbo" data-verbo="' + v.id + '" aria-pressed="false">' + esc(v.texto) + "</button>");
    });
    function zona(id, clase, titulo, marca) {
      return '<section class="zona ' + clase + '" data-zona="' + id + '"><h3>' + titulo + "</h3>" + (marca || "") + '<div class="zona-hueco">' + zonas[id].join("") + '</div><button type="button" class="btn btn-secundario" data-accion="soltar" data-zona="' + id + '">Colocar aquí: ' + esc(titulo.replace(/<[^>]+>/g, "")) + "</button></section>";
    }
    return '<section class="bloque" id="juego-verbos"><h2>El verbo lo dice todo</h2>' + hechoHtml("verbos") + "<p>" + esc(p.verbosIntro) + '</p><p id="verbos-ayuda">' + esc(p.verbosAyuda) + '</p><h3>Verbos por clasificar</h3><div class="banco zona-hueco" data-zona="banco" aria-describedby="verbos-ayuda">' + zonas.banco.join("") + '</div><div class="acciones-fila"><button type="button" class="btn btn-secundario" data-accion="soltar" data-zona="banco">Devolver al montón</button></div><div class="zonas-verbos">' + zona("saber", "zona-saber", "Saber", viaMarca("inv", "Investigación")) + zona("cambiar", "zona-cambiar", "Cambiar", viaMarca("int", "Intervención")) + zona("vacio", "zona-vacio", "Verbo vacío", "<p>No dicen qué resultado esperas.</p>") + '</div><button type="button" class="btn" data-accion="verbos-comprobar">Comprobar</button><div data-salida="verbos" aria-live="polite"></div></section>';
  }

  function htmlPiezas(p) {
    var defs = [
      ["objetivo", "Objetivo", "Lo que quieres conseguir"],
      ["actividad", "Actividad", "Lo que haces para conseguirlo"],
      ["indicador", "Indicador", "Cómo sabrás si lo has conseguido"]
    ];
    var orden = ["act", "ind", "obj"];
    var guardado = estado.borradores.piezas || {};
    var frases = orden.map(function (id) {
      return p.piezas.find(function (x) { return x.id === id; });
    }).map(function (item) {
      var radios = defs.map(function (d) {
        var checked = guardado[item.id] === d[0] ? " checked" : "";
        return '<label class="opcion"><input type="radio" name="pieza-' + item.id + '" value="' + d[0] + '"' + checked + "> <span>" + esc(d[1]) + "</span></label>";
      }).join("");
      return '<fieldset class="pregunta-test"><legend>«' + esc(item.frase) + "»</legend>" + radios + "</fieldset>";
    }).join("");
    var leyenda = defs.map(function (d) {
      return "<li><strong>" + esc(d[1]) + ":</strong> " + esc(d[2]) + "</li>";
    }).join("");
    return '<section class="bloque"><h2>Cada cosa en su sitio</h2>' + hechoHtml("piezas") + "<p>" + esc(p.piezasIntro) + "</p><ul>" + leyenda + "</ul>" + frases + '<button type="button" class="btn" data-accion="piezas-comprobar">Comprobar</button><div data-salida="piezas" aria-live="polite"></div>' + desplegable("¿Y las conclusiones?", "<p>" + esc(p.conclusiones) + "</p>") + "</section>";
  }

  function htmlLaboratorio(p) {
    var textos = estado.borradores.laboratorio || {};
    var items = p.laboratorio.map(function (it) {
      return '<article class="lab-item"><h3>Objetivo ' + it.id + "</h3><p>«" + esc(it.texto) + "»</p><label class=\"campo\" for=\"lab-" + it.id + "\"><span>Tu versión</span><textarea id=\"lab-" + it.id + "\" data-lab=\"" + it.id + "\">" + esc(textos[it.id] || "") + '</textarea></label><div class="acciones-fila"><button type="button" class="btn btn-secundario" data-accion="lab" data-lab-tipo="falla" data-lab-id="' + it.id + '" aria-expanded="false" aria-controls="lab-falla-' + it.id + '">Ver qué falla</button><button type="button" class="btn btn-secundario" data-accion="lab" data-lab-tipo="propuesta" data-lab-id="' + it.id + '" aria-expanded="false" aria-controls="lab-propuesta-' + it.id + '">Ver propuesta</button></div><div id="lab-falla-' + it.id + '" hidden><p>' + esc(it.falla) + '</p></div><div id="lab-propuesta-' + it.id + '" hidden><p>' + esc(it.propuesta) + "</p></div></article>";
    }).join("");
    return '<section class="bloque"><h2>Laboratorio de objetivos</h2>' + hechoHtml("laboratorio") + "<p>" + esc(p.laboratorioIntro) + "</p>" + figura("happy-episode-1-gif-by-the-simpsons.gif", "Animación de un científico en su laboratorio", "Prueba, reescribe y quédate con el objetivo que sí se sostiene.", "gif-reaccion") + items + "</section>";
  }

  function htmlParada4(p) {
    var cadena = p.cadena.map(function (c, i) {
      var id = "met-" + i;
      return '<li><button type="button" data-accion="eslabon" aria-expanded="false" aria-controls="' + id + '"><span class="cadena-n">' + (i + 1) + '</span><span class="h-tarjeta">' + esc(c.titulo) + '</span></button><div id="' + id + '" class="eslabon-panel" hidden><p>' + esc(c.texto) + "</p></div></li>";
    }).join("");
    var logicas = p.dosLogicas.map(function (l) {
      return '<article class="tarjeta' + (l.via === "int" ? " tarjeta-int" : "") + '">' + viaMarca(l.via, l.titulo) + "<p>" + esc(l.texto) + "</p></article>";
    }).join("");
    function decisiones(lista) {
      return '<div class="pila">' + lista.map(function (d) {
        var extra = d.terminos ? listaTerminos(d.terminos) : "";
        return desplegable(d.titulo + ": " + d.resumen, "<p>" + esc(d.texto) + "</p>" + extra);
      }).join("") + "</div>";
    }
    var evaluar = p.evaluar.map(function (ev) {
      var t = termino(ev.termino);
      return desplegable(ev.titulo + " · " + ev.pregunta, "<p>" + esc(ev.resumen) + "</p><p>" + esc(t ? t.definicion : "") + "</p>");
    }).join("");
    var instrumentos = listaTerminos(p.instrumentos);
    var ejemplo = p.indicadorEjemplo.piezas.map(function (pieza, i) {
      var clases = ["pieza-cuanto", "pieza-quienes", "pieza-cambio", "pieza-plazo"];
      return '<span class="pieza ' + clases[i] + '">' + esc(pieza[0]) + " <span class=\"sr-only\">(" + esc(pieza[1]) + ")</span></span>";
    }).join(" + ");
    var ind = estado.borradores.indicador || {};
    var filas = filasMatriz();
    return cabeceraParada(p) + '<div class="prosa">' + paras(p.intro) + '</div><section class="bloque"><h2>La cadena metodológica</h2><ol class="cadena">' + cadena + '</ol><p class="llamada"><strong>Pregunta de control. </strong>' + esc(p.preguntaControl) + "</p><p>" + esc(p.coherencia) + '</p><div class="comparador-cols">' + logicas + "</div></section>" + '<section class="bloque"><h2>Si investigas, o si intervienes</h2><div class="interruptor" role="group" aria-label="Decisiones según el camino"><button type="button" class="btn btn-secundario inv" data-accion="pestana" data-pestana="investigas" aria-pressed="true">' + icono("lupa") + 'Si investigas</button><button type="button" class="btn btn-secundario int" data-accion="pestana" data-pestana="intervienes" aria-pressed="false">' + icono("camino") + 'Si intervienes</button></div><div data-pestana-panel="investigas">' + decisiones(p.investigar) + "<p>" + esc(p.plusCalidad) + '</p></div><div data-pestana-panel="intervienes" hidden><p>' + esc(p.intervenirIntro) + "</p>" + decisiones(p.intervenir) + "</div></section>" + htmlMatriz(filas) + '<section class="bloque"><h2>Evaluar un proyecto que no vas a ejecutar</h2><p>' + esc(p.evaluarIntro) + '</p><div class="pila">' + evaluar + "</div><h3>Déjalos diseñados en los anexos</h3>" + instrumentos + "</section>" + htmlIndicador(p, ind, ejemplo) + htmlDiseno(p) + pager(4);
  }

  function filasMatriz() {
    if (!Array.isArray(estado.borradores.matriz) || !estado.borradores.matriz.length) {
      estado.borradores.matriz = [
        { objetivo: "", tecnica: "" },
        { objetivo: "", tecnica: "" },
        { objetivo: "", tecnica: "" }
      ];
    }
    return estado.borradores.matriz;
  }

  function htmlFilaMatriz(f, i) {
    return "<tr><td><label class=\"sr-only\" for=\"mx-o-" + i + "\">Objetivo específico, fila " + (i + 1) + "</label><input id=\"mx-o-" + i + "\" type=\"text\" data-matriz=\"objetivo\" data-fila=\"" + i + "\" value=\"" + esc(f.objetivo) + "\" autocomplete=\"off\"></td><td><label class=\"sr-only\" for=\"mx-t-" + i + "\">Técnica o actividad, fila " + (i + 1) + "</label><input id=\"mx-t-" + i + "\" type=\"text\" data-matriz=\"tecnica\" data-fila=\"" + i + "\" value=\"" + esc(f.tecnica) + "\" autocomplete=\"off\"></td><td><button type=\"button\" class=\"btn btn-secundario\" data-accion=\"matriz-quitar\" data-fila=\"" + i + "\">Quitar fila " + (i + 1) + "</button></td></tr>";
  }

  function htmlMatriz(filas) {
    return '<section class="bloque" data-herramienta="matriz"><h2>Matriz de coherencia</h2><p>Añade tus objetivos específicos y, al lado, la técnica o actividad que los trabaja.</p><div class="tabla-wrap"><table><caption>Objetivos específicos y técnica o actividad</caption><thead><tr><th>Objetivo específico</th><th>Técnica o actividad</th><th>Quitar</th></tr></thead><tbody data-matriz-cuerpo>' + filas.map(htmlFilaMatriz).join("") + '</tbody></table></div><div class="acciones-fila"><button type="button" class="btn btn-secundario" data-accion="matriz-fila">Añadir fila</button></div><div data-avisos="matriz" aria-live="polite"></div>' + botonesCopia("matriz") + "</section>";
  }

  function htmlIndicador(p, ind, ejemplo) {
    function campo(id, etiqueta, pregunta) {
      return '<label class="campo" for="ind-' + id + '"><span>' + esc(etiqueta) + " · " + esc(pregunta) + '</span><input id="ind-' + id + '" type="text" data-ind="' + id + '" value="' + esc(ind[id] || "") + '" autocomplete="off"></label>';
    }
    return '<section class="bloque" data-herramienta="indicador"><h2>La fórmula de un buen indicador</h2><p>' + esc(p.indicadorIntro) + '</p><ul class="leyenda-piezas"><li class="pieza-cuanto">Cuánto</li><li class="pieza-quienes">Quiénes</li><li class="pieza-cambio">Qué cambia</li><li class="pieza-plazo">Cuándo</li></ul>' + campo("cuanto", "Cuánto", "¿% o número?") + campo("quienes", "Quiénes", "¿destinatarios?") + campo("cambio", "Qué cambia", "¿cambio observable?") + campo("plazo", "Cuándo", "¿plazo?") + '<div class="frase-viva" data-salida="indicador" aria-live="polite"></div><div data-avisos="indicador"></div>' + botonesCopia("indicador") + '<h3>Ejemplo</h3><p>«' + esc(p.indicadorEjemplo.frase) + "»</p><p>" + ejemplo + "</p>" + desplegable("Si falta una pieza", "<p>" + esc(p.indicadorMal) + "</p>") + desplegable("Otro ejemplo, para el objetivo de comunicación asertiva", "<p>" + esc(p.indicadorMini) + "</p>") + "</section>";
  }

  function htmlDiseno(p) {
    var d = p.diseno;
    var marcas = estado.borradores.diseno || {};
    var piezas = d.piezas.map(function (pz) {
      var checked = marcas[pz.id] ? " checked" : "";
      return '<label class="opcion"><input type="checkbox" data-diseno="' + pz.id + '"' + checked + "> <span>" + esc(pz.texto) + "</span></label>";
    }).join("");
    return '<section class="bloque" id="diseno-caso"><h2>¿Tiene sentido este diseño?</h2>' + hechoHtml("diseno") + "<p>" + esc(d.intro) + '</p><article class="tarjeta"><h3>Objetivo general</h3><p>' + esc(d.objetivo) + '</p><h3>Metodología propuesta</h3><p>' + esc(d.metodologia) + '</p></article><fieldset class="pregunta-test"><legend>Marca las piezas que no encajan</legend>' + piezas + '</fieldset><button type="button" class="btn" data-accion="diseno-comprobar">Comprobar y ver la alternativa</button><div data-salida="diseno" aria-live="polite"></div></section>';
  }

  function htmlParada5(p) {
    var flujo = p.apartados.map(function (a, i) {
      var id = "apartado-" + i;
      return '<li><button type="button" data-accion="eslabon" aria-expanded="false" aria-controls="' + id + '"><span class="cadena-n">' + (i + 1) + '</span><span class="h-tarjeta">' + esc(a.titulo) + '</span><span class="ayuda">' + esc(a.funcion) + '</span></button><div id="' + id + '" class="eslabon-panel" hidden><p>' + esc(a.texto) + "</p></div></li>";
    }).join("");
    var guardado = (estado.borradores.estructuraVia) || "investigacion";
    return cabeceraParada(p) + '<div class="prosa">' + paras(p.intro) + '</div><section class="bloque"><h2>La estructura también argumenta</h2><ol class="flujo">' + flujo + '</ol><p class="llamada"><strong>Regla de oro. </strong>' + esc(p.regla) + "</p></section>" + '<section class="bloque" id="tabla-camino" data-estructura="' + guardado + '"><h2>Marco teórico y producto final</h2><div class="interruptor" role="group" aria-label="Ver el camino"><button type="button" class="btn btn-secundario inv" data-accion="estructura" data-via="investigacion" aria-pressed="' + (guardado === "investigacion" ? "true" : "false") + '">' + icono("lupa") + 'Investigación</button><button type="button" class="btn btn-secundario int" data-accion="estructura" data-via="intervencion" aria-pressed="' + (guardado === "intervencion" ? "true" : "false") + '">' + icono("camino") + 'Intervención</button></div><div class="tabla-wrap"><table><caption>Qué cambia según el camino</caption><thead><tr><th>Apartado</th><th>En el camino resaltado</th></tr></thead><tbody data-estructura-cuerpo></tbody></table></div><p class="llamada">' + esc(p.caminos.ojo) + "</p></section>" + pager(5);
  }

  function htmlParada6(p) {
    var pasos = p.pasos.map(function (s, i) {
      return desplegable((i + 1) + ". " + s.titulo, "<p><strong>" + esc(s.resumen) + "</strong></p><p>" + esc(s.texto) + "</p>");
    }).join("");
    var cualidades = p.cualidades.map(function (c) {
      return desplegable(c.titulo, "<p>" + esc(c.texto) + "</p>");
    }).join("");
    var revision = p.revisionTexto.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    var ayuda = p.iaAyuda.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    var ojo = p.iaOjo.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    var orden = ["buscar", "referencias", "organizar", "opaco", "revisar", "autor", "ideas"];
    var guardado = estado.borradores.ia || {};
    var items = orden.map(function (id) {
      return p.iaItems.find(function (x) { return x.id === id; });
    }).map(function (it) {
      var a = guardado[it.id] === "razonable" ? " checked" : "";
      var b = guardado[it.id] === "arriesgado" ? " checked" : "";
      return '<fieldset class="pregunta-test"><legend>' + esc(it.texto) + '</legend><label class="opcion"><input type="radio" name="ia-' + it.id + '" value="razonable"' + a + '> <span>Razonable</span></label><label class="opcion"><input type="radio" name="ia-' + it.id + '" value="arriesgado"' + b + "> <span>Arriesgado</span></label></fieldset>";
    }).join("");
    var apa = p.apa.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    return cabeceraParada(p) + '<div class="prosa">' + paras(p.intro) + '</div><section class="bloque"><h2>Busca, filtra y usa</h2><div class="pila">' + pasos + '</div></section><section class="bloque"><h2>APA 7.ª edición</h2><article class="cita-apa"><ul>' + apa + "</ul><p>" + esc(p.gestor) + "</p></article></section>" + '<section class="bloque"><h2>Escribe para que te entiendan</h2><p>' + esc(p.escribirIntro) + '</p><div class="pila">' + cualidades + "</div><h3>Al revisar, fíjate en</h3><ul>" + revision + "</ul><p>" + esc(p.consistencia) + "</p><p>" + esc(p.enVozAlta) + "</p></section>" + '<section class="bloque"><h2>IA: tu ayudante, no tu autor</h2>' + hechoHtml("ia") + figura("working-work-at-home-gif-by-blife-protocol.gif", "Animación de un robot escribiendo a toda velocidad", "Puede escribir muy rápido. Si no puedes explicar un párrafo, no debería estar en tu TFM.", "gif-reaccion") + "<p>" + esc(p.iaIntro) + '</p><div class="dos-col"><article class="tarjeta"><h3>Te puede ayudar a…</h3><ul>' + ayuda + '</ul></article><article class="tarjeta"><h3>Pero ojo…</h3><ul>' + ojo + "</ul></article></div><h3>Clasifica estos usos</h3>" + items + '<button type="button" class="btn" data-accion="ia-comprobar">Comprobar</button><div data-salida="ia" aria-live="polite"></div></section>' + pager(6);
  }

  function htmlParada7(p) {
    var grupos = p.grupos.map(function (g) {
      var items = g.items.map(function (it) {
        var checked = estado.checklist[it.id] ? " checked" : "";
        return '<li><label><input type="checkbox" data-check="' + it.id + '"' + checked + "> <span>" + esc(it.texto) + "</span></label></li>";
      }).join("");
      var nota = g.nota ? "<p>" + esc(g.nota) + "</p>" : "";
      return "<section><h3>" + esc(g.titulo) + "</h3>" + nota + '<ul class="lista-check">' + items + "</ul></section>";
    }).join("");
    var roles = p.roles.map(function (r) {
      return '<article class="tarjeta"><h3>' + esc(r.titulo) + "</h3><p>" + esc(r.texto) + "</p></article>";
    }).join("");
    return cabeceraParada(p) + '<div class="prosa">' + paras(p.intro) + "</div>" + figura("checklist.gif", "Animación de una lista de comprobación antes del depósito", "Antes de depositar, repasa.") + '<section class="bloque" id="lista-revision"><h2>Antes de depositar, repasa</h2><p class="contador" data-contador="revision"></p><div class="acciones-fila no-imprimir"><button type="button" class="btn btn-secundario" data-accion="imprimir">' + icono("imprimir") + "Imprimir la lista</button></div>" + grupos + "</section>" + '<section class="bloque"><h2>Quién hace qué</h2><div class="dos-col">' + roles + "</div></section>" + pager(7);
  }

  function htmlParada8(p) {
    var pasos = p.pasos.map(function (s, i) {
      return '<li class="tarjeta"><span class="paso-n">' + (i + 1) + "</span><h3>" + esc(s.titulo) + "</h3><p>" + esc(s.texto) + "</p></li>";
    }).join("");
    var tips = p.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    var cartas = p.tribunal.map(tarjetaGira).join("");
    return cabeceraParada(p) + '<div class="prosa">' + paras(p.intro) + '</div><section class="bloque"><h2>Cómo montar tu presentación</h2><ol class="pasos">' + pasos + "</ol><ul>" + tips + "</ul></section>" + figura("crono.gif", "Animación de un cronómetro para ensayar la defensa", "Ensaya en voz alta y cronometrado.") + '<section class="bloque"><h2>Cronómetro de ensayo</h2><div class="cronometro" data-herramienta="crono"><p>' + esc(p.cronoAyuda) + '</p><div class="campo-linea"><label class="campo"><span>Minutos</span><input type="number" min="0" max="180" step="1" inputmode="numeric" data-crono-min aria-describedby="crono-ayuda"></label><label class="campo"><span>Segundos</span><input type="number" min="0" max="59" step="1" inputmode="numeric" data-crono-seg></label></div><p id="crono-ayuda" class="sr-only">' + esc(p.cronoAyuda) + '</p><p class="tiempo-grande" data-crono-tiempo>--:--</p><p data-crono-aviso></p><div class="acciones-fila"><button type="button" class="btn" data-accion="cron-inicio">' + icono("play") + 'Iniciar</button><button type="button" class="btn btn-secundario" data-accion="cron-pausa">' + icono("pause") + 'Pausa</button><button type="button" class="btn btn-secundario" data-accion="cron-reinicio">' + icono("rotate") + "Reiniciar</button></div></div></section>" + '<section class="bloque"><h2>Cuando pregunta el tribunal</h2><p>' + esc(p.tribunalIntro) + "</p>" + figura("nervous-the-big-bang-theory-gif.gif", "Animación de alguien respirando para calmarse", "Respira. Escucha la pregunta entera y responde a eso.", "gif-reaccion") + '<div class="tribunal">' + cartas + "</div><p>La defensa demuestra que dominas tu trabajo y que es tuyo.</p></section>" + pager(8);
  }

  function htmlRuta(ruta) {
    if (ruta.pagina === "inicio") return htmlInicio();
    if (ruta.pagina === "cierre") return htmlCierre();
    if (ruta.pagina === "idea") return htmlIdea();
    if (ruta.pagina === "preguntas") return htmlPreguntas();
    if (ruta.pagina === "glosario") return htmlGlosario();
    if (ruta.pagina === "no") return htmlNo();
    var p = parada(ruta.id);
    var cuerpo = [htmlParada1, htmlParada2, htmlParada3, htmlParada4, htmlParada5, htmlParada6, htmlParada7, htmlParada8][ruta.id - 1](p);
    return "<article>" + cuerpo + "</article>";
  }

  function tituloDe(ruta) {
    var base = "¿Intervenir o investigar?";
    if (ruta.pagina === "parada") return parada(ruta.id).titulo + " · " + base;
    var nombres = { inicio: "Inicio", idea: "Idea central", preguntas: "Preguntas frecuentes", glosario: "Glosario", cierre: "Cierre", no: "Página no encontrada" };
    return nombres[ruta.pagina] + " · " + base;
  }

  function pintarMenu(ruta) {
    document.querySelectorAll(".menu a[data-ruta]").forEach(function (a) {
      if (a.dataset.ruta === ruta.pagina) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var toggle = document.getElementById("submenu-toggle");
    if (ruta.pagina === "parada") toggle.setAttribute("aria-current", "true");
    else toggle.removeAttribute("aria-current");
    document.querySelectorAll(".submenu a").forEach(function (a) {
      var id = a.dataset.parada;
      if (ruta.pagina === "parada" && String(ruta.id) === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
      var marca = a.querySelector(".visitada-mini");
      if (marca) marca.textContent = estado.visited[id] ? "Visitada" : "";
    });
  }

  function pintarBarra(ruta) {
    var barra = document.getElementById("barra-parada");
    if (ruta.pagina !== "parada") {
      barra.hidden = true;
      barra.innerHTML = "";
      return;
    }
    var p = parada(ruta.id);
    var items = window.CONTENIDO.paradas.map(function (item) {
      var actual = item.id === ruta.id;
      var vista = !!estado.visited[String(item.id)];
      var texto = "Parada " + item.id + " " + item.titulo + (actual ? ", parada actual" : "") + (vista ? ", visitada" : ", sin visitar");
      return '<li><a href="#/parada/' + item.id + '"' + (actual ? ' aria-current="step"' : "") + (vista ? ' class="vista"' : "") + '><span aria-hidden="true">' + item.numero + '</span><span class="sr-only">' + esc(texto) + "</span></a></li>";
    }).join("");
    barra.hidden = false;
    barra.innerHTML = '<div class="barra-parada-interior"><p>Parada ' + ruta.id + " de 8 · " + esc(p.titulo) + '</p><ol class="barra-lista">' + items + "</ol></div>";
  }

  function construirSubmenu() {
    var ul = document.getElementById("submenu-paradas");
    ul.innerHTML = window.CONTENIDO.paradas.map(function (p) {
      return '<li><a href="#/parada/' + p.id + '" data-parada="' + p.id + '"><span class="num-mini">' + p.numero + "</span><span>" + esc(p.titulo) + '</span><span class="visitada-mini"></span></a></li>';
    }).join("");
  }

  function abrirMenu(abierto) {
    var nav = document.getElementById("menu-principal");
    var btn = document.getElementById("nav-toggle");
    nav.dataset.abierto = abierto ? "true" : "false";
    btn.setAttribute("aria-expanded", String(abierto));
    if (abierto && window.matchMedia("(max-width: 979px)").matches) {
      document.querySelector(".menu-paradas").classList.add("abierto");
      document.getElementById("submenu-toggle").setAttribute("aria-expanded", "true");
    }
  }

  function render() {
    if (crono.id) {
      window.clearInterval(crono.id);
      crono.id = null;
      crono.marcha = false;
    }
    seq = 0;
    verboCogido = null;
    var ruta = parseRuta(location.hash);
    if (ruta.pagina === "parada") {
      estado.visited[String(ruta.id)] = true;
      guardar();
    }
    document.body.className = "pagina-" + ruta.pagina + (ruta.pagina === "parada" ? " pagina-p" + ruta.id : "");
    pintarMenu(ruta);
    pintarBarra(ruta);
    document.title = tituloDe(ruta);
    var main = document.getElementById("contenido");
    main.classList.remove("entra");
    main.innerHTML = htmlRuta(ruta);
    void main.offsetWidth;
    main.classList.add("entra");
    abrirMenu(false);
    document.querySelector(".menu-paradas").classList.remove("abierto");
    document.getElementById("submenu-toggle").setAttribute("aria-expanded", "false");
    if (ruta.pagina === "parada" && ruta.id === 2) pintarAcotador();
    if (ruta.pagina === "parada" && ruta.id === 4) {
      pintarIndicador();
      pintarAvisosMatriz();
    }
    if (ruta.pagina === "parada" && ruta.id === 5) pintarEstructura();
    if (ruta.pagina === "parada" && ruta.id === 7) pintarContador();
    vigilarMedios(main);
    enfocar(ruta);
  }

  function enfocar(ruta) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var destino = null;
    if (ruta.ancla === "test") destino = document.getElementById("test-camino");
    else if (ruta.ancla) destino = document.getElementById(ruta.ancla) || document.getElementById("glosario-" + ruta.ancla) || document.getElementById("faq-" + ruta.ancla);
    if (ruta.pagina === "preguntas" && ruta.ancla) {
      var panel = document.getElementById("faq-" + ruta.ancla);
      var btn = panel && document.querySelector('[aria-controls="' + panel.id + '"]');
      if (panel && btn) {
        panel.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        destino = btn;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (destino) {
      if (!destino.hasAttribute("tabindex")) destino.setAttribute("tabindex", "-1");
      destino.focus({ preventScroll: true });
      destino.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      return;
    }
    var h = document.querySelector("#contenido h1");
    if (h) {
      h.setAttribute("tabindex", "-1");
      try { h.focus({ preventScroll: true, focusVisible: false }); }
      catch (err) { h.focus({ preventScroll: true }); }
    }
  }

  function vigilarMedios(raiz) {
    raiz.querySelectorAll("img").forEach(function (img) {
      var fallo = function () {
        var fig = img.closest("figure");
        if (fig) fig.classList.add("sin-archivo");
        else img.classList.add("sin-archivo");
      };
      img.addEventListener("error", fallo);
      if (img.complete && img.naturalWidth === 0) fallo();
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raiz.querySelectorAll("img[data-gif]").forEach(congelarGif);
    }
  }

  function congelarGif(img) {
    if (img.dataset.congelado) return;
    img.dataset.congelado = "1";
    var hacer = function () {
      if (!img.naturalWidth || !img.parentNode) return;
      var c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      try {
        c.getContext("2d").drawImage(img, 0, 0);
      } catch (e) {
        return;
      }
      c.setAttribute("role", "img");
      c.setAttribute("aria-label", img.alt || "");
      img.replaceWith(c);
    };
    if (img.complete && img.naturalWidth) hacer();
    else img.addEventListener("load", hacer);
  }

  function toggleDesplegable(btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    var abierto = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!abierto));
    panel.hidden = abierto;
  }

  function girar(btn) {
    var abierto = btn.getAttribute("aria-expanded") === "true";
    var siguiente = !abierto;
    btn.setAttribute("aria-expanded", String(siguiente));
    btn.classList.toggle("girada", siguiente);
    var frente = btn.querySelector(".frente");
    var reverso = btn.querySelector(".reverso");
    if (frente) frente.setAttribute("aria-hidden", String(siguiente));
    if (reverso) reverso.setAttribute("aria-hidden", String(!siguiente));
  }

  function leerAcotador() {
    var root = document.querySelector("[data-herramienta='acotador']");
    var prev = estado.borradores.acotador || {};
    if (!root) return prev;
    var data = {};
    ["contexto", "poblacion", "fenomeno", "alcance"].forEach(function (id) {
      var input = root.querySelector('[data-campo="' + id + '"]');
      data[id] = input ? input.value : (prev[id] || "");
    });
    return data;
  }

  function avisosAcotador(data) {
    var msgs = [];
    Object.keys(data).forEach(function (campo) {
      var valor = (data[campo] || "").trim();
      if (!valor) return;
      if (/en general/i.test(valor)) msgs.push("«En general» deja esta pieza en el aire. Concreta un poco más.");
      if (/\bespaña\b/i.test(valor)) msgs.push("«España» entera suele ser demasiado para un TFM. ¿Puedes bajar a un municipio, un servicio, un centro o una asociación?");
      if (/todas las familias|todos los|toda la poblaci[oó]n|todo el mundo/i.test(valor)) msgs.push("Abarcar a «todas» las personas es un error de buena voluntad: el trabajo se vuelve inabarcable y superficial. Mejor un TFM pequeño y bien hecho.");
      if (campo === "poblacion" && /^(las |los )?familias\.?$/i.test(valor)) msgs.push("No «las familias» a secas. Por ejemplo: familias con hijos adolescentes atendidas en un servicio de orientación familiar.");
      if (campo === "fenomeno" && /^(la |el )?comunicaci[oó]n\.?$/i.test(valor)) msgs.push("No «la comunicación» a secas. Mejor la comunicación en situaciones de conflicto entre progenitores e hijos.");
    });
    return msgs.filter(function (m, i, arr) { return arr.indexOf(m) === i; });
  }

  function htmlFraseAcotada(data) {
    function trozo(valor, vacio) {
      var v = (valor || "").trim();
      if (!v) return '<span class="pieza pieza-vacia">' + esc(vacio) + "</span>";
      return "<strong>" + esc(v) + "</strong>";
    }
    return "<p>En " + trozo(data.contexto, "¿dónde?") + ", con " + trozo(data.poblacion, "¿quiénes?") + ", el fenómeno es " + trozo(data.fenomeno, "¿qué exactamente?") + ". Alcance: " + trozo(data.alcance, "¿hasta dónde?") + ".</p>";
  }

  function fraseAcotadaPlana(data) {
    function trozo(valor, vacio) {
      var v = (valor || "").trim();
      return v || vacio;
    }
    return "En " + trozo(data.contexto, "[¿dónde?]") + ", con " + trozo(data.poblacion, "[¿quiénes?]") + ", el fenómeno es " + trozo(data.fenomeno, "[¿qué exactamente?]") + ". Alcance: " + trozo(data.alcance, "[¿hasta dónde?]") + ".";
  }

  function pintarAcotador() {
    var root = document.querySelector("[data-herramienta='acotador']");
    if (!root) return;
    var data = leerAcotador();
    estado.borradores.acotador = data;
    guardar();
    root.querySelector("[data-salida='acotador']").innerHTML = htmlFraseAcotada(data);
    var avisos = avisosAcotador(data);
    var rellenos = ["contexto", "poblacion", "fenomeno", "alcance"].filter(function (k) { return (data[k] || "").trim(); }).length;
    if (rellenos === 0) avisos.push("Escribe en los cuatro campos y verás aquí tu problema delimitado.");
    else if (rellenos < 4) avisos.push("Si alguna pieza queda en el aire, el problema sigue siendo demasiado amplio.");
    else if (!avisos.length) avisos.push("Con las cuatro piezas, el problema ya se puede leer de un tirón.");
    root.querySelector("[data-avisos='acotador']").innerHTML = avisos.map(function (m, i) {
      var clase = i === avisos.length - 1 && rellenos === 4 && avisos.length === 1 ? "aviso-ok" : "aviso-amable";
      return '<p class="' + clase + '">' + esc(m) + "</p>";
    }).join("");
  }

  function leerIndicador() {
    var root = document.querySelector("[data-herramienta='indicador']");
    var prev = estado.borradores.indicador || {};
    if (!root) return prev;
    var data = {};
    ["cuanto", "quienes", "cambio", "plazo"].forEach(function (id) {
      var input = root.querySelector('[data-ind="' + id + '"]');
      data[id] = input ? input.value : (prev[id] || "");
    });
    return data;
  }

  function htmlIndicadorVivo(data) {
    function pieza(valor, clase, vacio) {
      var v = (valor || "").trim();
      if (!v) return '<span class="pieza pieza-vacia">' + esc(vacio) + "</span>";
      return '<span class="pieza ' + clase + '">' + esc(v) + "</span>";
    }
    return "<p>" + pieza(data.cuanto, "pieza-cuanto", "¿cuánto?") + " + " + pieza(data.quienes, "pieza-quienes", "¿quiénes?") + " + " + pieza(data.cambio, "pieza-cambio", "¿qué cambia?") + " + " + pieza(data.plazo, "pieza-plazo", "¿cuándo?") + "</p>";
  }

  function fraseIndicadorPlana(data) {
    function trozo(valor, vacio) { return (valor || "").trim() || vacio; }
    return trozo(data.cuanto, "[¿cuánto?]") + " + " + trozo(data.quienes, "[¿quiénes?]") + " + " + trozo(data.cambio, "[¿qué cambia?]") + " + " + trozo(data.plazo, "[¿cuándo?]");
  }

  function pintarIndicador() {
    var root = document.querySelector("[data-herramienta='indicador']");
    if (!root) return;
    var data = leerIndicador();
    estado.borradores.indicador = data;
    guardar();
    root.querySelector("[data-salida='indicador']").innerHTML = htmlIndicadorVivo(data);
    var claves = ["cuanto", "quienes", "cambio", "plazo"];
    var n = claves.filter(function (k) { return (data[k] || "").trim(); }).length;
    var msg = "";
    var clase = "aviso-amable";
    if (n === 0) msg = "Hacen falta las cuatro piezas: cuánto, quiénes, qué cambia y cuándo.";
    else if (n < 4) msg = "Si falta una pieza, el indicador no se puede medir. «Las familias mejoran su comunicación» no dice cuántas, cuánto ni cuándo.";
    else {
      msg = "Las cuatro piezas están. Cada objetivo específico necesita al menos un indicador, y cada indicador un instrumento que lo mida.";
      clase = "aviso-ok";
    }
    root.querySelector("[data-avisos='indicador']").innerHTML = '<p class="' + clase + '">' + esc(msg) + "</p>";
  }

  function leerMatrizDom() {
    var filas = filasMatriz();
    document.querySelectorAll("[data-matriz]").forEach(function (input) {
      var i = Number(input.dataset.fila);
      if (!filas[i]) return;
      filas[i][input.dataset.matriz] = input.value;
    });
    estado.borradores.matriz = filas;
    return filas;
  }

  function pintarAvisosMatriz() {
    var caja = document.querySelector("[data-avisos='matriz']");
    if (!caja) return;
    var filas = estado.borradores.matriz || [];
    var avisos = [];
    var completas = 0;
    filas.forEach(function (f, i) {
      var o = (f.objetivo || "").trim();
      var t = (f.tecnica || "").trim();
      if (o && t) completas += 1;
      else if (o) avisos.push("La fila " + (i + 1) + " tiene un objetivo y todavía no la técnica o actividad que lo trabaja.");
      else if (t) avisos.push("La fila " + (i + 1) + " tiene una técnica que no responde a ningún objetivo.");
    });
    if (!avisos.length && completas) avisos.push("Cada objetivo de la tabla tiene su técnica. Revisa también que no se te haya quedado ningún objetivo específico fuera.");
    caja.innerHTML = avisos.map(function (m) {
      var clase = completas && avisos.length === 1 && m.indexOf("Cada objetivo") === 0 ? "aviso-ok" : "aviso-amable";
      return '<p class="' + clase + '">' + esc(m) + "</p>";
    }).join("");
  }

  function reconstruirMatriz() {
    var cuerpo = document.querySelector("[data-matriz-cuerpo]");
    if (!cuerpo) return;
    var filas = filasMatriz();
    cuerpo.innerHTML = filas.map(htmlFilaMatriz).join("");
    pintarAvisosMatriz();
    guardar();
  }

  function textoMatriz() {
    var filas = estado.borradores.matriz || [];
    var lineas = [];
    filas.forEach(function (f, i) {
      var o = (f.objetivo || "").trim();
      var t = (f.tecnica || "").trim();
      if (!o && !t) return;
      lineas.push("Fila " + (i + 1));
      lineas.push("Objetivo: " + (o || "(falta el objetivo)"));
      lineas.push("Técnica o actividad: " + (t || "(falta la técnica)"));
    });
    return lineas.join("\n");
  }

  function pintarEstructura() {
    var root = document.getElementById("tabla-camino");
    if (!root) return;
    var via = root.getAttribute("data-estructura") || "investigacion";
    var filas = parada(5).caminos.filas.map(function (f) {
      var texto = via === "intervencion" ? f.intervencion : f.investigacion;
      var nombre = via === "intervencion" ? "Proyecto de Intervención" : "Investigación Social";
      return "<tr><th scope=\"row\">" + esc(f.titulo) + "</th><td>" + esc(texto) + " <span class=\"sr-only\">(" + esc(nombre) + ")</span></td></tr>";
    }).join("");
    root.querySelector("[data-estructura-cuerpo]").innerHTML = filas;
  }

  function pintarContador() {
    var nodo = document.querySelector("[data-contador='revision']");
    if (!nodo) return;
    var general = ["citas", "tablas", "plantilla", "historia", "lee-objetivos"];
    var extra = ["actividades", "anexos"];
    function cuenta(ids) {
      return ids.filter(function (id) { return estado.checklist[id]; }).length;
    }
    nodo.textContent = "Revisión general: " + cuenta(general) + " de " + general.length + ". Si intervienes: " + cuenta(extra) + " de " + extra.length + ". Se guarda en este navegador.";
  }

  function moverVerbo(id, zona) {
    var chip = document.querySelector('[data-verbo="' + id + '"]');
    var destino = document.querySelector('[data-zona="' + zona + '"] .zona-hueco, [data-zona="' + zona + '"].zona-hueco');
    if (!chip || !destino) return;
    destino.appendChild(chip);
    chip.classList.remove("encaja", "no-encaja");
    chip.setAttribute("aria-pressed", "false");
    var bor = estado.borradores.verbos || {};
    if (zona === "banco") delete bor[id];
    else bor[id] = zona;
    estado.borradores.verbos = bor;
    guardar();
    verboCogido = null;
    var nombresZona = { saber: "Saber", cambiar: "Cambiar", vacio: "Verbo vacío", banco: "el montón" };
    anunciar(chip.textContent.trim() + (zona === "banco" ? " vuelve al montón." : " colocado en " + nombresZona[zona] + "."));
  }

  function leerRadios(prefijo, ids) {
    var out = {};
    ids.forEach(function (id) {
      var marcado = document.querySelector('input[name="' + prefijo + id + '"]:checked');
      if (marcado) out[id] = marcado.value;
    });
    return out;
  }

  function copiarTexto(texto) {
    if (!texto || !String(texto).trim()) {
      anunciar("Todavía no hay texto para copiar.");
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(function () {
        anunciar("Texto copiado.");
      }).catch(function () { copiarFallback(texto); });
    } else copiarFallback(texto);
  }

  function copiarFallback(texto) {
    var ta = document.createElement("textarea");
    ta.value = texto;
    ta.setAttribute("readonly", "");
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    anunciar(ok ? "Texto copiado." : "No se ha podido copiar. Selecciona el texto y cópialo a mano.");
  }

  function limpiarHerramienta(id) {
    if (id === "acotador") {
      estado.borradores.acotador = { contexto: "", poblacion: "", fenomeno: "", alcance: "" };
      document.querySelectorAll("[data-campo]").forEach(function (input) { input.value = ""; });
      pintarAcotador();
      anunciar("Acotador limpio.");
    } else if (id === "indicador") {
      estado.borradores.indicador = { cuanto: "", quienes: "", cambio: "", plazo: "" };
      document.querySelectorAll("[data-ind]").forEach(function (input) { input.value = ""; });
      pintarIndicador();
      anunciar("Indicador limpio.");
    } else if (id === "matriz") {
      estado.borradores.matriz = [
        { objetivo: "", tecnica: "" },
        { objetivo: "", tecnica: "" },
        { objetivo: "", tecnica: "" }
      ];
      reconstruirMatriz();
      anunciar("Matriz limpia.");
    }
  }

  function textoCopia(id) {
    if (id === "acotador") return fraseAcotadaPlana(leerAcotador());
    if (id === "indicador") return fraseIndicadorPlana(leerIndicador());
    if (id === "matriz") return textoMatriz();
    return "";
  }

  function onClick(e) {
    var btn = e.target.closest("[data-accion]");
    if (!btn || !document.getElementById("contenido").contains(btn)) return;
    var accion = btn.dataset.accion;
    if (accion === "desplegable") toggleDesplegable(btn);
    else if (accion === "girar") girar(btn);
    else if (accion === "eslabon") {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var abierto = btn.getAttribute("aria-expanded") === "true";
      var lista = btn.closest("ol");
      if (lista) {
        lista.querySelectorAll("[data-accion='eslabon']").forEach(function (otro) {
          if (otro === btn) return;
          otro.setAttribute("aria-expanded", "false");
          var p = document.getElementById(otro.getAttribute("aria-controls"));
          if (p) p.hidden = true;
        });
      }
      btn.setAttribute("aria-expanded", String(!abierto));
      if (panel) panel.hidden = abierto;
    } else if (accion === "romper") {
      var roto = document.getElementById("eslabon-roto");
      var ya = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!ya));
      roto.hidden = ya;
    } else if (accion === "resaltar") {
      var box = document.querySelector("[data-comparador]");
      var via = btn.dataset.via;
      var actual = box.getAttribute("data-resalte");
      var siguiente = actual === via ? "" : via;
      box.setAttribute("data-resalte", siguiente);
      box.querySelectorAll("[data-col]").forEach(function (col) {
        var on = col.dataset.col === siguiente;
        col.classList.toggle("resaltada", on);
        var marca = col.querySelector("[data-resalte-texto]");
        if (marca) marca.hidden = !on;
      });
      box.querySelectorAll("[data-accion='resaltar']").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.via === siguiente && siguiente !== ""));
      });
    } else if (accion === "embudo") {
      var modo = btn.dataset.modo;
      var emb = parada(2).embudo;
      var pieza = modo === "proposito" ? emb.proposito : emb.pregunta;
      document.getElementById("embudo-etiqueta").textContent = pieza.etiqueta;
      document.getElementById("embudo-texto").textContent = pieza.texto;
      document.getElementById("embudo-nota").textContent = pieza.nota;
      var ultimo = document.getElementById("embudo-ultimo");
      ultimo.classList.toggle("inv", modo === "pregunta");
      ultimo.classList.toggle("int", modo === "proposito");
      document.querySelectorAll("[data-accion='embudo']").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.modo === modo));
      });
    } else if (accion === "filtro") {
      var id = btn.dataset.filtro;
      var pulsado = btn.getAttribute("aria-pressed") === "true";
      document.querySelectorAll("[data-accion='filtro']").forEach(function (b) {
        b.setAttribute("aria-pressed", "false");
      });
      document.querySelectorAll("[data-panel-filtro]").forEach(function (p) { p.hidden = true; });
      if (!pulsado) {
        btn.setAttribute("aria-pressed", "true");
        var panelF = document.querySelector('[data-panel-filtro="' + id + '"]');
        if (panelF) panelF.hidden = false;
      }
    } else if (accion === "test-ver") verTest();
    else if (accion === "ejercicio-ver") verEjercicio();
    else if (accion === "verbo") {
      verboCogido = btn.dataset.verbo;
      document.querySelectorAll("[data-verbo]").forEach(function (c) {
        c.setAttribute("aria-pressed", String(c === btn));
      });
      anunciar("Verbo elegido: " + btn.textContent + ". Ahora elige una columna.");
    } else if (accion === "soltar") {
      if (!verboCogido) {
        anunciar("Primero elige un verbo.");
        return;
      }
      moverVerbo(verboCogido, btn.dataset.zona);
    } else if (accion === "verbos-comprobar") comprobarVerbos();
    else if (accion === "piezas-comprobar") comprobarPiezas();
    else if (accion === "ia-comprobar") comprobarIa();
    else if (accion === "lab") abrirLab(btn);
    else if (accion === "matriz-fila") {
      filasMatriz().push({ objetivo: "", tecnica: "" });
      reconstruirMatriz();
      var inputs = document.querySelectorAll("[data-matriz='objetivo']");
      if (inputs.length) inputs[inputs.length - 1].focus();
    } else if (accion === "matriz-quitar") {
      var filas = filasMatriz();
      var idx = Number(btn.dataset.fila);
      if (filas.length === 1) filas[0] = { objetivo: "", tecnica: "" };
      else filas.splice(idx, 1);
      reconstruirMatriz();
    } else if (accion === "diseno-comprobar") comprobarDiseno();
    else if (accion === "copiar") copiarTexto(textoCopia(btn.dataset.copia));
    else if (accion === "limpiar") limpiarHerramienta(btn.dataset.limpia);
    else if (accion === "pestana") {
      var nombre = btn.dataset.pestana;
      document.querySelectorAll("[data-accion='pestana']").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      document.querySelectorAll("[data-pestana-panel]").forEach(function (panelP) {
        panelP.hidden = panelP.getAttribute("data-pestana-panel") !== nombre;
      });
    } else if (accion === "estructura") {
      var root = document.getElementById("tabla-camino");
      root.setAttribute("data-estructura", btn.dataset.via);
      estado.borradores.estructuraVia = btn.dataset.via;
      guardar();
      document.querySelectorAll("[data-accion='estructura']").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      pintarEstructura();
    } else if (accion === "cron-inicio") cronoIniciar();
    else if (accion === "cron-pausa") cronoPausa();
    else if (accion === "cron-reinicio") cronoReiniciar();
    else if (accion === "imprimir") window.print();
  }

  function verTest() {
    var test = parada(1).test;
    var respuestas = {};
    var falta = null;
    test.preguntas.forEach(function (q) {
      var marcado = document.querySelector('input[name="test-' + q.id + '"]:checked');
      if (marcado) respuestas[q.id] = marcado.value;
      else if (!falta) falta = q.id;
    });
    if (falta) {
      anunciar("Falta alguna pregunta del test.");
      var fs = document.getElementById("test-" + falta);
      if (fs) fs.scrollIntoView({ block: "center" });
      return;
    }
    var ev = evaluarTest(respuestas, test);
    document.querySelector("[data-salida='test']").innerHTML = htmlResultadoTest(ev, test);
    marcarEjercicio("test-camino", { respuestas: respuestas, via: ev.via });
  }

  function verEjercicio() {
    var b = {
      problematica: valorEj("problematica"),
      contexto: valorEj("contexto"),
      poblacion: valorEj("poblacion"),
      formula: valorEj("formula"),
      tipo: (document.querySelector('input[name="ej-tipo"]:checked') || {}).value || "pregunta"
    };
    estado.borradores.ejercicio = b;
    guardar();
    var ej = parada(2).ejercicio;
    var propio = [b.problematica, b.contexto, b.poblacion, b.formula].some(function (v) { return v.trim(); });
    var mia = propio
      ? "<p><strong>Lo tuyo. </strong>Problemática: " + esc(b.problematica || "(todavía en blanco)") + ". Contexto: " + esc(b.contexto || "(todavía en blanco)") + ". Población: " + esc(b.poblacion || "(todavía en blanco)") + ". " + (b.tipo === "proposito" ? "Propósito" : "Pregunta") + ": " + esc(b.formula || "(todavía en blanco)") + ".</p>"
      : "<p>Cuando escribas la tuya, vuelve a pulsar y la verás junto al ejemplo.</p>";
    document.querySelector("[data-salida='ejercicio']").innerHTML = mia + "<div class=\"resultado\"><h3>" + esc(ej.ejemploTitulo) + "</h3>" + paras(ej.ejemplo) + "<p>" + esc(ej.comparacion) + "</p></div>";
    marcarEjercicio("ejercicio-problema");
  }

  function valorEj(nombre) {
    var el = document.querySelector('[data-ej="' + nombre + '"]');
    return el ? el.value : "";
  }

  function comprobarVerbos() {
    var p = parada(3);
    var coloc = estado.borradores.verbos || {};
    var bien = 0;
    var mal = [];
    p.verbos.forEach(function (v) {
      var chip = document.querySelector('[data-verbo="' + v.id + '"]');
      var puesto = coloc[v.id] || "banco";
      var ok = puesto === v.grupo;
      if (chip) {
        chip.classList.toggle("encaja", ok);
        chip.classList.toggle("no-encaja", !ok);
      }
      if (ok) bien += 1;
      else mal.push("<li><strong>" + esc(v.texto) + "</strong>: " + esc(v.porque) + "</li>");
    });
    var intro = mal.length
      ? "Has colocado " + bien + " de " + p.verbos.length + " donde toca. Abajo va el porqué de los que todavía no encajan. Puedes moverlos y comprobar otra vez."
      : "Los " + p.verbos.length + " verbos están en su sitio. El verbo es lo primero que mira el tribunal: los de saber investigan, los de cambiar intervienen, y los vacíos hay que sustituirlos.";
    document.querySelector("[data-salida='verbos']").innerHTML = "<p>" + intro + "</p>" + (mal.length ? "<ul>" + mal.join("") + "</ul>" : "");
    marcarEjercicio("verbos", { bien: bien });
  }

  function comprobarClasificacion(prefijo, items, salida, ejercicioId) {
    var respuestas = leerRadios(prefijo, items.map(function (it) { return it.id; }));
    if (Object.keys(respuestas).length < items.length) {
      anunciar("Falta clasificar alguna frase.");
      return;
    }
    if (prefijo === "pieza-") estado.borradores.piezas = respuestas;
    if (prefijo === "ia-") estado.borradores.ia = respuestas;
    guardar();
    var mal = [];
    var bien = 0;
    items.forEach(function (it) {
      if (respuestas[it.id] === it.correcta) bien += 1;
      else mal.push("<li>" + esc(it.porque) + "</li>");
    });
    var intro = mal.length
      ? "Has acertado " + bien + " de " + items.length + ". Lo que no encaja tiene su explicación, para que puedas ajustarlo:"
      : "Las " + items.length + " están en su sitio. " + (ejercicioId === "piezas" ? "Objetivo, actividad e indicador responden a preguntas distintas." : "El TFM sigue siendo tuyo: la IA ayuda, no firma.");
    document.querySelector("[data-salida='" + salida + "']").innerHTML = "<p>" + intro + "</p>" + (mal.length ? "<ul>" + mal.join("") + "</ul>" : "");
    marcarEjercicio(ejercicioId);
  }

  function comprobarPiezas() {
    comprobarClasificacion("pieza-", parada(3).piezas, "piezas", "piezas");
  }

  function comprobarIa() {
    comprobarClasificacion("ia-", parada(6).iaItems, "ia", "ia");
  }

  function abrirLab(btn) {
    var id = btn.dataset.labId;
    var tipo = btn.dataset.labTipo;
    var panel = document.getElementById("lab-" + tipo + "-" + id);
    if (panel) panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    var lab = estado.exercises.laboratorio || { items: {} };
    lab.items = lab.items || {};
    lab.items[id] = true;
    var todos = parada(3).laboratorio.every(function (it) { return lab.items[it.id]; });
    lab.done = todos;
    estado.exercises.laboratorio = lab;
    guardar();
    if (todos) {
      var nodo = document.querySelector("[data-estado='laboratorio']");
      if (nodo) nodo.textContent = "Ejercicio hecho. Puedes repetirlo cuando quieras.";
    }
  }

  function comprobarDiseno() {
    var d = parada(4).diseno;
    var marcas = {};
    document.querySelectorAll("[data-diseno]").forEach(function (input) {
      marcas[input.dataset.diseno] = input.checked;
    });
    estado.borradores.diseno = marcas;
    var alguna = Object.keys(marcas).some(function (k) { return marcas[k]; });
    var bloques = d.piezas.map(function (pz) {
      var marcada = !!marcas[pz.id];
      var acierto = marcada !== pz.encaja;
      var cabeza = acierto
        ? "Has leído bien esta pieza."
        : (pz.encaja ? "Esta pieza puede quedarse: no hace falta marcarla." : "Esta pieza no encaja.");
      if (!marcada && !pz.encaja) cabeza = "Esta pieza no encaja, y no la habías marcado.";
      if (marcada && pz.encaja) cabeza = "La has marcado, y en realidad puede sostener el objetivo.";
      if (marcada && !pz.encaja) cabeza = "La has marcado, y sí: no encaja.";
      if (!marcada && pz.encaja) cabeza = "No la has marcado, y haces bien: esta pieza puede quedarse.";
      return "<li><strong>" + esc(cabeza) + "</strong> " + esc(pz.nota) + "</li>";
    }).join("");
    var intro = alguna
      ? "Vamos pieza por pieza."
      : "No has marcado ninguna pieza. Te las resumo igual, con calma.";
    document.querySelector("[data-salida='diseno']").innerHTML = "<p>" + intro + "</p><ul>" + bloques + "</ul><p><strong>Alternativa. </strong>" + esc(d.alternativa) + "</p><p>" + esc(d.cierre) + "</p>";
    marcarEjercicio("diseno");
  }

  function pintarCrono() {
    var el = document.querySelector("[data-crono-tiempo]");
    var caja = document.querySelector("[data-herramienta='crono']");
    if (!el || !caja) return;
    if (!crono.total && !crono.marcha && !crono.acabado) {
      el.textContent = "--:--";
      return;
    }
    var s = Math.max(0, Math.ceil(crono.restante));
    var m = Math.floor(s / 60);
    var r = s % 60;
    el.textContent = String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
    var umbral = crono.total >= 90 ? 60 : Math.max(10, Math.round(crono.total * 0.2));
    var poco = crono.restante > 0 && crono.restante <= umbral;
    caja.classList.toggle("queda-poco", poco || crono.acabado);
    var aviso = caja.querySelector("[data-crono-aviso]");
    if (crono.acabado) aviso.textContent = "Tiempo cumplido.";
    else if (poco) aviso.textContent = "Queda poco tiempo.";
    else aviso.textContent = "";
  }

  function segundosCrono() {
    var minEl = document.querySelector("[data-crono-min]");
    var segEl = document.querySelector("[data-crono-seg]");
    var min = minEl && minEl.value !== "" ? Number(minEl.value) : 0;
    var seg = segEl && segEl.value !== "" ? Number(segEl.value) : 0;
    if (!isFinite(min) || !isFinite(seg) || min < 0 || seg < 0 || min > 180 || seg > 59) return -1;
    return Math.round(min * 60 + seg);
  }

  function cronoIniciar() {
    if (crono.marcha) return;
    if (crono.restante > 0 && !crono.acabado) {
      crono.fin = Date.now() + crono.restante * 1000;
    } else {
      var total = segundosCrono();
      if (total < 0) {
        anunciar("Revisa los minutos y los segundos. Los minutos van de 0 a 180.");
        return;
      }
      if (total === 0) {
        anunciar("Escribe los minutos o los segundos que marque tu convocatoria.");
        return;
      }
      crono.total = total;
      crono.restante = total;
      crono.acabado = false;
      crono.fin = Date.now() + total * 1000;
    }
    crono.marcha = true;
    if (crono.id) window.clearInterval(crono.id);
    crono.id = window.setInterval(tickCrono, 200);
    pintarCrono();
    anunciar("Cronómetro en marcha.");
  }

  function tickCrono() {
    crono.restante = (crono.fin - Date.now()) / 1000;
    if (crono.restante <= 0) {
      crono.restante = 0;
      crono.marcha = false;
      crono.acabado = true;
      window.clearInterval(crono.id);
      crono.id = null;
      pintarCrono();
      anunciar("Tiempo cumplido.");
      return;
    }
    pintarCrono();
  }

  function cronoPausa() {
    if (!crono.marcha) return;
    crono.restante = Math.max(0, (crono.fin - Date.now()) / 1000);
    crono.marcha = false;
    window.clearInterval(crono.id);
    crono.id = null;
    pintarCrono();
    anunciar("Cronómetro en pausa.");
  }

  function cronoReiniciar() {
    if (crono.id) window.clearInterval(crono.id);
    crono.id = null;
    crono.marcha = false;
    crono.acabado = false;
    var total = segundosCrono();
    if (total > 0) {
      crono.total = total;
      crono.restante = total;
    } else {
      crono.total = 0;
      crono.restante = 0;
    }
    pintarCrono();
    anunciar("Cronómetro reiniciado.");
  }

  function onInput(e) {
    var t = e.target;
    if (t.matches("[data-campo]")) pintarAcotador();
    else if (t.matches("[data-ind]")) pintarIndicador();
    else if (t.matches("[data-matriz]")) {
      leerMatrizDom();
      guardar();
      pintarAvisosMatriz();
    } else if (t.matches("[data-lab]")) {
      var labs = estado.borradores.laboratorio || {};
      labs[t.dataset.lab] = t.value;
      estado.borradores.laboratorio = labs;
      guardar();
    } else if (t.matches("[data-ej]")) {
      var ej = estado.borradores.ejercicio || {};
      ej[t.dataset.ej] = t.value;
      estado.borradores.ejercicio = ej;
      guardar();
    } else if (t.matches("[data-busca='faq']")) filtrarFaq(t.value);
    else if (t.matches("[data-busca='glosario']")) filtrarGlosario(t.value);
  }

  function onChange(e) {
    var t = e.target;
    if (t.matches("[data-check]")) {
      estado.checklist[t.dataset.check] = t.checked;
      guardar();
      pintarContador();
    } else if (t.matches("[data-diseno]")) {
      var marcas = estado.borradores.diseno || {};
      marcas[t.dataset.diseno] = t.checked;
      estado.borradores.diseno = marcas;
      guardar();
    } else if (t.name === "ej-tipo") {
      var ej = estado.borradores.ejercicio || {};
      ej.tipo = t.value;
      estado.borradores.ejercicio = ej;
      guardar();
    }
  }

  function filtrarFaq(q) {
    var n = normaliza(q);
    var visibles = 0;
    document.querySelectorAll("#lista-faq .bloque").forEach(function (bloque) {
      var texto = normaliza(bloque.textContent);
      var ok = !n || texto.indexOf(n) !== -1;
      bloque.hidden = !ok;
      if (ok) visibles += 1;
    });
    var vacio = document.getElementById("faq-vacio");
    if (vacio) vacio.hidden = visibles !== 0;
  }

  function filtrarGlosario(q) {
    var n = normaliza(q);
    var visibles = 0;
    document.querySelectorAll(".glosario-item").forEach(function (item) {
      var ok = !n || (item.dataset.glosario || "").indexOf(n) !== -1;
      item.hidden = !ok;
      if (ok) visibles += 1;
    });
    document.querySelectorAll(".letra-glosario").forEach(function (h) {
      var nodo = h.nextElementSibling;
      var alguno = false;
      while (nodo && !nodo.classList.contains("letra-glosario")) {
        if (nodo.classList.contains("glosario-item") && !nodo.hidden) alguno = true;
        nodo = nodo.nextElementSibling;
      }
      h.hidden = !alguno;
    });
    var vacio = document.getElementById("glosario-vacio");
    if (vacio) vacio.hidden = visibles !== 0;
  }

  function onKeydown(e) {
    var chip = e.target.closest && e.target.closest("[data-verbo]");
    if (!chip) return;
    var mapa = { "1": "saber", "2": "cambiar", "3": "vacio", "0": "banco" };
    if (!mapa[e.key]) return;
    e.preventDefault();
    moverVerbo(chip.dataset.verbo, mapa[e.key]);
    var otra = document.querySelector('[data-verbo="' + chip.dataset.verbo + '"]');
    if (otra) otra.focus();
  }

  function onDragStart(e) {
    var chip = e.target.closest("[data-verbo]");
    if (!chip) return;
    e.dataTransfer.setData("text/plain", chip.dataset.verbo);
    e.dataTransfer.effectAllowed = "move";
    verboCogido = chip.dataset.verbo;
  }

  function onDragOver(e) {
    var zona = e.target.closest("[data-zona]");
    if (!zona) return;
    e.preventDefault();
    zona.classList.add("sobre");
  }

  function onDrop(e) {
    var zona = e.target.closest("[data-zona]");
    if (!zona) return;
    e.preventDefault();
    var id = e.dataTransfer.getData("text/plain");
    document.querySelectorAll(".sobre").forEach(function (n) { n.classList.remove("sobre"); });
    if (id) moverVerbo(id, zona.dataset.zona);
  }

  function reiniciar() {
    estado = { visited: {}, exercises: {}, checklist: {}, borradores: {} };
    try { localStorage.removeItem(CLAVE); } catch (err) { /* sigue */ }
    render();
    anunciar("Progreso borrado en este navegador.");
  }

  function arrancar() {
    if (!window.CONTENIDO) {
      document.getElementById("contenido").innerHTML = "<p>No se ha podido cargar el contenido del taller.</p>";
      return;
    }
    construirSubmenu();
    var main = document.getElementById("contenido");
    main.addEventListener("click", onClick);
    main.addEventListener("input", onInput);
    main.addEventListener("change", onChange);
    main.addEventListener("keydown", onKeydown);
    main.addEventListener("dragstart", onDragStart);
    main.addEventListener("dragover", onDragOver);
    main.addEventListener("drop", onDrop);
    main.addEventListener("dragend", function () {
      document.querySelectorAll(".sobre").forEach(function (n) { n.classList.remove("sobre"); });
    });
    document.getElementById("nav-toggle").addEventListener("click", function () {
      var abierto = document.getElementById("menu-principal").dataset.abierto === "true";
      abrirMenu(!abierto);
    });
    document.getElementById("submenu-toggle").addEventListener("click", function () {
      var item = document.querySelector(".menu-paradas");
      var abierto = item.classList.toggle("abierto");
      this.setAttribute("aria-expanded", String(abierto));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      abrirMenu(false);
      document.querySelector(".menu-paradas").classList.remove("abierto");
      document.getElementById("submenu-toggle").setAttribute("aria-expanded", "false");
    });
    document.addEventListener("click", function (e) {
      if (!document.querySelector(".cabecera").contains(e.target)) abrirMenu(false);
    });
    document.getElementById("btn-reiniciar").addEventListener("click", function () {
      var dialogo = document.getElementById("dialogo-reinicio");
      if (typeof dialogo.showModal === "function") dialogo.showModal();
      else if (window.confirm("Se borrará el progreso guardado en este navegador. ¿Seguro?")) reiniciar();
    });
    document.getElementById("reinicio-cancelar").addEventListener("click", function () {
      document.getElementById("dialogo-reinicio").close();
    });
    document.getElementById("reinicio-confirmar").addEventListener("click", function () {
      document.getElementById("dialogo-reinicio").close();
      reiniciar();
    });
    window.addEventListener("hashchange", render);
    if (!location.hash || location.hash === "#") location.replace("#/inicio");
    else render();
  }

  arrancar();
})();
