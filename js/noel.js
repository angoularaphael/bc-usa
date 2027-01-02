/* =====================================================================
   NOËL — ÉTATS-UNIS · une seule source (14 décembre 2026)

   Les Offres de Noël 2026 du réseau, jusqu'au 30/01/2027 à 23 h 59 (heure
   de Paris), en quatre rounds (7, 14, 21, 30). Faits relus sur la boutique (/offre-noel et /api/products) le
   14/12 : noel-6-mois 149 € (le comptant 6 mois est à 250 €), noel-3-mois
   99 € (le comptant 3 mois est à 150 €), badge et frais d'inscription
   compris, sans reconduction ; carte en une fois ou en 3x sans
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
    /* quatre rounds en janvier (Eddy, 2/01/2027) : le compteur sonne le 7, le 14, le 21, puis le 30, qui est la fin */
    var ROUNDS = ['2027-01-07', '2027-01-14', '2027-01-21', '2027-01-30'];
    var NOEL_FIN = ROUNDS[ROUNDS.length - 1] + 'T23:59:59+01:00';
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

    /* Le round en cours, et son jour de gong */
    function round() {
        var t = Date.now(), i = 0;
        while (i < ROUNDS.length - 1 && t >= Date.parse(ROUNDS[i] + 'T23:59:59+01:00')) i++;
        return { n: i + 1, j: Number(ROUNDS[i].slice(8)) };
    }
    function jours() { var r = round(); return 'Round ' + r.n + '/' + ROUNDS.length + ', jusqu’au ' + r.j + ' janvier'; }

    /* Pour la rotation d'offers.js : les deux offres de Noël, au format du site */
    function offresRotation() {
        if (!actif()) return [];
        return OFFRES.map(function (o) {
            return {
                id: o.cle,
                noel: o,
                exact: o.prix + ' €',
                kicker: '★ Noël · ' + o.duree,
                title: 'Noël',
                period: o.duree + ' de cage et de ring',
                hook: 'Badge inclus, 3x sans frais, jusqu’au 30 janvier.',
                cta: BOUTON,
                label: BOUTON + ' : ' + o.duree + ' à ' + o.prix + ' € au lieu de ' + o.barre + ' €, badge et frais d’inscription inclus',
                url: lien('piege', o.cle)
            };
        });
    }


    /* =====================================================================
       L'AVENUE (Eddy, 2/01/2027 : « these announcements and traps blend in
       too much, so they are bypassed easily ») — bleu nuit sur bleu nuit, les
       bandes et la carte du gant se fondaient dans la page. Elles deviennent
       trois objets d'une avenue américaine, tous plus clairs que la nuit :
         · l'enseigne (sous le héros, au milieu des disciplines) : un tableau à
           lettres mobiles, rétroéclairé, cerclé d'ampoules. Le gant cogne
           dedans, les lettres de « 250 € » et de « 150 € » se décrochent et
           restent par terre, 149 et 99 se glissent dans le rail ;
         · la sortie (avant le pied de page) : deux panneaux verts d'autoroute
           sous leur portique enneigé, sortie 6 et sortie 3, que les phares
           balaient pendant que la page défile ;
         · la flèche (la carte du gant) : l'enseigne de bord de route, avec sa
           flèche à ampoules qui montre le prix.
       Sans animation ou sans script, chacun reste dans son état final.
       ===================================================================== */
    var calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function racine() {
        var sous = ['disciplines', 'planning', 'clubs', 'nos-clubs', 'abonnements', 'contact', 'mentions-legales', 'partenaires', 'horaires', 'club'];
        return sous.indexOf(page()) !== -1 ? '../' : '/';
    }
    var graine = 7;
    /* des lettres mobiles : chacune sa petite plaque, posée à la main, jamais tout à fait droite */
    function lettres(texte, classe) {
        return '<span class="lts' + (classe ? ' ' + classe : '') + '">' + texte.split(' ').map(function (mot) {
            return '<span class="mot">' + mot.split('').map(function (c, i) {
                graine = (graine * 31 + c.charCodeAt(0) + i) % 101;
                return '<i class="lt" style="--i:' + i + ';--r:' + (((graine % 7) - 3) * 0.5).toFixed(1) + 'deg;--y:' + (((graine % 5) - 2) * 0.011).toFixed(3) + 'em;--t:' + ((graine % 9) - 4) * 4 + 'deg">' + c + '</i>';
            }).join('') + '</span>';
        }).join(' ') + '</span>';
    }
    function cartons() {
        return '<span class="noel-rounds">' + ROUNDS.map(function (d) { return '<i>' + Number(d.slice(8)) + '</i>'; }).join('') + '</span>';
    }
    var DIT = BOUTON + ' : 6 mois à 149 € au lieu de 250 €, 3 mois à 99 € au lieu de 150 €, badge et frais d’inscription inclus, par carte en une fois ou en 3x sans frais, jusqu’au 30 janvier';

    function enseigne(variante) {
        function offre(o) {
            return '<span class="av-offre"><span class="av-duree">' + lettres(o.duree.toUpperCase()) + '</span>' +
                '<span class="av-prix">' + lettres(o.barre + '€', 'av-ancien') + lettres(o.prix + '€', 'av-neuf') + '</span>' +
                '<span class="av-tombe">' + lettres(o.barre + '€') + '</span></span>';
        }
        return '<aside class="av av--' + variante + '" data-noel-seul data-enseigne aria-label="Offres de Noël">' +
            '<a class="av-cadre" href="' + lien('encart', 'enseigne-' + variante) + '" target="_blank" rel="noopener" aria-label="' + DIT + '">' +
            '<span class="av-fronton" aria-hidden="true"><i>★</i><b class="bu-script">Noël</b><span>au 388, avenue des États-Unis</span><i>★</i></span>' +
            '<span class="av-caisson" aria-hidden="true"><span class="av-neige"></span><span class="av-tableau">' +
            '<span class="av-rang">' + lettres('À L’AFFICHE JUSQU’AU 30 JANVIER') + '</span>' +
            '<span class="av-offres">' + OFFRES.map(offre).join('') + '</span>' +
            '<span class="av-rang av-rang--bas">' + lettres('BADGE INCLUS') + '<em>★</em>' + lettres('3X SANS FRAIS') + '</span>' +
            '</span><img class="av-gant" src="' + racine() + 'photo_salle/noel/gant-640.webp" width="640" height="334" alt="" loading="lazy" decoding="async"></span>' +
            '<span class="av-pied" aria-hidden="true">' + cartons() + '<span class="av-round" data-noel-chrono="round">jusqu’au 30 janvier</span><span class="btn bu-btn av-go">' + BOUTON + '</span></span>' +
            '</a></aside>';
    }

    function sortie() {
        function panneau(o) {
            var n = o.duree.charAt(0);
            return '<span class="so-panneau"><span class="so-onglet">Sortie ' + n + '</span><span class="so-corps">' +
                '<span class="so-ecu"><i>Noël</i><b>' + n + '</b></span>' +
                '<span class="so-texte"><b>' + o.duree + '</b><i>de cage et de ring</i></span>' +
                '<span class="so-prix"><b>' + o.prix + '<sup>€</sup></b><s>' + o.barre + ' €</s></span>' +
                '<svg class="so-fleche" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40 30 18H14V8h32v32H36V24L14 46z" fill="currentColor"/></svg>' +
                '</span></span>';
        }
        return '<aside class="so" data-noel-seul data-sortie aria-label="Offres de Noël">' +
            '<a class="so-lien" href="' + lien('encart', 'sortie') + '" target="_blank" rel="noopener" aria-label="' + DIT + '">' +
            '<span class="so-portique" aria-hidden="true"></span>' +
            '<span class="so-rangee" aria-hidden="true">' + OFFRES.map(panneau).join('') + '</span>' +
            '<span class="so-jaune" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 22 3 11h5V2h8v9h5z" fill="currentColor"/></svg><span>Dernière sortie avant février</span><svg viewBox="0 0 24 24"><path d="M12 22 3 11h5V2h8v9h5z" fill="currentColor"/></svg></span>' +
            '<span class="so-pied" aria-hidden="true"><span class="so-note">Badge et frais d’inscription inclus · 3x sans frais<span class="so-sep"> · </span><em data-noel-chrono="round">jusqu’au 30 janvier</em></span><span class="btn bu-btn so-go">' + BOUTON + '</span></span>' +
            '</a></aside>';
    }

    /* le panneau attend d'être regardé : néon, gant, lettres qui tombent, nouveau prix */
    function armerAvenue(zone) {
        var panneaux = [].slice.call((zone || document).querySelectorAll('[data-enseigne]:not([data-arme])'));
        panneaux.forEach(function (p) {
            p.setAttribute('data-arme', '');
            if (calme || !('IntersectionObserver' in window)) return;
            p.classList.add('av--avant');
            var io = new IntersectionObserver(function (es) {
                if (!es[0].isIntersecting) return;
                io.disconnect();
                p.classList.add('av--allume');
                window.setTimeout(function () { p.classList.add('av--cogne'); }, 420);
                window.setTimeout(function () { p.classList.remove('av--avant'); p.classList.add('av--change'); }, 690);
            }, { threshold: 0.45 });
            io.observe(p.querySelector('.av-tableau'));
        });
        var sorties = [].slice.call((zone || document).querySelectorAll('[data-sortie]:not([data-arme])'));
        if (!sorties.length || calme) return;
        sorties.forEach(function (s) { s.setAttribute('data-arme', ''); });
        var prevu = 0;
        function phares() {
            prevu = 0;
            sorties.forEach(function (s) {
                var r = s.getBoundingClientRect(), h = window.innerHeight;
                if (r.bottom < 0 || r.top > h) return;
                s.style.setProperty('--phare', ((h - r.top) / (h + r.height)).toFixed(3));
            });
        }
        window.addEventListener('scroll', function () { if (!prevu) prevu = window.requestAnimationFrame(phares); }, { passive: true });
        phares();
    }

    /* la carte du gant : la flèche à ampoules, et le prix sur le gant quand la carte est repliée */
    function fleche(gant) {
        var panneau = gant.querySelector('.offer-glove-panel'), main = gant.querySelector('.offer-glove-hand');
        if (!panneau || panneau.querySelector('.bu-fleche')) return;
        var ampoules = [[188, 15], [166, 15], [144, 15], [122, 15], [100, 15], [78, 15], [57, 19], [43, 34], [40, 54], [40, 72]].map(function (p, i) {
            return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.6" style="--i:' + i + '"/>';
        }).join('');
        panneau.insertAdjacentHTML('afterbegin', '<svg class="bu-fleche" data-noel-seul viewBox="0 0 200 104" aria-hidden="true"><path d="M196 2H70C36 2 27 20 27 52v6H8l32 42 32-42H53v-6c0-18 5-24 21-24h122z"/>' + ampoules + '</svg>');
        main.insertAdjacentHTML('beforeend', '<span class="bu-pastille" data-noel-seul aria-hidden="true">149 €</span>');
    }

    window.BCNoel = { enseigne: enseigne, sortie: sortie, armerAvenue: armerAvenue, fleche: fleche, NOEL_FIN: NOEL_FIN, actif: actif, BOUTON: BOUTON, INCLUS: INCLUS, lien: lien, OFFRES: OFFRES, prix: prix, jours: jours, offresRotation: offresRotation };

    /* LA SAISON (js/noel-saison.js) : des paillettes d'or qui tournent — l'or de
       « Center » — et, sous la barre, les étoiles de « ★ ÉTATS-UNIS ★ » en
       guirlande de chapiteau : elles s'allument l'une après l'autre, comme les
       lettres d'une enseigne d'avenue américaine. */
    window.NOEL_SAISON = {
        fin: NOEL_FIN,
        rounds: ROUNDS,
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
    html.setAttribute('data-noel-round', String(round().n));
    window.NoelRounds = function () {
        html.setAttribute('data-noel-round', String(round().n));
        [].forEach.call(document.querySelectorAll('[data-noel-j]'), function (el) { el.textContent = jours(); });
    };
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
            '<h2 class="bu-pop__titre" id="bu-pop-titre" data-moi="Six mois pour connaître ces 1 200 m² par cœur." data-cadeau="Offre-lui 1 200 m² de combat pour six mois.">Six mois pour connaître ces 1 200 m² par cœur.</h2>' +
            '<div class="bu-pop__pour" role="radiogroup" aria-label="Pour qui ?">' +
            '<button type="button" role="radio" aria-checked="true" data-pour="pour-moi">Pour moi</button>' +
            '<button type="button" role="radio" aria-checked="false" data-pour="cadeau" tabindex="-1">Pour offrir</button>' +
            '</div>' +
            '<ul class="bu-pop__offres">' + offres + '</ul>' +
            '<p class="bu-pop__inclus">' + INCLUS + ' · <span data-moi="pas de reconduction." data-cadeau="inscription à son nom, badge à retirer au 388 avenue des États-Unis.">pas de reconduction.</span></p>' +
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
       et deux cartes de Noël prennent la place ; à minuit le 30 janvier, elles disparaissent et les autres reviennent. */
    function vitrine() {
        var g = document.querySelector('.home-plans');
        if (!g || g.querySelector('.plan-card--noel')) return;
        var tete = g.parentNode.querySelector('.section-head');
        if (tete) {
            var k = tete.querySelector('.type-kicker'), h = tete.querySelector('h2');
            if (k) { k.setAttribute('data-avant-noel', k.textContent); k.textContent = 'Offres de Noël'; }
            if (h) { h.setAttribute('data-avant-noel', h.innerHTML); h.innerHTML = 'Noël <span>sur le ring</span>'; }
            var p = h && h.nextElementSibling && h.nextElementSibling.tagName === 'P' ? h.nextElementSibling : null;
            if (p) { p.setAttribute('data-avant-noel', p.innerHTML); p.textContent = 'Six ou trois mois de cours à volonté dans les cinq salles, le badge et l’inscription compris. La carte passe en une fois ou en 3x sans frais, jusqu’au 30 janvier, 23 h 59.'; }
        }
        g.insertAdjacentHTML('afterbegin', OFFRES.map(function (o, i) {
            return '<article class="plan-card plan-card--noel' + (i === 0 ? ' plan-card--featured' : '') + '">' +
                '<span class="plan-badge">★ Noël · jusqu’au 30/01</span><h3>' + o.duree + '</h3>' +
                '<p class="plan-period">En une fois ou en 3x sans frais</p>' +
                '<p class="plan-price">' + prix(o) + '</p>' + eco(o) +
                '<ul><li>' + INCLUS + '</li><li>Cours illimités dans les 5 salles, dont la cage de l’avenue des États-Unis</li><li>À offrir : le badge attend à l’accueil, à son nom</li></ul>' +
                '<a href="' + payer(o, 'encart') + '" class="btn btn-primary">JE PRENDS LES ' + o.duree.toUpperCase().replace(' ', '\u00a0') + ' ·\u00a0' + o.prix + '\u00a0€</a></article>';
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
        /* minuit le 30 janvier : la page ouverte s'éteint */
        var reste = FIN - Date.now();
        if (reste < 2147483647) window.setTimeout(function () {
            document.documentElement.removeAttribute('data-noel');
            document.documentElement.setAttribute('data-noel-fini', '');
            [].forEach.call(document.querySelectorAll('.plan-card--noel'), function (c) { c.remove(); });
            [].forEach.call(document.querySelectorAll('[data-avant-noel]'), function (e) { e.innerHTML = e.getAttribute('data-avant-noel'); });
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
        window.NOEL_VITRINE = { fin: NOEL_FIN, rounds: ROUNDS, source: 'clubmma.fr', images: '/photo_salle/noel/vitrine/', ancre: '.offer-glove-hand', efface: '.offer-glove', chat: '.offer-glove-hand[aria-expanded="true"]', talon: false };
        if (!document.querySelector('link[href*="noel-vitrine.css"]')) { var lv = document.createElement('link'); lv.rel = 'stylesheet'; lv.href = '/css/noel-vitrine.css?v=6'; document.head.appendChild(lv); }
        if (!document.querySelector('script[src*="noel-vitrine.js"]')) { var sv = document.createElement('script'); sv.src = '/js/noel-vitrine.js?v=6'; sv.defer = true; document.head.appendChild(sv); }
    }
    /* SAISON SEULE (17/12) : le gant ne montre plus que Noël ; son nom suit, pour qui l'entend au lecteur d'écran */
    function nommerGant() { if (!actif()) return; [].forEach.call(document.querySelectorAll('.offer-glove[aria-label]'), function (g) { g.setAttribute('aria-label', 'Offres de Noël'); }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', nommerGant); else nommerGant();
})();
