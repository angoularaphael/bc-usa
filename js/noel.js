/* =====================================================================
   NOËL — ÉTATS-UNIS · une seule source (14 décembre 2026)

   Les Offres de Noël 2026 du réseau, jusqu'au 10/01 à 23 h 59 (heure de
   Paris). Faits relus sur la boutique (/offre-noel et /api/products) le
   14/12 : noel-6-mois 149 € (le comptant 6 mois est à 250 €), noel-3-mois
   99 € (le comptant 3 mois est à 150 €), badge et frais d'inscription
   compris, aucun prélèvement ensuite ; carte en une fois ou en 3x sans
   frais, PayPal en une fois ou en 3x si le compte est éligible.

   UNE constante décide de tout : NOEL_FIN, ICI. Le script de tête de
   chaque page (data-noel avant la première peinture) en porte la valeur ;
   _noel-2026/_outils/noel_usa.py la pose dans les pages et vérifie qu'elle
   ne diverge pas. Après l'heure : html[data-noel-fini] efface tout
   [data-noel-seul], offers.js retire les deux offres de sa rotation, le
   gant ne s'ouvre plus en billet.

   À Noël, le gant flottant (offers.js) est le pop-up : une fois par 24 h,
   quand le visiteur a lu (45 % de la page, ou 12 s) ou s'apprête à partir
   (souris vers les onglets, sur ordinateur), il lance l'offre de Noël —
   le panneau part du gant. Jamais au premier affichage, jamais sur
   contact, planning, horaires, partenaires ni mentions légales.
   ===================================================================== */
(function () {
    var NOEL_FIN = '2027-01-10T23:59:59+01:00';
    var FIN = Date.parse(NOEL_FIN);
    var actif = function (t) { return (t || Date.now()) < FIN; };
    var BOUTON = 'JE PROFITE DES OFFRES DE NOËL';
    var INCLUS = 'Badge et frais d’inscription inclus';
    var PAGE = 'https://boutique.boxingcenter.fr/offre-noel';

    function lien(support, contenu) {
        var q = 'utm_source=clubmma.fr&utm_medium=' + support + '&utm_campaign=noel-2026';
        return PAGE + '?' + q + (contenu ? '&utm_content=' + contenu : '');
    }

    /* Droit au paiement de la formule choisie (prolongation du 1er janvier) */
    function payer(o, support) {
        return 'https://boutique.boxingcenter.fr/inscription?product=' + o.cle + '-mois&utm_source=clubmma.fr&utm_medium=' + support + '&utm_campaign=noel-2026';
    }

    /* Les deux formules, dans l'ordre imposé : six mois, puis trois. */
    var OFFRES = [
        { cle: 'noel-6', duree: '6 mois', prix: 149, barre: 250, eco: '101 € de moins que le comptant, moins de 25 € par mois', mois: 'moins de 25 € par mois' },
        { cle: 'noel-3', duree: '3 mois', prix: 99, barre: 150, eco: '51 € de moins que le comptant', mois: '33 € par mois' }
    ];

    /* L'économie qui saute aux yeux (Eddy, 15/12) : tampon rouge, équivalent mensuel en italique */
    function eco(o) {
        return '<span class="bu-eco" aria-hidden="true"><b>−' + (o.barre - o.prix) + ' €</b><i>' + o.mois + '</i></span>';
    }

    /* « 149 € au lieu de 250 € », vu et entendu */
    function prix(o) {
        return '<span class="visually-hidden">' + o.prix + ' euros au lieu de ' + o.barre + ' euros</span>' +
            '<span class="bu-prix" aria-hidden="true"><b>' + o.prix + '</b><i>€</i><s>' + o.barre + ' €</s></span>';
    }

    /* Le compte des jours, au calendrier de Paris */
    function jours() {
        var p = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('/');
        var n = Math.round((Date.UTC(2027, 0, 10) - Date.UTC(+p[2], +p[1] - 1, +p[0])) / 864e5);
        return n <= 0 ? 'dernier jour' : 'J-' + n;
    }

    /* Pour la rotation d'offers.js : les deux offres de Noël, au format du site */
    function offresRotation() {
        if (!actif()) return [];
        return OFFRES.map(function (o) {
            return {
                id: o.cle,
                noel: o,
                exact: o.prix + ' €',
                kicker: '★ Noël · ' + o.duree + ' · jusqu’au 10/01',
                title: 'Noël',
                period: o.duree + ', réglés une fois',
                hook: INCLUS + '. Rien n’est prélevé ensuite.',
                cta: BOUTON,
                label: BOUTON + ' : ' + o.duree + ' à ' + o.prix + ' € au lieu de ' + o.barre + ' €, badge et frais d’inscription inclus',
                url: lien('piege', o.cle)
            };
        });
    }

    window.BCNoel = { NOEL_FIN: NOEL_FIN, actif: actif, BOUTON: BOUTON, INCLUS: INCLUS, lien: lien, OFFRES: OFFRES, prix: prix, jours: jours, offresRotation: offresRotation };

    /* LA SAISON (js/noel-saison.js) : des paillettes d'or qui tournent — l'or de
       « Center » — et, sous la barre, les étoiles de « ★ ÉTATS-UNIS ★ » en
       guirlande de chapiteau : elles s'allument l'une après l'autre, comme les
       lettres d'une enseigne d'avenue américaine. */
    window.NOEL_SAISON = {
        fin: NOEL_FIN,
        matiere: 'paillettes',
        zone: '.hero',
        eclat: 30,
        objet: function () {
            var h = document.querySelector('.hero');
            if (!h || h.querySelector('.bu-astuce')) return;
            var a = document.createElement('p');
            a.className = 'noel-astuce bu-astuce';
            a.setAttribute('aria-hidden', 'true');
            a.setAttribute('data-noel-seul', '');
            a.textContent = matchMedia('(pointer: coarse)').matches ? '★ Touche le ring : une gerbe d’or' : '★ Clique sur le ring : une gerbe d’or';
            h.appendChild(a);
        },
        premierGeste: function () { var a = document.querySelector('.bu-astuce'); if (a) a.classList.add('is-vu'); },
        couleurs: ['#f2b24a', '#ffe0a3', '#c98a2a', '#fff3d1'],
        opacite: 0.85,
        z: 999,
        cadre: function () {
            var header = document.querySelector('header');
            if (!header || header.querySelector('.bu-enseigne')) return;
            var n = window.innerWidth < 760 ? 14 : 34;
            var e = document.createElement('div');
            e.className = 'bu-enseigne';
            e.setAttribute('aria-hidden', 'true');
            var html = '';
            for (var i = 0; i < n; i++) html += '<i style="--i:' + i + '">★</i>';
            e.innerHTML = html;
            header.appendChild(e);
        }
    };

    /* AVANT LA PREMIÈRE PEINTURE (ce fichier est lu dans la tête de chaque
       page) : data-noel tant que l'offre court, la bande refermée depuis
       moins de 24 h, data-noel-fini ensuite. */
    var html = document.documentElement;
    if (!actif()) {
        html.removeAttribute('data-noel');
        html.setAttribute('data-noel-fini', '');
        return;
    }
    html.setAttribute('data-noel', '');
    try {
        var clos = +localStorage.getItem('bcu-noel-bandeau');
        if (clos && Date.now() - clos < 864e5) html.setAttribute('data-noel-clos', '');
    } catch (e) { /* rien */ }
    document.addEventListener('click', function (e) {
        if (!(e.target.closest && e.target.closest('.bu-bande__x'))) return;
        html.setAttribute('data-noel-clos', '');
        try { localStorage.setItem('bcu-noel-bandeau', String(Date.now())); } catch (er) { /* rien */ }
    });

    /* ---------- la bande défile avec la page ; la barre reprend le haut ---------- */
    function caleBarre() {
        var bande = document.querySelector('.bu-bande');
        var h = bande && document.documentElement.hasAttribute('data-noel') && !document.documentElement.hasAttribute('data-noel-clos') ? bande.offsetHeight : 0;
        document.documentElement.style.setProperty('--bu-decal', Math.max(0, h - (window.scrollY || 0)) + 'px');
    }
    window.addEventListener('scroll', caleBarre, { passive: true });
    window.addEventListener('resize', caleBarre);
    document.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('.bu-bande__x')) window.setTimeout(caleBarre, 0);
    });

    /* ---------- le billet que lance le gant ---------- */
    var CLE = 'bcu-noel-gant';
    var CALMES = ['contact', 'planning', 'horaires', 'partenaires', 'mentions-legales'];
    function page() {
        var parts = location.pathname.replace(/\/index\.html$/, '/').split('/').filter(Boolean);
        return parts.length ? parts[parts.length - 1] : 'index';
    }
    function dejaVu() {
        try { return Date.now() - Number(localStorage.getItem(CLE) || 0) < 864e5; } catch (e) { return true; }
    }
    function marquer() { try { localStorage.setItem(CLE, String(Date.now())); } catch (e) { /* rien */ } }

    function ouvrir() {
        if (document.querySelector('dialog.bu-pop')) return;
        var racine = location.pathname.split('/').filter(Boolean).length > 0 && page() !== 'index' ? '../' : '';
        var offres = OFFRES.map(function (o) {
            return '<li class="bu-pop__offre"><span class="bu-pop__duree">' + o.duree + '</span>' + prix(o) + eco(o) + '<span class="bu-pop__eco" hidden>' + o.eco + '</span></li>';
        }).join('');
        var d = document.createElement('dialog');
        d.className = 'bu-pop';
        d.setAttribute('aria-labelledby', 'bu-pop-titre');
        d.setAttribute('aria-modal', 'true');
        d.innerHTML =
            '<div class="bu-pop__carte">' +
            '<button type="button" class="bu-pop__x" data-fermer aria-label="Fermer les offres de Noël"><span aria-hidden="true">✕</span></button>' +
            '<div class="bu-pop__visuel"><img src="' + racine + 'photo_salle/noel/ring-sapin-1200.webp" width="1200" height="622" alt="" decoding="async"></div>' +
            '<div class="bu-pop__corps">' +
            '<p class="bu-pop__k"><span aria-hidden="true">★</span> C’est le moment de t’inscrire <span aria-hidden="true">★</span> <span class="bu-tampon">' + jours() + '</span></p>' +
            '<h2 class="bu-pop__titre" id="bu-pop-titre" data-moi="1 200 m² de combat, six mois, un seul paiement." data-cadeau="Offre-lui 1 200 m² de combat pour six mois.">1 200 m² de combat, six mois, un seul paiement.</h2>' +
            '<div class="bu-pop__pour" role="radiogroup" aria-label="Pour qui ?">' +
            '<button type="button" role="radio" aria-checked="true" data-pour="pour-moi">Pour moi</button>' +
            '<button type="button" role="radio" aria-checked="false" data-pour="cadeau" tabindex="-1">Pour offrir</button>' +
            '</div>' +
            '<ul class="bu-pop__offres">' + offres + '</ul>' +
            '<p class="bu-pop__inclus">' + INCLUS + ' · <span data-moi="aucun prélèvement ensuite." data-cadeau="inscription à son nom, badge à retirer au 388 avenue des États-Unis.">aucun prélèvement ensuite.</span></p>' +
            '<p class="bu-pop__3x">En 3x par carte, les 6 mois : ' + (window.NoelEcheancier ? window.NoelEcheancier(149).join(', ') : '49,68 € aujourd’hui, puis 49,66 € à 30 et 60 jours') + '</p>' +
            '<a class="btn bu-btn bu-pop__go" href="' + lien('popup', 'pour-moi') + '" target="_blank" rel="noopener">' + BOUTON + '</a>' +
            '<p class="bu-pop__pied">Carte bancaire en une fois ou en 3x sans frais, PayPal en une fois ou en 3x si ton compte est éligible.</p>' +
            '</div></div>';
        document.body.appendChild(d);
        var carte = d.querySelector('.bu-pop__carte');
        var go = d.querySelector('.bu-pop__go');

        function choisir(pour) {
            [].forEach.call(d.querySelectorAll('[data-pour]'), function (b) {
                var oui = b.getAttribute('data-pour') === pour;
                b.setAttribute('aria-checked', String(oui));
                b.tabIndex = oui ? 0 : -1;
            });
            [].forEach.call(d.querySelectorAll('[data-cadeau]'), function (el) {
                el.textContent = el.getAttribute(pour === 'cadeau' ? 'data-cadeau' : 'data-moi');
            });
            go.href = lien('popup', pour);
        }
        [].forEach.call(d.querySelectorAll('[data-pour]'), function (b) {
            b.addEventListener('click', function () { choisir(b.getAttribute('data-pour')); });
        });
        d.querySelector('.bu-pop__pour').addEventListener('keydown', function (e) {
            if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key) === -1) return;
            var autre = d.querySelector('[data-pour][aria-checked="false"]');
            choisir(autre.getAttribute('data-pour')); autre.focus(); e.preventDefault();
        });
        function fermer() { if (d.open) d.close(); }
        d.querySelector('[data-fermer]').addEventListener('click', fermer);
        d.addEventListener('click', function (e) { if (e.target === d) fermer(); });
        d.addEventListener('close', function () { window.setTimeout(function () { d.remove(); }, 300); });

        marquer();
        d.showModal();
        var moi = d.querySelector('[data-pour="pour-moi"]');
        if (moi) moi.focus();

        /* le panneau part du gant : même endroit, puis sa place */
        var gant = document.querySelector('.offer-glove.is-visible .offer-glove-hand');
        if (gant && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            var r0 = gant.getBoundingClientRect();
            var r1 = carte.getBoundingClientRect();
            carte.style.transformOrigin = '0 0';
            carte.style.transition = 'none';
            carte.style.transform = 'translate(' + (r0.left - r1.left) + 'px,' + (r0.top - r1.top) + 'px) scale(' + (r0.width / r1.width) + ',' + (r0.height / r1.height) + ')';
            carte.style.opacity = '.3';
            void carte.offsetWidth;
            carte.style.transition = '';
            carte.style.transform = '';
            carte.style.opacity = '';
        }
    }

    function armer() {
        if (CALMES.indexOf(page()) !== -1 || document.querySelector('main form') || dejaVu() || typeof HTMLDialogElement !== 'function') return;
        var fait = false, minuterie = 0;
        function occupe() {
            return document.body.classList.contains('menu-open') || document.querySelector('.nav-menu.active, dialog[open]') ||
                (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
        }
        function declencher() {
            if (fait || !actif() || occupe()) return;
            fait = true;
            window.clearTimeout(minuterie);
            window.removeEventListener('scroll', auDefilement);
            ouvrir();
        }
        function auDefilement() {
            var h = document.documentElement.scrollHeight - window.innerHeight;
            if (h > 0 && window.scrollY / h >= 0.45) declencher();
        }
        minuterie = window.setTimeout(declencher, 12000);
        window.addEventListener('scroll', auDefilement, { passive: true });
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            document.addEventListener('mouseout', function (e) { if (!e.relatedTarget && e.clientY <= 0) declencher(); });
        }
    }

    /* Noël seul (Eddy, 15/12) : sur l'accueil, les cartes étudiant et adulte s'effacent (CSS, sous data-noel)
       et deux cartes de Noël prennent la place ; à minuit le 10 janvier, elles disparaissent et les autres reviennent. */
    function vitrine() {
        var g = document.querySelector('.home-plans');
        if (!g || g.querySelector('.plan-card--noel')) return;
        var tete = g.parentNode.querySelector('.section-head');
        if (tete) {
            var k = tete.querySelector('.type-kicker'), h = tete.querySelector('h2');
            if (k) { k.setAttribute('data-hors-noel', k.textContent); k.textContent = 'Offres de Noël'; }
            if (h) { h.setAttribute('data-hors-noel', h.innerHTML); h.innerHTML = 'Noël <span>sur le ring</span>'; }
            var p = h && h.nextElementSibling && h.nextElementSibling.tagName === 'P' ? h.nextElementSibling : null;
            if (p) { p.setAttribute('data-hors-noel', p.innerHTML); p.textContent = 'Six ou trois mois de cours à volonté dans les cinq salles, le badge et l’inscription compris, réglés une seule fois : rien n’est prélevé ensuite. Jusqu’au 10 janvier, 23 h 59.'; }
        }
        g.insertAdjacentHTML('afterbegin', OFFRES.map(function (o, i) {
            return '<article class="plan-card plan-card--noel' + (i === 0 ? ' plan-card--featured' : '') + '">' +
                '<span class="plan-badge">★ Noël · jusqu’au 10/01</span><h3>' + o.duree + '</h3>' +
                '<p class="plan-period">Réglés une fois · rien de prélevé ensuite</p>' +
                '<p class="plan-price">' + prix(o) + '</p>' + eco(o) +
                '<ul><li>' + INCLUS + '</li><li>Cours illimités dans les 5 salles, dont la cage de l’avenue des États-Unis</li><li>À offrir : le badge attend à l’accueil, à son nom</li></ul>' +
                '<a href="' + payer(o, 'encart') + '" class="btn btn-primary">JE PRENDS LES ' + o.duree.toUpperCase() + ' · ' + o.prix + ' €</a></article>';
        }).join(''));
    }

    /* l'encart du héros porte aussi le tampon d'économie sous chaque prix */
    function tamponsHeros() {
        [].forEach.call(document.querySelectorAll('.bu-hero__offre'), function (li, i) {
            if (OFFRES[i] && !li.querySelector('.bu-eco')) li.insertAdjacentHTML('beforeend', eco(OFFRES[i]));
        });
    }

    function demarrer() {
        [].forEach.call(document.querySelectorAll('[data-noel-j]'), function (el) { el.textContent = jours(); });
        vitrine();
        tamponsHeros();
        caleBarre();
        armer();
        /* minuit le 10 janvier : la page ouverte s'éteint */
        var reste = FIN - Date.now();
        if (reste < 2147483647) window.setTimeout(function () {
            document.documentElement.removeAttribute('data-noel');
            document.documentElement.setAttribute('data-noel-fini', '');
            [].forEach.call(document.querySelectorAll('.plan-card--noel'), function (c) { c.remove(); });
            [].forEach.call(document.querySelectorAll('[data-hors-noel]'), function (e) { e.innerHTML = e.getAttribute('data-hors-noel'); });
            var d = document.querySelector('dialog.bu-pop');
            if (d) d.remove();
            caleBarre();
        }, reste + 1000);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
    else demarrer();
    /* LA VITRINE DES DEUX AFFICHES (Eddy, 17/12 au soir) : le gant grandit en affiche entière, six mois puis trois
       (js/noel-vitrine.js) ; jamais pendant que son panneau est ouvert. */
    if (actif()) {
        window.NOEL_VITRINE = { fin: NOEL_FIN, source: 'clubmma.fr', images: '/photo_salle/noel/vitrine/', ancre: '.offer-glove-hand', efface: '.offer-glove', chat: '.offer-glove-hand[aria-expanded="true"]', talon: false };
        if (!document.querySelector('link[href*="noel-vitrine.css"]')) { var lv = document.createElement('link'); lv.rel = 'stylesheet'; lv.href = '/css/noel-vitrine.css?v=3'; document.head.appendChild(lv); }
        if (!document.querySelector('script[src*="noel-vitrine.js"]')) { var sv = document.createElement('script'); sv.src = '/js/noel-vitrine.js?v=3'; sv.defer = true; document.head.appendChild(sv); }
    }
    /* SAISON SEULE (17/12) : le gant ne montre plus que Noël ; son nom suit, pour qui l'entend au lecteur d'écran */
    function nommerGant() { if (!actif()) return; [].forEach.call(document.querySelectorAll('.offer-glove[aria-label]'), function (g) { g.setAttribute('aria-label', 'Offres de Noël'); }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', nommerGant); else nommerGant();
})();
