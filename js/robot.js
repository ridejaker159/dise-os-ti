/* ============================================
   ROBOT MASCOTA — VUELA, TRAVESURAS, INTERACTÚA
   Un robot autónomo que vuela por la página,
   hace piruetas, molesta cards, y piensa en voz alta.
   ============================================ */

(function () {
    'use strict';

    // ========== DETECCIÓN MOBILE ==========
    const isMobile = /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
        || (window.innerWidth <= 768);
    const isSmallMobile = window.innerWidth <= 480;

    // ========== CONFIGURACIÓN (adaptada a dispositivo) ==========
    const C = {
        flySpeed:       isMobile ? 2.0 : 2.8,
        flySpeedFast:   isMobile ? 3.5 : 5.5,
        hoverBob:       true,
        trailEnabled:   !isSmallMobile,          // sin estela en móviles pequeños (rendimiento)
        trailInterval:  isMobile ? 100 : 60,
        bubbleInterval: isMobile ? [10000, 20000] : [7000, 16000],
        bubbleDuration: isMobile ? 3500 : 4200,
        actionInterval: isMobile ? [5000, 12000] : [3000, 8000],  // más calma en mobile
        sleepAfter:     isMobile ? 35000 : 50000,
        edgeMargin:     isMobile ? 10 : 20,
        mischiefChance: isMobile ? 0.18 : 0.25,
        robotSize:      isSmallMobile ? 42 : (isMobile ? 52 : 72),  // tamaño actual del robot
        particleCount:  isSmallMobile ? 5 : (isMobile ? 7 : 10),
        starCount:      isSmallMobile ? 2 : (isMobile ? 3 : 4),
    };

    // ========== PENSAMIENTOS ==========
    const THOUGHTS = {
        flying: [
            { t: '¡Wiii! ¡Estoy volando!', e: '🚀' },
            { t: '¡Soy libre como un pájaro!', e: '🐦' },
            { t: 'Brrrr... motor a toda potencia', e: '⚡' },
            { t: 'Vista aérea: increíble', e: '🌍' },
            { t: '¡Catch me if you can!', e: '💨' },
            { t: '¡Turbo activado!', e: '🏎️' },
        ],
        tricks: [
            { t: '¡Mira lo que puedo hacer!', e: '🤸' },
            { t: '¡Pirueta triple!', e: '🌀' },
            { t: '¡Ta-daaaa!', e: '✨' },
            { t: '¿Viste eso? ¡Soy genial!', e: '😎' },
            { t: '¡Vuelta y vuelta!', e: '🎡' },
            { t: '10/10 de los jueces', e: '🏅' },
        ],
        mischief: [
            { t: 'Jejeje... ¿qué toco aquí?', e: '😈' },
            { t: '¡Ups! Fue sin querer... o no', e: '🙊' },
            { t: '¿Y si muevo esto?', e: '👀' },
            { t: '¡Travesura realizada!', e: '😏' },
            { t: 'Soy un robot travieso, ¿y qué?', e: '😜' },
            { t: '¡Esto es divertido!', e: '🤭' },
            { t: 'Nadie me vio... ¿o sí?', e: '🫣' },
        ],
        bored: [
            { t: 'Hmm... qué hago ahora...', e: '🤔' },
            { t: '¿Alguien quiere jugar?', e: '🎮' },
            { t: 'Necesito una misión', e: '🕵️' },
            { t: '*mira alrededor*', e: '👁️' },
            { t: 'Esta página es mi patio de juegos', e: '🎪' },
        ],
        pages: {
            'index': [
                { t: '¡Bienvenido a Technological Imperius!', e: '🏠' },
                { t: '¡Soy TI Bot, tu guía digital!', e: '🤖' },
                { t: '¡Explora nuestros servicios!', e: '🚀' },
                { t: 'Aquí empieza todo... ¡elige un servicio!', e: '👆' },
                { t: '¡Esta intro está épica!', e: '🎬' },
                { t: 'Diseño + Sistemas = Nosotros', e: '💡' },
            ],
            'marketing': [
                { t: '¡Marketing power! Tu negocio lo merece', e: '📈' },
                { t: '¡El Pack Emprendedor es un golazo!', e: '⚽' },
                { t: 'Con Branding tu marca brilla', e: '✨' },
                { t: '¡Página Web GRATIS! ¿Ya la pediste?', e: '🎁' },
                { t: 'Facebook + Instagram + TikTok = 🔥', e: '🔥' },
                { t: '¡Posiciona tu negocio en internet!', e: '🎯' },
                { t: 'Tu competencia ya tiene presencia online', e: '👀' },
                { t: 'Estos packs se venden solos', e: '💰' },
            ],
            'invitaciones': [
                { t: '¡Las invitaciones! Mi parte favorita', e: '💌' },
                { t: '¡La Premium viene con TODO!', e: '👑' },
                { t: '50% de descuento... ¡Es ahora o nunca!', e: '⏰' },
                { t: 'Quiero tocar esas tarjetas...', e: '🃏' },
                { t: '¡Mira los demos en vivo! Son hermosos', e: '😍' },
                { t: 'Desde S/25... ¡una locura de precio!', e: '🤯' },
                { t: '¡El Video con personaje animado es WOW!', e: '🎬' },
                { t: 'Matrimonios, bautizos, cumpleaños... ¡hay de todo!', e: '🎂' },
            ],
            'sistemas': [
                { t: 'Sistemas inteligentes, como yo 🧠', e: '🧠' },
                { t: '¡8 sistemas para todo tipo de negocio!', e: '⚙️' },
                { t: 'La Carta Virtual es GRATIS... ¡pídela!', e: '🆓' },
                { t: '¡Tu restaurante necesita el de Pedidos!', e: '🍽️' },
                { t: 'Inventario, Ventas, Reservas... hay de todo', e: '📦' },
                { t: '¡Tecnología que hace crecer tu negocio!', e: '📊' },
                { t: '¿Tienda? Catálogo digital con QR', e: '📱' },
                { t: '¿Necesitas algo personalizado? ¡Se hace!', e: '🔧' },
            ],
            'promos': [
                { t: '¡DESCUENTOS! ¡Me emociono!', e: '🤑' },
                { t: '¡Aprovechen las promos de lanzamiento!', e: '🏷️' },
                { t: 'Página Web GRATIS + Carta Virtual GRATIS', e: '🎉' },
                { t: '50% en invitaciones... ¡yo quiero!', e: '💸' },
                { t: '¡Estas ofertas son por tiempo limitado!', e: '⏳' },
                { t: '¡Mira las imágenes de las promos!', e: '🖼️' },
                { t: 'El mejor momento para invertir es HOY', e: '📅' },
            ],
            'contacto': [
                { t: '¡Dale click al botón verde de WhatsApp! Es lo más rápido', e: '💬' },
                { t: 'Escribe: "Hola, quiero info de sus servicios" ¡Así de fácil!', e: '✍️' },
                { t: '¿Tienes negocio? Diles qué vendes y te arman un plan', e: '🏪' },
                { t: 'También puedes escribir por Facebook Messenger ↓', e: '💙' },
                { t: '¿Prefieres Instagram? ¡Manda un DM! Te responden rápido', e: '📸' },
                { t: 'Pregunta por precios, paquetes o combos... ¡sin compromiso!', e: '💰' },
                { t: 'Di: "Quiero una página web" o "Necesito un sistema"', e: '💻' },
                { t: 'Manda: "Vi las promos" y te dan precio especial 😉', e: '🏷️' },
                { t: '¡Responden en minutos! Están online 24/7', e: '⚡' },
                { t: 'Cuéntales tu idea y ellos te asesoran GRATIS', e: '🤝' },
            ],
        },
        onClick: [
            { t: '¡Eso me hace cosquillas!', e: '😆' },
            { t: '¡Oye! ¡Cuidado!', e: '😤' },
            { t: '¡Bip bip! ¿Me tocaste?', e: '😳' },
            { t: '¡Jajaja! ¡Otra vez!', e: '🤣' },
            { t: '¡Wiii! ¡Más fuerte!', e: '🥳' },
            { t: '¡Ouch!... es broma', e: '🤖' },
        ],
        sleeping: [
            { t: 'zzZzz...', e: '😴' },
            { t: '...soñando con código...', e: '💤' },
            { t: '...robots eléctricos...zzz', e: '🐑' },
        ],
        wakeUp: [
            { t: '¡¿Qué?! ¡Estoy despierto!', e: '😲' },
            { t: '¿Me quedé dormido? ¡A volar!', e: '🥱' },
            { t: '¡Recargado al 100%!', e: '🔋' },
        ],
        exploring: [
            { t: '¿Qué hay por aquí arriba?', e: '🔍' },
            { t: 'Explorando territorio...', e: '🗺️' },
            { t: 'A ver esa esquina...', e: '🧐' },
            { t: '¡Misión de reconocimiento!', e: '🛸' },
        ],
    };

    // ========== ESTADO ==========
    const S = {
        x: 80,
        y: window.innerHeight - 100,
        targetX: 0,
        targetY: 0,
        direction: 1,
        state: 'hovering',    // hovering, flying, sleeping, trick, mischief
        lastInteraction: Date.now(),
        isSleeping: false,
        isVisible: true,
        clickCount: 0,
        currentSection: null,
        trailTimer: null,
        actionTimer: null,
        bubbleTimer: null,
        flyAnim: null,
        busy: false,          // bloqueado durante una acción
    };

    let el, imgEl, bubbleEl, bubbleTextEl, zzzEl, toggleBtn;

    // ========== DETECCIÓN DE PÁGINA ==========
    const currentPage = (function() {
        const path = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
        return path;
    })();

    function getPageThoughts() {
        return THOUGHTS.pages[currentPage] || THOUGHTS.pages['index'];
    }

    const PAGE_WELCOME = {
        'index':        { t: '¡Hola! Soy TI Bot 🤖 ¡Bienvenido!', e: '👋' },
        'marketing':    { t: '¡BUUU! Jaja ¿te asusté? 😄 ¡Bienvenido a Marketing!', e: '👻' },
        'invitaciones': { t: '¡Entrega especial! 📦 ¡Tus invitaciones te esperan!', e: '💌' },
        'sistemas':     { t: '¡Sistemas activados! Zona de alta tecnología 🔥', e: '⚙️' },
        'promos':       { t: '¡OFERTAS OFERTAS OFERTAS! ¡Mi sección favorita! 🤑', e: '🏷️' },
        'contacto':     { t: '¡Aquí puedes escribirnos! WhatsApp, Facebook o Instagram... ¡tú eliges!', e: '📱' },
    };

    // ========== SUGERENCIAS CROSS-PAGE ==========
    const PAGE_SUGGESTIONS = {
        'index': [
            { t: '¿Ya viste nuestras Promos? ¡Hay descuentos locos!', e: '🏷️' },
            { t: '¡Pasa por Marketing! Tu negocio lo necesita', e: '📈' },
            { t: 'Las Invitaciones están preciosas... ¡échalas un vistazo!', e: '💌' },
            { t: '¿Tienes negocio? ¡Revisa nuestros Sistemas!', e: '⚙️' },
            { t: '¿Dudas? ¡Ve a Contacto y escríbenos!', e: '📱' },
        ],
        'marketing': [
            { t: '¡También tenemos Sistemas para tu negocio!', e: '⚙️' },
            { t: '¿Necesitas Invitaciones? ¡Están a mitad de precio!', e: '💌' },
            { t: '¡Mira las Promos! Hay combos con descuento', e: '🏷️' },
            { t: '¿Listo para empezar? ¡Contáctanos!', e: '📱' },
            { t: '¡Vuelve al Inicio para ver todo lo que ofrecemos!', e: '🏠' },
        ],
        'invitaciones': [
            { t: '¿También necesitas Marketing? ¡Tenemos packs!', e: '📈' },
            { t: '¡Ve las Promos! Invitaciones con 50% OFF', e: '🏷️' },
            { t: '¿Quieres un Sistema de Reservas? ¡Perfecto para eventos!', e: '⚙️' },
            { t: '¡Escríbenos en Contacto para tu pedido!', e: '📱' },
            { t: '¡Vuelve al Inicio y descubre más servicios!', e: '🏠' },
        ],
        'sistemas': [
            { t: '¿También necesitas presencia online? ¡Ve a Marketing!', e: '📈' },
            { t: '¡Las Promos tienen descuentos en Sistemas!', e: '🏷️' },
            { t: '¿Evento próximo? ¡Mira las Invitaciones!', e: '💌' },
            { t: '¡Contáctanos y activamos tu Sistema hoy!', e: '📱' },
            { t: '¡Vuelve al Inicio para el tour completo!', e: '🏠' },
        ],
        'promos': [
            { t: '¡En Marketing hay más detalles de los packs!', e: '📈' },
            { t: '¿Invitaciones al 50%? ¡Mira la sección completa!', e: '💌' },
            { t: '¡Los Sistemas son increíbles! Conócelos todos', e: '⚙️' },
            { t: '¡Listo para comprar? ¡Contáctanos ya!', e: '📱' },
            { t: '¡El Inicio tiene el resumen de todo!', e: '🏠' },
        ],
        'contacto': [
            { t: '¿Aún no viste Marketing? ¡Hay packs geniales!', e: '📈' },
            { t: '¡Invitaciones desde S/25! Mira la sección', e: '💌' },
            { t: '¡Sistemas para todo negocio! Échalos un ojo', e: '⚙️' },
            { t: '¡Las Promos se acaban pronto! Corre a verlas', e: '🏷️' },
            { t: '¡El Inicio te muestra todo de un vistazo!', e: '🏠' },
        ],
    };

    // ========== ENTRADAS ÚNICAS POR PÁGINA ==========

    // INDEX: Se asoma tímidamente desde la esquina inferior izquierda, saluda y se presenta
    function entryIndex() {
        const cornerX = isMobile ? -30 : -40;
        const cornerY = window.innerHeight - C.robotSize + 10;
        S.x = cornerX;
        S.y = cornerY;
        applyPosition();
        el.style.opacity = '0';
        setState('peek-corner');
        S.direction = 1;
        updateDirection();

        // Paso 1: Asomarse tímidamente
        setTimeout(() => {
            el.style.transition = 'left 1.5s ease-out, top 1s ease-out, opacity 0.5s';
            el.style.opacity = '1';
            S.x = C.edgeMargin + 5;
            S.y = cornerY - 30;
            applyPosition();
            showBubble({ t: '🫣 Psst... ¿hola?', e: '🤫' });
        }, 400);

        // Paso 2: Mira alrededor curioso
        setTimeout(() => {
            showBubble({ t: '¡Oh! ¡Hay alguien! Hola...', e: '😊' });
            setState('lookAround');
        }, 2500);

        // Paso 3: Sale completamente, se emociona y se presenta
        setTimeout(() => {
            el.style.transition = '';
            setState('excited');
            spawnParticles();
            showBubble({ t: '¡¡Soy TI Bot!! 🤖✨', e: '🎉' });

            const centerX = isMobile
                ? rand(window.innerWidth * 0.2, window.innerWidth * 0.5)
                : rand(window.innerWidth * 0.3, window.innerWidth * 0.5);
            const centerY = isMobile
                ? rand(window.innerHeight * 0.4, window.innerHeight * 0.55)
                : rand(window.innerHeight * 0.35, window.innerHeight * 0.5);

            flyTo(centerX, centerY, C.flySpeed, () => {
                doTrick('spinning', 600, () => {
                    setState('waving');
                    showBubble(PAGE_WELCOME['index']);
                    setTimeout(() => { setState('hovering'); startBrain(); }, 1800);
                });
            });
        }, 4200);
    }

    // MARKETING: Espía desde el borde derecho, se asoma, te asusta y saluda
    function entryMarketing() {
        // Empieza escondido fuera del borde derecho, a media altura
        const peekY = isMobile
            ? rand(window.innerHeight * 0.3, window.innerHeight * 0.5)
            : rand(window.innerHeight * 0.25, window.innerHeight * 0.45);
        S.x = window.innerWidth + 10;
        S.y = peekY;
        applyPosition();
        el.style.opacity = '0';
        setState('peek-corner');

        // Paso 1: Asomarse lentamente desde el costado derecho
        setTimeout(() => {
            el.style.transition = 'left 1.2s ease-out, opacity 0.4s';
            el.style.opacity = '1';
            S.x = window.innerWidth - C.robotSize - 5;
            applyPosition();
            S.direction = -1;
            updateDirection();
            showBubble({ t: '👀 *espiando*...', e: '🫣' });
        }, 300);

        // Paso 2: Mirar alrededor espiando
        setTimeout(() => {
            showBubble({ t: '¿Hay alguien ahí?...', e: '👁️' });
            setState('lookAround');
        }, 2000);

        // Paso 3: ¡SALTA Y ASUSTA!
        setTimeout(() => {
            el.style.transition = '';
            setState('excited');
            showBubble({ t: '¡¡¡BUUUU!!! 👻', e: '😱' });
            spawnParticles();

            // Vuela rápido hacia el centro
            const centerX = isMobile
                ? rand(window.innerWidth * 0.2, window.innerWidth * 0.5)
                : rand(window.innerWidth * 0.25, window.innerWidth * 0.5);
            flyTo(centerX, peekY - rand(30, 60), C.flySpeedFast, () => {
                doTrick('spinning', 600, () => {
                    setState('waving');
                    showBubble(PAGE_WELCOME['marketing']);
                    setTimeout(() => { setState('hovering'); startBrain(); }, 2000);
                });
            });
        }, 3500);
    }

    // INVITACIONES: Cae desde arriba girando como entrega de paquete
    function entryInvitaciones() {
        const centerX = isMobile
            ? rand(window.innerWidth * 0.2, window.innerWidth * 0.6)
            : rand(window.innerWidth * 0.3, window.innerWidth * 0.5);
        S.x = centerX;
        S.y = -80;
        applyPosition();
        setState('spinning');
        showBubble({ t: '¡Entrega especiaaaal! 📦', e: '🪂' });

        // Cae girando
        flyTo(centerX, window.innerHeight * 0.45, 1.8, () => {
            // Rebote al llegar
            setState('excited');
            spawnParticles();
            showBubble({ t: '¡¿Alguien pidió invitaciones?!', e: '📬' });

            setTimeout(() => {
                doTrick('backflip', 700, () => {
                    setState('waving');
                    showBubble(PAGE_WELCOME['invitaciones']);
                    setTimeout(() => { setState('hovering'); startBrain(); }, 1800);
                });
            }, 1200);
        });
    }

    // SISTEMAS: Lanzamiento tipo cohete desde abajo-izquierda
    function entrySistemas() {
        S.x = isMobile ? -20 : -40;
        S.y = window.innerHeight + 50;
        applyPosition();
        setState('rocket');
        showBubble({ t: '¡DESPEGUE! 3... 2... 1...', e: '🚀' });

        // Fase 1: Sube en diagonal tipo cohete
        const midX = window.innerWidth * 0.5;
        const midY = window.innerHeight * 0.15;
        flyTo(midX, midY, C.flySpeedFast, () => {
            // Fase 2: Frenada brusca arriba
            spawnParticles();
            showBubble({ t: '¡SISTEMAS ONLINE! ⚡', e: '💥' });
            setState('excited');

            setTimeout(() => {
                // Fase 3: Baja suavemente al centro
                const finalY = isMobile
                    ? rand(window.innerHeight * 0.35, window.innerHeight * 0.5)
                    : rand(window.innerHeight * 0.3, window.innerHeight * 0.45);
                flyTo(
                    rand(window.innerWidth * 0.3, window.innerWidth * 0.6),
                    finalY,
                    C.flySpeed,
                    () => {
                        doTrick('spinning', 600, () => {
                            setState('waving');
                            showBubble(PAGE_WELCOME['sistemas']);
                            setTimeout(() => { setState('hovering'); startBrain(); }, 1800);
                        });
                    }
                );
            }, 1000);
        });
    }

    // PROMOS: Entra haciendo zigzag emocionado desde la izquierda
    function entryPromos() {
        S.x = -60;
        S.y = window.innerHeight * 0.5;
        applyPosition();
        setState('dancing');
        showBubble({ t: '¡¡OFERTAAAS!! ¡¡LLEGUÉ!!', e: '🤑' });

        // Zigzag points
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const points = [
            { x: vw * 0.2, y: vh * 0.3 },
            { x: vw * 0.5, y: vh * 0.6 },
            { x: vw * 0.35, y: vh * 0.25 },
            { x: vw * 0.45, y: vh * 0.4 },
        ];

        let i = 0;
        function nextZig() {
            if (i >= points.length) {
                spawnParticles();
                doTrick('backflip', 700, () => {
                    setState('waving');
                    showBubble(PAGE_WELCOME['promos']);
                    setTimeout(() => { setState('hovering'); startBrain(); }, 1800);
                });
                return;
            }
            const p = points[i];
            i++;
            setState(i % 2 === 0 ? 'dancing' : 'flying');
            if (i === 2) showBubble({ t: '¡No puedo contenerme! 🔥', e: '😆' });
            if (i === 3) showBubble({ t: '¡Mira estos PRECIOS!', e: '💸' });
            flyTo(clampX(p.x), clamp(p.y, 40, vh - 100), C.flySpeedFast, nextZig);
        }
        nextZig();
    }

    // CONTACTO: Se asoma tímidamente desde la esquina inferior izquierda
    function entryContacto() {
        const cornerX = isMobile ? -30 : -40;
        const cornerY = window.innerHeight - C.robotSize + 10;
        S.x = cornerX;
        S.y = cornerY;
        applyPosition();
        el.style.opacity = '0';
        setState('peek-corner');
        S.direction = 1;
        updateDirection();

        // Paso 1: Asomarse tímidamente
        setTimeout(() => {
            el.style.transition = 'left 1.5s ease-out, top 1s ease-out, opacity 0.5s';
            el.style.opacity = '1';
            S.x = C.edgeMargin + 5;
            S.y = cornerY - 30;
            applyPosition();
            showBubble({ t: '🫣 Psst... ¿quieres contactarnos?', e: '🤫' });
        }, 400);

        // Paso 2: Se anima y guía
        setTimeout(() => {
            showBubble({ t: '¡Mira! Ahí abajo están los botones para escribirnos ↓', e: '👇' });
            setState('lookAround');
        }, 2500);

        // Paso 3: Sale completamente, indica qué hacer
        setTimeout(() => {
            el.style.transition = '';
            setState('waving');
            showBubble(PAGE_WELCOME['contacto']);

            const centerX = isMobile
                ? rand(window.innerWidth * 0.2, window.innerWidth * 0.5)
                : rand(window.innerWidth * 0.3, window.innerWidth * 0.5);
            const centerY = isMobile
                ? rand(window.innerHeight * 0.4, window.innerHeight * 0.55)
                : rand(window.innerHeight * 0.35, window.innerHeight * 0.5);

            flyTo(centerX, centerY, C.flySpeed, () => {
                spawnParticles();
                setState('hovering');
                startBrain();
            });
        }, 4200);
    }

    // Mapa de entradas por página
    const PAGE_ENTRIES = {
        'index':        entryIndex,
        'marketing':    entryMarketing,
        'invitaciones': entryInvitaciones,
        'sistemas':     entrySistemas,
        'promos':       entryPromos,
        'contacto':     entryContacto,
    };

    // ========== INIT ==========
    function init() {
        createDOM();
        bindEvents();

        // Ejecutar la entrada específica de esta página
        const entryFn = PAGE_ENTRIES[currentPage] || PAGE_ENTRIES['index'];
        entryFn();
    }

    function createDOM() {
        el = document.createElement('div');
        el.className = 'robot-mascot hovering';
        el.innerHTML = `
            <div class="robot-mascot-inner">
                <div class="robot-bubble"><span class="robot-bubble-text"></span></div>
                <span class="robot-zzz">Z</span>
                <img class="robot-mascot-img" src="img/modelado 3D TI.png" alt="Robot mascota" draggable="false" />
                <div class="robot-thruster"></div>
            </div>
        `;
        document.body.appendChild(el);

        imgEl = el.querySelector('.robot-mascot-img');
        bubbleEl = el.querySelector('.robot-bubble');
        bubbleTextEl = el.querySelector('.robot-bubble-text');
        zzzEl = el.querySelector('.robot-zzz');

        toggleBtn = document.createElement('button');
        toggleBtn.className = 'robot-toggle';
        toggleBtn.innerHTML = '🤖';
        toggleBtn.title = 'Mostrar/Ocultar robot';
        toggleBtn.setAttribute('aria-label', 'Mostrar u ocultar robot mascota');
        document.body.appendChild(toggleBtn);
    }

    function bindEvents() {
        // Click / Tap en el robot
        el.addEventListener('click', onRobotClick);

        // Prevenir zoom por doble tap en el robot (mobile)
        el.addEventListener('touchstart', function(e) {
            e.preventDefault();
        }, { passive: false });
        el.addEventListener('touchend', function(e) {
            e.preventDefault();
            onRobotClick(e);
        }, { passive: false });

        toggleBtn.addEventListener('click', () => {
            S.isVisible = !S.isVisible;
            el.classList.toggle('hidden', !S.isVisible);
            toggleBtn.innerHTML = S.isVisible ? '🤖' : '👁️';
        });

        let scrollTimer;
        window.addEventListener('scroll', () => {
            if (!S.isVisible) return;
            registerInteraction();
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(detectSection, 300);
        }, { passive: true });

        // Mouse tracking (solo desktop)
        if (!isMobile) {
            document.addEventListener('mousemove', (e) => {
                if (!S.isVisible || S.isSleeping || S.busy) return;
                const rect = el.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
                if (dist < 100) {
                    S.direction = e.clientX > cx ? 1 : -1;
                    updateDirection();
                }
            }, { passive: true });
        }

        // Touch move: registrar interacción al tocar pantalla
        if (isMobile) {
            document.addEventListener('touchstart', () => {
                registerInteraction();
            }, { passive: true });
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) { fallAsleep(); }
            else { wakeUp(); }
        });

        // Resize → recalcular posición y tamaños
        window.addEventListener('resize', () => {
            clampPosition();
            adjustBubblePosition();
        });

        // Orientación cambia (mobile)
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                clampPosition();
            }, 300);
        });
    }


    // ========== CEREBRO (ACCIONES AUTÓNOMAS) ==========
    function startBrain() {
        scheduleBubble();
        scheduleAction();
    }

    function scheduleAction() {
        const wait = rand(C.actionInterval[0], C.actionInterval[1]);
        S.actionTimer = setTimeout(doNextAction, wait);
    }

    function doNextAction() {
        if (!S.isVisible || S.busy) { scheduleAction(); return; }

        // Dormir si no hay interacción
        if (Date.now() - S.lastInteraction > C.sleepAfter && !S.isSleeping) {
            fallAsleep();
            return;
        }
        if (S.isSleeping) { scheduleAction(); return; }

        // Elegir acción
        const roll = Math.random();
        if (roll < 0.30) {
            // Volar a un punto aleatorio
            actionFlyRandom();
        } else if (roll < 0.48) {
            // Hacer una pirueta
            actionTrick();
        } else if (roll < 0.68) {
            // Travesura con un elemento de la página
            actionMischief();
        } else if (roll < 0.78) {
            // Explorar: volar a una sección específica
            actionExploreSection();
        } else if (roll < 0.88) {
            // Bailar
            actionDance();
        } else {
            // Mirar alrededor / aburrirse
            actionBored();
        }
    }

    // --- Acción: Volar a punto aleatorio ---
    function actionFlyRandom() {
        S.busy = true;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const size = C.robotSize;
        const tx = rand(C.edgeMargin, vw - C.edgeMargin - size);
        // En mobile mantener más en mitad inferior para no tapar contenido
        const minY = isMobile ? vh * 0.25 : 60;
        const maxY = vh - size - 40;
        const ty = rand(minY, maxY);
        showBubble(pick(THOUGHTS.flying));
        setState('flying');

        flyTo(tx, ty, C.flySpeed, () => {
            setState('hovering');
            S.busy = false;
            scheduleAction();
        });
    }

    // --- Acción: Pirueta ---
    function actionTrick() {
        S.busy = true;
        const tricks = ['spinning', 'backflip', 'looping', 'rocket'];
        const trick = pick(tricks);
        const durations = { spinning: 600, backflip: 700, looping: 950, rocket: 1500 };

        showBubble(pick(THOUGHTS.tricks));
        doTrick(trick, durations[trick], () => {
            setState('hovering');
            S.busy = false;
            scheduleAction();
        });
    }

    // --- Acción: Travesura ---
    function actionMischief() {
        const targets = getVisibleInteractiveElements();
        if (targets.length === 0) { actionFlyRandom(); return; }

        S.busy = true;
        const target = pick(targets);
        const rect = target.getBoundingClientRect();
        const halfSize = C.robotSize / 2;
        const tx = rect.left + rect.width / 2 - halfSize;
        const tFixed = rect.top - halfSize - 20;

        showBubble(pick(THOUGHTS.mischief));
        setState('flying');

        flyTo(clampX(tx), clamp(tFixed, 40, window.innerHeight - 100), C.flySpeed, () => {
            setState('mischief');

            // Efecto en el elemento
            const effect = pick(['shake', 'tilt', 'bounce', 'glow']);
            const cls = {
                shake: 'robot-shaking',
                tilt: 'robot-tilted',
                bounce: 'robot-bounced',
                glow: 'robot-touched',
            }[effect];

            target.classList.add(cls);
            setTimeout(() => target.classList.remove(cls), 1000);

            setTimeout(() => {
                // Huir después de la travesura
                const escapeDist = isMobile ? 80 : 150;
                const escapeUpDist = isMobile ? rand(30, 60) : rand(60, 120);
                const escapeX = S.x + (Math.random() > 0.5 ? escapeDist : -escapeDist);
                const escapeY = S.y - escapeUpDist;
                setState('flying');
                showBubble(pick([
                    { t: '¡Jeje! ¡Chau!', e: '😝' },
                    { t: '¡No me atrapan!', e: '💨' },
                    { t: '¡Fue el viento!', e: '🌬️' },
                ]));

                flyTo(
                    clampX(escapeX),
                    clamp(escapeY, 50, window.innerHeight - 100),
                    C.flySpeedFast,
                    () => {
                        setState('hovering');
                        S.busy = false;
                        scheduleAction();
                    }
                );
            }, 1200);
        });
    }

    // --- Acción: Explorar sección ---
    function actionExploreSection() {
        // Buscar secciones visibles en la página actual
        const sections = document.querySelectorAll('.section, section');
        const visible = [];
        sections.forEach(sec => {
            const r = sec.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) visible.push(sec);
        });
        if (visible.length === 0) { actionFlyRandom(); return; }

        const sec = pick(visible);
        S.busy = true;
        const rect = sec.getBoundingClientRect();
        const size = C.robotSize;
        const margin = isMobile ? 20 : 40;
        const tx = rand(rect.left + margin, Math.min(rect.right - size, window.innerWidth - size));
        const ty = clamp(rect.top + rand(10, isMobile ? 40 : 80), 40, window.innerHeight - size - 20);

        showBubble(pick(THOUGHTS.exploring));
        setState('flying');

        flyTo(clampX(tx), ty, C.flySpeed, () => {
            setState('lookAround');
            const pageT = getPageThoughts();
            if (pageT) {
                setTimeout(() => showBubble(pick(pageT)), 800);
            }
            setTimeout(() => {
                setState('hovering');
                S.busy = false;
                scheduleAction();
            }, 2500);
        });
    }

    // --- Acción: Bailar ---
    function actionDance() {
        S.busy = true;
        setState('dancing');
        showBubble(pick([
            { t: '¡Es hora de bailar!', e: '💃' },
            { t: '¡Música maestro!', e: '🎵' },
            { t: 'Tun tun tun tss~', e: '🥁' },
            { t: '¡No puedo parar!', e: '🪩' },
        ]));
        setTimeout(() => {
            doTrick('spinning', 600, () => {
                setState('hovering');
                S.busy = false;
                scheduleAction();
            });
        }, rand(2500, 4500));
    }

    // --- Acción: Aburrirse ---
    function actionBored() {
        S.busy = true;
        setState('lookAround');
        showBubble(pick(THOUGHTS.bored));
        setTimeout(() => {
            setState('hovering');
            S.busy = false;
            scheduleAction();
        }, 2500);
    }


    // ========== SISTEMA DE VUELO ==========
    function flyTo(tx, ty, speed, callback) {
        cancelFly();
        S.targetX = tx;
        S.targetY = ty;

        // Dirección visual
        S.direction = tx > S.x ? 1 : -1;
        updateDirection();

        // Estela
        let lastTrail = 0;

        function step(timestamp) {
            const dx = S.targetX - S.x;
            const dy = S.targetY - S.y;
            const dist = Math.hypot(dx, dy);

            if (dist < speed + 1) {
                S.x = S.targetX;
                S.y = S.targetY;
                applyPosition();
                if (callback) callback();
                return;
            }

            // Mover
            const nx = dx / dist;
            const ny = dy / dist;
            S.x += nx * speed;
            S.y += ny * speed;

            // Dirección dinámica
            if (Math.abs(dx) > 10) {
                const newDir = dx > 0 ? 1 : -1;
                if (newDir !== S.direction) {
                    S.direction = newDir;
                    updateDirection();
                }
            }

            applyPosition();

            // Estela
            if (C.trailEnabled && timestamp - lastTrail > C.trailInterval) {
                spawnTrail();
                lastTrail = timestamp;
            }

            S.flyAnim = requestAnimationFrame(step);
        }

        S.flyAnim = requestAnimationFrame(step);
    }

    function cancelFly() {
        if (S.flyAnim) {
            cancelAnimationFrame(S.flyAnim);
            S.flyAnim = null;
        }
    }

    function spawnTrail() {
        const dot = document.createElement('div');
        dot.className = 'robot-trail';
        const colors = ['rgba(99,102,241,0.4)', 'rgba(167,139,250,0.4)', 'rgba(244,114,182,0.3)', 'rgba(34,211,238,0.3)'];
        const offset = C.robotSize / 2;
        dot.style.cssText = `left:${S.x + offset}px;top:${S.y + offset + 8}px;background:${pick(colors)};`;
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 650);
    }


    // ========== TRUCOS ==========
    function doTrick(trickName, duration, callback) {
        setState(trickName);
        setTimeout(() => {
            if (callback) callback();
        }, duration);
    }


    // ========== BURBUJAS ==========
    function scheduleBubble() {
        const wait = rand(C.bubbleInterval[0], C.bubbleInterval[1]);
        S.bubbleTimer = setTimeout(() => {
            if (S.isSleeping) {
                showBubble(pick(THOUGHTS.sleeping));
            } else if (S.isVisible && !S.busy) {
                const roll = Math.random();
                if (roll < 0.20) {
                    // 20% — sugerir visitar otra página
                    const suggestions = PAGE_SUGGESTIONS[currentPage];
                    if (suggestions) showBubble(pick(suggestions));
                    else showBubble(pick(THOUGHTS.bored));
                } else if (roll < 0.55) {
                    // 35% — pensamientos de la página actual
                    const pageT = getPageThoughts();
                    if (pageT) showBubble(pick(pageT));
                    else showBubble(pick(THOUGHTS.flying));
                } else {
                    // 45% — pensamientos generales
                    showBubble(pick(pick([THOUGHTS.flying, THOUGHTS.bored, THOUGHTS.tricks])));
                }
            }
            scheduleBubble();
        }, wait);
    }

    function showBubble(thought) {
        if (!thought) return;
        const text = thought.t || thought.text;
        const emoji = thought.e || thought.emoji || '';
        const html = emoji ? `<span class="robot-emoji">${emoji}</span> ${text}` : text;
        bubbleTextEl.innerHTML = html;
        bubbleEl.classList.toggle('long', text.length > 25);

        // Ajustar posición de burbuja en mobile
        adjustBubblePosition();

        bubbleEl.classList.add('visible');

        clearTimeout(S._bubbleHide);
        S._bubbleHide = setTimeout(() => bubbleEl.classList.remove('visible'), C.bubbleDuration);
    }


    // ========== CLICK ==========
    function onRobotClick(e) {
        e.stopPropagation();
        registerInteraction();
        if (S.isSleeping) { wakeUp(); return; }

        S.clickCount++;
        spawnParticles();

        if (S.clickCount >= 5) {
            // Easter egg: vueltas locas
            S.clickCount = 0;
            S.busy = true;
            cancelFly();
            setState('dizzy');
            showBubble({ t: '¡Demasiados clicks! ¡Mareo!', e: '😵‍💫' });
            setTimeout(() => {
                setState('dancing');
                showBubble({ t: '¡Fiestaaa!', e: '🪩' });
                setTimeout(() => {
                    doTrick('spinning', 600, () => {
                        doTrick('backflip', 700, () => {
                            setState('hovering');
                            S.busy = false;
                        });
                    });
                }, 2500);
            }, 2500);
        } else if (S.clickCount === 3) {
            // Triple click → backflip
            cancelFly();
            showBubble(pick(THOUGHTS.tricks));
            doTrick('backflip', 700, () => setState('hovering'));
        } else {
            showBubble(pick(THOUGHTS.onClick));
            setState('excited');
            setTimeout(() => { if (!S.busy) setState('hovering'); }, 1200);
        }
    }

    function spawnParticles() {
        const colors = ['#6366f1', '#a78bfa', '#f59e0b', '#ec4899', '#22d3ee', '#10b981'];
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 3;
        const pCount = C.particleCount;
        const sCount = C.starCount;
        const maxDist = isMobile ? 40 : 65;

        for (let i = 0; i < pCount; i++) {
            const p = document.createElement('div');
            p.className = 'robot-particle';
            const angle = (Math.PI * 2 * i) / pCount + (Math.random() - 0.5) * 0.6;
            const dist = rand(20, maxDist);
            p.style.cssText = `left:${cx}px;top:${cy}px;background:${colors[i % colors.length]};--px:${Math.cos(angle) * dist}px;--py:${Math.sin(angle) * dist}px;`;
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 750);
        }
        for (let i = 0; i < sCount; i++) {
            const s = document.createElement('span');
            s.className = 'robot-star';
            s.textContent = pick(['✨', '⭐', '💫', '🌟', '⚡']);
            const maxS = isMobile ? 45 : 70;
            const sx = (Math.random() - 0.5) * maxS;
            const sy = -(Math.random() * (isMobile ? 35 : 60) + 15);
            s.style.cssText = `left:${cx}px;top:${cy}px;--sx:${sx}px;--sy:${sy}px;`;
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 850);
        }
    }


    // ========== DORMIR / DESPERTAR ==========
    function fallAsleep() {
        S.isSleeping = true;
        cancelFly();
        S.busy = false;
        // Bajar al fondo
        flyTo(S.x, window.innerHeight - C.robotSize - 20, 1.5, () => {
            setState('sleeping');
            showBubble(pick(THOUGHTS.sleeping));
        });
    }

    function wakeUp() {
        if (!S.isSleeping) return;
        S.isSleeping = false;
        registerInteraction();
        setState('excited');
        showBubble(pick(THOUGHTS.wakeUp));
        setTimeout(() => {
            // Despegar
            flyTo(S.x, S.y - rand(80, 150), C.flySpeed, () => {
                setState('hovering');
                scheduleAction();
            });
        }, 1000);
    }


    // ========== SECCIONES ==========
    function detectSection() {
        // En multi-page, cada página es una sección. Reaccionar al scroll con mensajes de página.
        if (!S.busy && Math.random() < 0.25) {
            const pageT = getPageThoughts();
            if (pageT) showBubble(pick(pageT));
        }
    }


    // ========== ELEMENTOS INTERACTIVOS ==========
    function getVisibleInteractiveElements() {
        const selectors = [
            '.pricing-card',
            '.service-card',
            '.testimonial-card',
            '.promo-card',
            '.step-item',
            '.featured-product',
            '.system-card',
            '.hero-service-card',
            '.hero-grid-cards',
            '.promo-service-group',
        ];
        const results = [];
        for (const sel of selectors) {
            document.querySelectorAll(sel).forEach((el) => {
                const r = el.getBoundingClientRect();
                if (r.top > -50 && r.bottom < window.innerHeight + 50
                    && r.left > -50 && r.right < window.innerWidth + 50) {
                    results.push(el);
                }
            });
        }
        return results;
    }


    // ========== UTILIDADES ==========
    function setState(name) {
        S.state = name;
        // Reset all state classes, keep base
        el.className = 'robot-mascot ' + name;
        if (S.direction === -1) el.classList.add('facing-left');
    }

    function updateDirection() {
        el.classList.toggle('facing-left', S.direction === -1);
    }

    function applyPosition() {
        el.style.left = S.x + 'px';
        el.style.top = S.y + 'px';
    }

    function clampPosition() {
        S.x = clampX(S.x);
        S.y = clamp(S.y, 20, window.innerHeight - 80);
        applyPosition();
    }

    function clampX(v) { return clamp(v, C.edgeMargin, window.innerWidth - C.edgeMargin - C.robotSize); }
    function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

    // Ajustar burbuja para que no se salga de pantalla en mobile
    function adjustBubblePosition() {
        if (!isMobile) return;
        const rect = el.getBoundingClientRect();
        const bubbleW = 175; // aprox max-width en mobile
        bubbleEl.classList.remove('bubble-left', 'bubble-right');
        if (rect.left < bubbleW / 2) {
            bubbleEl.classList.add('bubble-left');
        } else if (rect.right > window.innerWidth - bubbleW / 2) {
            bubbleEl.classList.add('bubble-right');
        }
    }

    function registerInteraction() {
        S.lastInteraction = Date.now();
        if (S.isSleeping) wakeUp();
    }

    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
    function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }


    // ========== START ==========
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            // En index esperar la intro, en otras páginas iniciar más rápido
            const delay = currentPage === 'index' ? 3000 : 1200;
            setTimeout(init, delay);
        });
    } else {
        const delay = currentPage === 'index' ? 3000 : 1200;
        setTimeout(init, delay);
    }

})();
