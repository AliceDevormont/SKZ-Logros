document.addEventListener('DOMContentLoaded', () => {
    
    const categoriasData = [
        {
            id: "cat-general", titulo: "🌟 General",
            logros: [
                { id: "gen-1", emoji: "🏁", titulo: "Un buen inicio", desc: "Tu primer logro solo por estar aqui ¿Que esperas? ¡Marcalo! ->" },
                { id: "gen-2", emoji: "📖", titulo: "Lector", desc: "Lee un libro de mas de 200 paginas" },
                { id: "gen-3", emoji: "🎲", titulo: "Suertudo", desc: "Gana una apuesta o juego de mesa" },
                { id: "gen-4", emoji: "🚪", titulo: "Knock Knock", desc: "Invita a un amigo a tu hogar" },
                { id: "gen-5", emoji: "🤡", titulo: "Payaso a medias", desc: "Cuenta un chiste... sin gracia" },
                { id: "gen-6", emoji: "🪞", titulo: "Belleza interior", desc: "Considerate lind@ y tomate una foto al espejo" },
                { id: "gen-7", emoji: "🗡️", titulo: "¡Traidor!", desc: "Traiciona a tu amigo en un juego" },
                { id: "gen-8", emoji: "🍔", titulo: "Cena traviesa", desc: "Cena algo no muy sano" },
                { id: "gen-9", emoji: "💤", titulo: "Bella durmiente", desc: "Duerme mas de 8 horas" },
                { id: "gen-10", emoji: "🐶", titulo: "Ternurita", desc: "Consigue una mascota" },
                { id: "gen-11", emoji: "🍿", titulo: "Cinefilo", desc: "Mira una pelicula mas de 5 veces" },
                { id: "gen-12", emoji: "🤫", titulo: "Calla porfavor", desc: "Visita una biblioteca" },
                { id: "gen-13", emoji: "🎨", titulo: "Artista", desc: "Haz un dibujo" },
                { id: "gen-14", emoji: "👕", titulo: "Selector sabio", desc: "Pruebate mas de 5 prendas o 5 pares de zapatos" },
                { id: "gen-15", emoji: "🧹", titulo: "Amor a dos manos", desc: "Ayuda a tus padres a limpiar el hogar" },
                { id: "gen-16", emoji: "🙅", titulo: "Me niego", desc: "Niegate a hacer algo... solo para hacerlo a los 5 segundos" },
                { id: "gen-17", emoji: "🎵", titulo: "Melodia plasmada", desc: "Escucha una cancion 5 veces seguidas" },
                { id: "gen-18", emoji: "🚶", titulo: "Caminata", desc: "Camina un minimo de 20 minutos" },
                { id: "gen-19", emoji: "📱", titulo: "Suficiente scroll", desc: "No veas videos cortos en un dia completo" },
                { id: "gen-20", emoji: "📚", titulo: "Estudio clave", desc: "Estudia, no seas flojo" }
            ]
        },
        {
            id: "cat-social", titulo: "🤝 Social",
            logros: [
                { id: "soc-1", emoji: "🍻", titulo: "La magia de la amistad", desc: "Reúnete con mas de 5 amigos" },
                { id: "soc-2", emoji: "☀️", titulo: "Recuerdo de verano", desc: "Sal a algun lugar con un amigo como minimo" },
                { id: "soc-3", emoji: "❤️", titulo: "Espacio para el amor", desc: "Ama a alguien, no importa si es o no correspondido" },
                { id: "soc-4", emoji: "🤝", titulo: "50/50", desc: "Llega a un acuerdo con alguien" },
                { id: "soc-5", emoji: "🍕", titulo: "Caparazon", desc: "Comparte pizza con 3 personas mas" },
                { id: "soc-6", emoji: "💍", titulo: "Acepto", desc: "Entra en una relacion amorosa" },
                { id: "soc-7", emoji: "🎮", titulo: "Dos es mejor que uno", desc: "Juega un videojuego en pantalla dividida" },
                { id: "soc-8", emoji: "😅", titulo: "Por hoy...", desc: "Dile que si a algo que no quieras hacer" },
                { id: "soc-9", emoji: "📈", titulo: "Mejora de habilidad", desc: "Entra en un club o academia" },
                { id: "soc-10", emoji: "🛝", titulo: "Solo solito", desc: "Columpiate solo... o con alguien que te caiga mal" },
                { id: "soc-11", emoji: "💬", titulo: "Apoyo incondicional", desc: "Sientete comod@ platicando con alguien" },
                { id: "soc-12", emoji: "🔄", titulo: "Here we go again", desc: "Habla con alguien a quien no le hablabas hace mucho" },
                { id: "soc-13", emoji: "🌹", titulo: "Mi buen amor", desc: "Sal a una cita" },
                { id: "soc-14", emoji: "🎤", titulo: "Viva la musica", desc: "Ve a un concierto" },
                { id: "soc-15", emoji: "👗", titulo: "Gran estilo", desc: "Acompaña a alguien a escoger ropa" }
            ]
        },
        {
            id: "cat-videojuegos", titulo: "🎮 Videojuegos",
            logros: [
                { id: "vid-1", emoji: "🕹️", titulo: "Gamer", desc: "Juega un videojuego por primera vez" },
                { id: "vid-2", emoji: "👾", titulo: "Old school", desc: "Juega un videojuego viejo" },
                { id: "vid-3", emoji: "🧱", titulo: "Sin limites", desc: "Deja volar tu imaginacion en un juego sandbox" },
                { id: "vid-4", emoji: "🦆", titulo: "Cuack", desc: "Encuentra un pato en cualquier videojuego" },
                { id: "vid-5", emoji: "👶", titulo: "Nueva generacion", desc: "Enseña a alguien a jugar un videojuego" },
                { id: "vid-6", emoji: "💥", titulo: "¡BOOM!", desc: "Causa una explosion DENTRO DE UN VIDEOJUEGO" },
                { id: "vid-7", emoji: "❤️‍🩹", titulo: "Al borde", desc: "Queda a menos de 5% de vida en un videojuego" },
                { id: "vid-8", emoji: "🥺", titulo: "Soñar alto", desc: "Mira un trailer de un videojuego que no puedes conseguir aun" },
                { id: "vid-9", emoji: "🧅", titulo: "La cebolla Rich", desc: "Juega Overcooked y disfruta de un tiempo en familia" },
                { id: "vid-10", emoji: "🎰", titulo: "Todo en uno", desc: "Juega 5 juegos de 5 categorias diferentes" }
            ]
        },
        {
            id: "cat-peliculas", titulo: "🍿 Peliculas y Series",
            logros: [
                { id: "pel-1", emoji: "🎬", titulo: "Artista Visual", desc: "Crea tu propio cortometraje" },
                { id: "pel-2", emoji: "👉", titulo: "Entendi la referencia", desc: "Entiende la referencia de alguno de los logros" },
                { id: "pel-3", emoji: "🦉", titulo: "Maraton nocturno", desc: "Maratonea una serie desde las 9 PM" },
                { id: "pel-4", emoji: "🧪", titulo: "Say my name", desc: "Mira una serie de 5 temporadas" },
                { id: "pel-5", emoji: "🥗", titulo: "Complemento de provecho", desc: "Ve una serie o pelicula con comida saludable" },
                { id: "pel-6", emoji: "🎟️", titulo: "A tiempo exacto", desc: "Mira una pelicula el dia de estreno" },
                { id: "pel-7", emoji: "⏳", titulo: "Sin tiempo", desc: "Mira mas de 100 capitulos de una serie" },
                { id: "pel-8", emoji: "💏", titulo: "Tortolitos", desc: "Dale un beso a tu pareja durante una pelicula" },
                { id: "pel-9", emoji: "🤨", titulo: "¿Me gusto?", desc: "Mira 2 peliculas que nunca creiste ver" },
                { id: "pel-10", emoji: "🐕", titulo: "Collie", desc: "Llora/ten lastima por un animal en alguna escena triste" }
            ]
        },
        {
            id: "cat-progreso", titulo: "📈 Progreso",
            logros: [
                { id: "prog-1", emoji: "📚", titulo: "Lector comprometido", desc: "Lee mas de 1000 paginas entre varios libros", requiere: "gen-2", reqName: "Lector" },
                { id: "prog-2", emoji: "🎞️", titulo: "Conocedor de cine", desc: "Mira una saga de peliculas completa", requiere: "gen-11", reqName: "Cinefilo" },
                { id: "prog-3", emoji: "🏃", titulo: "Caminador experto", desc: "Camina mas de 40 minutos", requiere: "gen-18", reqName: "Caminata" },
                { id: "prog-4", emoji: "🧘", titulo: "Desintoxicado", desc: "No veas videos cortos durante una semana completa", requiere: "gen-19", reqName: "Suficiente scroll" },
                { id: "prog-5", emoji: "🥳", titulo: "Gran compañia", desc: "Sal con 10 amigos minimo", requiere: "soc-2", reqName: "Recuerdo de verano" },
                { id: "prog-6", emoji: "🥋", titulo: "Tortugas", desc: "Entrena un arte marcial por un dia al menos", requiere: "soc-5", reqName: "Caparazon" },
                { id: "prog-7", emoji: "💒", titulo: "¡Que vivan los novios!", desc: "Ten una relacion de 1 año", requiere: "soc-6", reqName: "Acepto" },
                { id: "prog-8", emoji: "🏆", titulo: "Platinar el platino", desc: "Completa todos los logros de un videojuego", requiere: "vid-1", reqName: "Gamer" },
                { id: "prog-9", emoji: "🧟", titulo: "Sin vida", desc: "Mira mas de 500 capitulos en total", requiere: "pel-7", reqName: "Sin tiempo" },
                { id: "prog-10", emoji: "👑", titulo: "All in one", desc: "Completa todos los logros... hasta el momento", requiere: "all", reqName: "Todos los logros" }
            ]
        },
        {
            id: "cat-secreto", titulo: "🕵️ Secreto",
            logros: [
                { id: "sec-1", emoji: "🔒", titulo: "???", desc: "La descripción aparecerá al completar un objetivo secreto en la página.", secreto: true }
            ]
        }
    ];

    const container = document.getElementById('achievements-container');
    const menuList = document.getElementById('categories-list');

    // Generar Secciones de Logros
    categoriasData.forEach(cat => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="#${cat.id}">${cat.titulo}</a>`;
        menuList.appendChild(li);

        let htmlSection = `<section id="${cat.id}" class="categoria" data-name="${cat.titulo.replace(/[^\w\s]/gi, '').trim()}">
            <div class="categoria-header"><h2>${cat.titulo}</h2><button class="anchor-btn" data-category="${cat.id}">📌</button></div>`;

        cat.logros.forEach(l => {
            const reqAttr = l.requiere ? `data-require="${l.requiere}"` : "";
            const secretClass = l.secreto ? "secreto" : "";
            htmlSection += `
            <div class="logro" id="box-${l.id}">
                <div class="logro-info">
                    <label class="pixel-text-sm" id="title-${l.id}"><span class="emoji-logro">${l.emoji}</span> ${l.titulo}</label>
                    <p class="subtitulo" id="desc-${l.id}">${l.desc}</p>
                    ${l.requiere ? `<span class="req-alert">🔒 Requiere: ${l.reqName}</span>` : ""}
                </div>
                <div class="logro-action"><input type="checkbox" id="${l.id}" class="check-logro ${secretClass}" ${reqAttr}></div>
            </div>`;
        });
        container.innerHTML += htmlSection + `</section>`;
    });

    // Lógica de Bloqueos y Tortuga Secreta
    function checkLocks() {
        const allMain = Array.from(document.querySelectorAll('.check-logro:not([data-require="all"])'));
        document.querySelectorAll('.check-logro[data-require]').forEach(cb => {
            const reqId = cb.dataset.require;
            let unlocked = (reqId === "all") ? allMain.every(c => c.checked) : document.getElementById(reqId).checked;
            cb.disabled = !unlocked;
            document.getElementById(`box-${cb.id}`).classList.toggle('locked', !unlocked);
        });
    }

    const turtle = document.getElementById('secret-turtle');
    function updateSecretUI() {
        const found = localStorage.getItem('sec-1') === 'true';
        const cb = document.getElementById('sec-1');
        cb.checked = found;
        document.getElementById('box-sec-1').classList.toggle('completado', found);
        document.getElementById('title-sec-1').innerHTML = found ? `<span class="emoji-logro">🐢</span> ¿Esa es una tortuga?` : `<span class="emoji-logro">🔒</span> ???`;
        document.getElementById('desc-sec-1').textContent = found ? "Encuentra la tortuga en la parte inferior del menu de opciones." : "La descripción aparecerá al completar un objetivo secreto.";
    }

    turtle.addEventListener('click', () => {
        const newState = !(localStorage.getItem('sec-1') === 'true');
        localStorage.setItem('sec-1', newState);
        updateSecretUI();
        checkLocks();
    });

    // Cargar Progreso y Eventos
    document.querySelectorAll('.check-logro').forEach(cb => {
        if (localStorage.getItem(cb.id) === 'true') {
            cb.checked = true;
            document.getElementById(`box-${cb.id}`).classList.add('completado');
        }
        cb.addEventListener('change', () => {
            if (cb.classList.contains('secreto')) return;
            localStorage.setItem(cb.id, cb.checked);
            document.getElementById(`box-${cb.id}`).classList.toggle('completado', cb.checked);
            checkLocks();
        });
    });

    // UI Sidebar y Botones
    document.getElementById('open-menu').onclick = () => sidebar.classList.add('active');
    document.getElementById('close-menu').onclick = () => sidebar.classList.remove('active');
    document.getElementById('reset-progress').onclick = () => { if(confirm("¿Borrar todo?")) { localStorage.clear(); location.reload(); }};
    
    checkLocks();
    updateSecretUI();
});