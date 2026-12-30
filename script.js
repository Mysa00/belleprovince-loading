/* Belle Province RP : écran de chargement
   JavaScript « à l'ancienne » (ES5) pour marcher dans les deux moteurs de Gmod. */
(function () {
    var C = window.BP_CONFIG || {};
    var $ = function (id) { return document.getElementById(id); };
    function texte(id, t) { var e = $(id); if (e) { e.textContent = (t === undefined || t === null) ? "" : String(t); } }

    var W = 0, H = 0;

    /* ------------------------------------------------------------------
       Mise à l'échelle de la scène 1920 x 1080
       ------------------------------------------------------------------ */
    function echelle() {
        W = window.innerWidth || document.documentElement.clientWidth || 1920;
        H = window.innerHeight || document.documentElement.clientHeight || 1080;
        var s = Math.min(W / 1920, H / 1080);
        var x = Math.round((W - 1920 * s) / 2), y = Math.round((H - 1080 * s) / 2);
        var t = "translate(" + x + "px," + y + "px) scale(" + s + ")";
        var sc = $("scene").style;
        sc.webkitTransform = t; sc.transform = t;
        dessinerCiel();
        var n = $("neige"); n.width = W; n.height = H;
    }

    /* ------------------------------------------------------------------
       Le décor : ciel d'hiver, montagnes, sapins et petite ville
       (dessiné une fois, toujours pareil grâce à un hasard « fixe »)
       ------------------------------------------------------------------ */
    var graine = 7;
    function hasard() { graine = (graine * 16807) % 2147483647; return (graine - 1) / 2147483646; }

    function dessinerCiel() {
        var c = $("ciel"); c.width = W; c.height = H;
        var g = c.getContext("2d");
        graine = 7;

        // Ciel de nuit
        var ciel = g.createLinearGradient(0, 0, 0, H);
        ciel.addColorStop(0, "#050a1a");
        ciel.addColorStop(0.45, "#0b1a3c");
        ciel.addColorStop(0.75, "#16305e");
        ciel.addColorStop(1, "#1d3a6a");
        g.fillStyle = ciel; g.fillRect(0, 0, W, H);

        // Aurore boréale très douce
        for (var a = 0; a < 3; a++) {
            var ay = H * (0.16 + a * 0.06);
            var au = g.createLinearGradient(0, ay - H * 0.12, 0, ay + H * 0.12);
            au.addColorStop(0, "rgba(64,140,255,0)");
            au.addColorStop(0.5, a === 1 ? "rgba(90,220,190,0.07)" : "rgba(64,140,255,0.07)");
            au.addColorStop(1, "rgba(64,140,255,0)");
            g.fillStyle = au;
            g.beginPath(); g.moveTo(0, ay);
            for (var ax = 0; ax <= W; ax += W / 12) { g.lineTo(ax, ay + Math.sin(ax / W * 6.3 + a * 1.7) * H * 0.05); }
            g.lineTo(W, ay + H * 0.14); g.lineTo(0, ay + H * 0.14); g.closePath(); g.fill();
        }

        // Étoiles
        for (var i = 0; i < 220; i++) {
            var sx = hasard() * W, sy = hasard() * H * 0.55, sr = hasard() * 1.3 + 0.3;
            g.fillStyle = "rgba(255,255,255," + (0.25 + hasard() * 0.6) + ")";
            g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill();
        }

        // Lune
        var lx = W * 0.93, ly = H * 0.15, lr = H * 0.04;
        var halo = g.createRadialGradient(lx, ly, lr * 0.5, lx, ly, lr * 5);
        halo.addColorStop(0, "rgba(220,230,255,0.25)"); halo.addColorStop(1, "rgba(220,230,255,0)");
        g.fillStyle = halo; g.beginPath(); g.arc(lx, ly, lr * 5, 0, Math.PI * 2); g.fill();
        g.fillStyle = "#eef2fb"; g.beginPath(); g.arc(lx, ly, lr, 0, Math.PI * 2); g.fill();

        // Montagnes au loin (Laurentides), avec neige sur les sommets
        montagnes(H * 0.58, H * 0.16, "#122a52", "rgba(230,238,250,0.55)");
        montagnes(H * 0.66, H * 0.11, "#0e2245", "rgba(230,238,250,0.35)");

        // Forêt de sapins
        var base = H * 0.76;
        for (var f = 0; f < W / 9; f++) {
            var fx = hasard() * W, fh = H * (0.05 + hasard() * 0.07);
            sapin(g, fx, base + hasard() * H * 0.02, fh, "#0a1a36");
        }

        // Petite ville : maisons, église, lumières dans les fenêtres
        var sol = H * 0.80;
        var x = -20;
        var eglise = W * 0.30;
        while (x < W + 40) {
            if (Math.abs(x - eglise) < 60) { egliseDessin(g, x, sol); x += 150; continue; }
            var lw = 70 + hasard() * 90, lh = 50 + hasard() * 70;
            maison(g, x, sol, lw, lh);
            x += lw + 8 + hasard() * 30;
        }

        // Sol enneigé
        var neige = g.createLinearGradient(0, sol - 6, 0, H);
        neige.addColorStop(0, "#d6e2f3"); neige.addColorStop(0.25, "#9fb6d8"); neige.addColorStop(1, "#4c6690");
        g.fillStyle = neige;
        g.beginPath(); g.moveTo(0, sol);
        for (var nx = 0; nx <= W; nx += 40) { g.lineTo(nx, sol - 3 + Math.sin(nx * 0.013) * 4); }
        g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();

        // Lampadaires
        for (var p = 0; p < 7; p++) {
            var px = W * (0.07 + p * 0.145) + (hasard() - 0.5) * 40;
            g.fillStyle = "#0a1428"; g.fillRect(px - 2, sol - H * 0.09, 4, H * 0.09);
            var lg = g.createRadialGradient(px, sol - H * 0.09, 2, px, sol - H * 0.09, H * 0.06);
            lg.addColorStop(0, "rgba(255,214,140,0.85)"); lg.addColorStop(0.2, "rgba(255,200,120,0.25)"); lg.addColorStop(1, "rgba(255,200,120,0)");
            g.fillStyle = lg; g.beginPath(); g.arc(px, sol - H * 0.09, H * 0.06, 0, Math.PI * 2); g.fill();
        }

        function montagnes(y, haut, couleur, cime) {
            var pts = [], nx2 = -50;
            while (nx2 < W + 100) { pts.push([nx2, y - hasard() * haut]); nx2 += 80 + hasard() * 160; }
            g.fillStyle = couleur; g.beginPath(); g.moveTo(-50, H);
            for (var k = 0; k < pts.length; k++) { g.lineTo(pts[k][0], pts[k][1]); }
            g.lineTo(W + 100, H); g.closePath(); g.fill();
            g.fillStyle = cime;
            for (var m = 1; m < pts.length - 1; m++) {
                var pk = pts[m];
                if (pk[1] < pts[m - 1][1] && pk[1] < pts[m + 1][1]) {
                    var d = haut * 0.18;
                    g.beginPath(); g.moveTo(pk[0], pk[1]);
                    g.lineTo(pk[0] + d * 0.9, pk[1] + d); g.lineTo(pk[0] + d * 0.3, pk[1] + d * 0.8);
                    g.lineTo(pk[0] - d * 0.2, pk[1] + d * 1.05); g.lineTo(pk[0] - d * 0.9, pk[1] + d);
                    g.closePath(); g.fill();
                }
            }
        }
    }

    function sapin(g, x, y, h, couleur) {
        var w = h * 0.42;
        g.fillStyle = couleur;
        for (var e = 0; e < 3; e++) {
            var ty = y - h + e * h * 0.28, bw = w * (0.5 + e * 0.25);
            g.beginPath(); g.moveTo(x, ty); g.lineTo(x + bw, ty + h * 0.45); g.lineTo(x - bw, ty + h * 0.45); g.closePath(); g.fill();
            g.fillStyle = "rgba(220,232,250,0.35)";
            g.beginPath(); g.moveTo(x, ty); g.lineTo(x + bw * 0.35, ty + h * 0.16); g.lineTo(x - bw * 0.35, ty + h * 0.16); g.closePath(); g.fill();
            g.fillStyle = couleur;
        }
    }

    function fenetres(g, x, y, w, h) {
        var cols = Math.max(1, Math.floor(w / 28)), rangs = Math.max(1, Math.floor(h / 30));
        for (var cx = 0; cx < cols; cx++) {
            for (var cy = 0; cy < rangs; cy++) {
                if (hasard() < 0.45) {
                    g.fillStyle = hasard() < 0.8 ? "rgba(255,206,120,0.9)" : "rgba(160,200,255,0.8)";
                    g.fillRect(x + 10 + cx * (w - 14) / cols, y + 12 + cy * (h - 16) / rangs, 9, 11);
                }
            }
        }
    }

    function maison(g, x, sol, w, h) {
        var corps = "#0c1830";
        g.fillStyle = corps; g.fillRect(x, sol - h, w, h);
        // toit en pente
        var toit = h * 0.45;
        g.beginPath(); g.moveTo(x - 6, sol - h); g.lineTo(x + w / 2, sol - h - toit); g.lineTo(x + w + 6, sol - h); g.closePath(); g.fill();
        // neige sur le toit
        g.fillStyle = "rgba(225,235,250,0.9)";
        g.beginPath(); g.moveTo(x - 7, sol - h + 1); g.lineTo(x + w / 2, sol - h - toit - 2); g.lineTo(x + w + 7, sol - h + 1);
        g.lineTo(x + w + 2, sol - h + 5); g.lineTo(x + w / 2, sol - h - toit + 6); g.lineTo(x - 2, sol - h + 5); g.closePath(); g.fill();
        // cheminée
        if (hasard() < 0.6) { g.fillStyle = corps; g.fillRect(x + w * 0.7, sol - h - toit * 0.75, 10, toit * 0.5); }
        fenetres(g, x, sol - h, w, h);
    }

    function egliseDessin(g, x, sol) {
        var corps = "#0c1830";
        g.fillStyle = corps;
        g.fillRect(x, sol - 110, 120, 110);
        g.beginPath(); g.moveTo(x - 6, sol - 110); g.lineTo(x + 60, sol - 160); g.lineTo(x + 126, sol - 110); g.closePath(); g.fill();
        // clocher argenté, comme dans les villages du Québec
        g.fillRect(x + 45, sol - 210, 30, 100);
        var arg = g.createLinearGradient(x + 40, 0, x + 80, 0);
        arg.addColorStop(0, "#7d8fae"); arg.addColorStop(0.5, "#dfe7f3"); arg.addColorStop(1, "#6b7c9b");
        g.fillStyle = arg;
        g.beginPath(); g.moveTo(x + 42, sol - 210); g.lineTo(x + 60, sol - 300); g.lineTo(x + 78, sol - 210); g.closePath(); g.fill();
        g.fillStyle = "#dfe7f3"; g.fillRect(x + 59, sol - 318, 2, 20); g.fillRect(x + 53, sol - 311, 14, 2);
        g.fillStyle = "rgba(255,206,120,0.9)";
        g.beginPath(); g.arc(x + 60, sol - 175, 7, 0, Math.PI * 2); g.fill();
        g.fillRect(x + 18, sol - 80, 12, 26); g.fillRect(x + 90, sol - 80, 12, 26);
    }

    /* ------------------------------------------------------------------
       La neige qui tombe
       ------------------------------------------------------------------ */
    var flocons = [], vent = 0, temps = 0;
    function preparerNeige() {
        var n = Math.max(0, C.flocons || 160);
        for (var i = 0; i < n; i++) { flocons.push(nouveauFlocon(true)); }
    }
    function nouveauFlocon(partout) {
        var p = Math.random();
        return { x: Math.random() * 1.1 - 0.05, y: partout ? Math.random() : -0.02,
                 r: 0.8 + p * 2.8, v: 0.0006 + p * 0.0016, o: 0.35 + p * 0.55, ph: Math.random() * 6.28 };
    }
    var raf = window.requestAnimationFrame || window.webkitRequestAnimationFrame ||
              function (f) { return window.setTimeout(f, 33); };
    function animerNeige() {
        var c = $("neige"), g = c.getContext("2d");
        temps += 0.016;
        vent = Math.sin(temps * 0.25) * 0.0006;
        g.clearRect(0, 0, W, H);
        g.fillStyle = "#ffffff";
        for (var i = 0; i < flocons.length; i++) {
            var f = flocons[i];
            f.y += f.v; f.x += vent + Math.sin(temps + f.ph) * 0.0003;
            if (f.y > 1.02 || f.x < -0.06 || f.x > 1.06) { flocons[i] = nouveauFlocon(false); continue; }
            g.globalAlpha = f.o;
            g.beginPath(); g.arc(f.x * W, f.y * H, f.r * (H / 1080), 0, Math.PI * 2); g.fill();
        }
        g.globalAlpha = 1;
        raf(animerNeige);
    }

    /* ------------------------------------------------------------------
       Astuces qui défilent
       ------------------------------------------------------------------ */
    var astuces = (C.astuces && C.astuces.length) ? C.astuces.slice(0) : ["Bienvenue sur Belle Province RP !"];
    // on mélange pour ne pas toujours commencer par la même
    for (var m = astuces.length - 1; m > 0; m--) { var j = Math.floor(Math.random() * (m + 1)); var t = astuces[m]; astuces[m] = astuces[j]; astuces[j] = t; }
    var iAstuce = -1;
    function prochaineAstuce() {
        iAstuce = (iAstuce + 1) % astuces.length;
        var e = $("astuce");
        e.style.opacity = 0;
        window.setTimeout(function () {
            texte("astuce", astuces[iAstuce]);
            e.style.opacity = 1;
            var pts = $("points"), html = "", n = Math.min(astuces.length, 15);
            for (var k = 0; k < n; k++) { html += '<span' + (k === iAstuce % n ? ' class="actif"' : '') + '></span>'; }
            pts.innerHTML = html;
        }, 600);
    }

    /* ------------------------------------------------------------------
       Heure et météo pour l'ambiance
       ------------------------------------------------------------------ */
    function heure() {
        var d = new Date(), h = d.getHours(), mn = d.getMinutes();
        texte("heure", (h < 10 ? "0" : "") + h + ":" + (mn < 10 ? "0" : "") + mn);
    }

    /* ------------------------------------------------------------------
       Progression du chargement
       Étapes : connexion 0-8 %, Workshop 8-70 %, fichiers 70-90 %, Lua 90-100 %
       ------------------------------------------------------------------ */
    var etat = { total: 0, restant: 0, pct: 0, attente: true };

    function majBarre(pct) {
        pct = Math.max(etat.pct, Math.min(100, pct)); // la barre ne recule jamais
        etat.pct = pct;
        var b = $("barreRemplie");
        if (etat.attente) { etat.attente = false; b.className = ""; }
        b.style.width = pct.toFixed(1) + "%";
        texte("pourcent", Math.floor(pct) + " %");
    }

    var traductions = [
        [/retrieving server info/i, "Récupération des infos du serveur…", 3],
        [/sending client info/i, "Envoi de tes infos au serveur…", 5],
        [/client info sent/i, "Infos envoyées au serveur", 7],
        [/parsing game info/i, "Lecture des infos de la partie…", 8],
        [/mounting/i, "Installation des add-ons…", 68],
        [/workshop complete/i, "Workshop terminé", 70],
        [/received all lua files/i, "Tous les fichiers Lua sont reçus", 92],
        [/starting lua/i, "Démarrage du serveur RP…", 94],
        [/lua cache|loading lua|lua/i, "Chargement du Lua…", 93],
        [/precach/i, "Préchargement des modèles et des sons…", 96],
        [/sending|downloading/i, "Téléchargement…", 0]
    ];

    function statut(s) {
        s = String(s || "");
        // Workshop : « 3/12 (52.4 MB) - Loading 'Nom de l'add-on' »
        var w = s.match(/(\d+)\s*\/\s*(\d+)/);
        if (w && /workshop|loading|download|mb|kb/i.test(s)) {
            var a = parseInt(w[1], 10), b = parseInt(w[2], 10);
            if (b > 0) {
                texte("statut", "Téléchargement du Workshop : " + a + " sur " + b);
                var nom = s.match(/'([^']+)'/) || s.match(/"([^"]+)"/);
                var taille = s.match(/\(([\d.,]+\s*[KMG]B)\)/i);
                texte("fichier", nom ? "Add-on : " + nom[1] : "");
                texte("compte", taille ? taille[1].replace(".", ",").replace("MB", "Mo").replace("KB", "Ko").replace("GB", "Go") : "");
                majBarre(8 + 62 * Math.max(0, a - 1) / b);
                return;
            }
        }
        for (var i = 0; i < traductions.length; i++) {
            if (traductions[i][0].test(s)) {
                texte("statut", traductions[i][1]);
                if (/workshop complete|mounting/i.test(s)) { texte("fichier", ""); texte("compte", ""); }
                if (traductions[i][2]) { majBarre(traductions[i][2]); }
                return;
            }
        }
        texte("statut", s); // statut inconnu : on l'affiche tel quel
    }

    function majFichiers() {
        if (etat.total <= 0) { return; }
        var faits = Math.max(0, etat.total - etat.restant);
        texte("compte", faits + " fichier" + (faits > 1 ? "s" : "") + " sur " + etat.total);
        majBarre(70 + 20 * faits / etat.total);
        if (etat.restant <= 0) { texte("statut", "Fichiers du serveur reçus"); texte("fichier", ""); }
    }

    /* ------------------------------------------------------------------
       Fonctions appelées par Garry's Mod
       ------------------------------------------------------------------ */
    window.GameDetails = function (serveur, url, carte, joueursMax, steamid, mode, volume, langue) {
        texte("infoCarte", carte || "…");
        texte("infoPlaces", joueursMax ? joueursMax + " joueurs" : "…");
        if (mode) { texte("infoMode", mode === "darkrp" ? "DarkRP" : mode); }
        musique(typeof volume === "number" ? volume : 1);
        majBarre(2);
    };
    window.SetFilesTotal = function (total) { etat.total = Number(total) || 0; etat.restant = etat.total; majFichiers(); };
    window.SetFilesNeeded = function (restant) { etat.restant = Number(restant) || 0; majFichiers(); };
    window.DownloadingFile = function (nom) {
        texte("statut", "Téléchargement des fichiers du serveur…");
        texte("fichier", "Fichier : " + String(nom || "").replace(/^.*[\/\\]/, ""));
    };
    window.SetStatusChanged = function (s) { statut(s); };

    /* ------------------------------------------------------------------
       Musique (fermée de base)
       ------------------------------------------------------------------ */
    var musiqueLancee = false;
    function musique(volJoueur) {
        if (musiqueLancee || !C.musique) { return; }
        musiqueLancee = true;
        var a = $("musique");
        try {
            a.src = C.musique;
            a.volume = Math.max(0, Math.min(1, (C.volumeMusique || 0.35) * volJoueur));
            if (a.volume > 0) { a.play(); texte("musiqueIcone", "Musique en marche"); }
        } catch (e) { }
    }

    /* ------------------------------------------------------------------
       Mode démo : ouvre la page avec ?demo dans un navigateur pour voir
       à quoi ça ressemble pendant un vrai chargement.
       ------------------------------------------------------------------ */
    function demo() {
        window.GameDetails("Belle Province RP", "", "rp_belleprovince", 64, "", "darkrp", 1, "fr");
        var pas = [
            [600, function () { statut("Retrieving server info..."); }],
            [1600, function () { statut("Sending client info..."); }]
        ];
        var noms = ["GLife Rockford", "Simfphys Base", "M9K Small Arms", "M9K Assault Rifles", "KAVEN"];
        for (var k = 1; k <= 5; k++) {
            (function (k) { pas.push([1600 + k * 1300, function () { statut(k + "/5 (" + (k * 37.4).toFixed(1) + " MB) - Loading '" + noms[k - 1] + "'"); }]); })(k);
        }
        pas.push([9000, function () { statut("Workshop Complete"); }]);
        pas.push([9600, function () { window.SetFilesTotal(24); }]);
        for (var f = 1; f <= 24; f++) {
            (function (f) { pas.push([9600 + f * 220, function () { window.DownloadingFile("materials/belleprovince/fichier" + f + ".vtf"); window.SetFilesNeeded(24 - f); }]); })(f);
        }
        pas.push([15500, function () { statut("Received all Lua files we needed!"); }]);
        pas.push([16500, function () { statut("Starting Lua..."); }]);
        for (var i = 0; i < pas.length; i++) { window.setTimeout(pas[i][1], pas[i][0]); }
    }

    /* ------------------------------------------------------------------
       Départ
       ------------------------------------------------------------------ */
    texte("marqueNom", C.nomServeur || "Belle Province RP");
    texte("sousTitre", C.sousTitre || "");
    texte("ville", C.ville || "Saint-Glinglin");
    texte("discord", C.discord ? "Discord : " + C.discord : "");
    if (C.meteo !== false) {
        var tmin = (typeof C.tempMin === "number") ? C.tempMin : -26, tmax = (typeof C.tempMax === "number") ? C.tempMax : -6;
        var deg = Math.round(tmin + Math.random() * (tmax - tmin));
        texte("temp", deg + " °C à " + (C.ville || "Saint-Glinglin"));
    }
    $("barreRemplie").className = "attente";

    echelle();
    window.onresize = echelle;
    preparerNeige();
    animerNeige();
    heure(); window.setInterval(heure, 10000);
    prochaineAstuce(); window.setInterval(prochaineAstuce, Math.max(3, C.delaiAstuce || 7) * 1000);

    if (/demo/i.test(window.location.search || "")) { window.setTimeout(demo, 500); }
})();
