# Rapport de Reconstitution Historique et d'Audit Éditorial — Groupe Sapiens International

## 1. Diagnostic initial du domaine et de l'infrastructure

| Élément | Constat vérifié | Détails |
|---|---|---|
| **Domaine** | `groupesapiens.com` (IP `50.87.140.170`) | CNAME `www.groupesapiens.com` → `groupesapiens.com` |
| **HTTP / HTTPS** | `403 Forbidden` (Apache) | Toutes les variantes (`http://`, `https://`, `www`) retournent `403 Forbidden` |
| **robots.txt / sitemap** | Inaccessibles en direct (`403` / `406`) | Anciens `robots.txt` récupérés sur Wayback (2014 : `Disallow: /` ; 2022 : `Disallow: /images/`) |
| **Dépôt GitHub** | `ingridd-ui/groupesapiens` | Dépôt vide (`404` sur `/contents`), accès actuel `francisyaro` en **lecture seule** (`pull: true`, `push: false`) |
| **Équipe Vercel** | `https://vercel.com/ingridd` | Compte CLI actuel (`dsomeehslynx-5982`) rattaché à `ehs-lynx-afrik`, **sans accès à `ingridd`** |

---

## 2. Exploration de la Wayback Machine (CDX)

L'index CDX pour `groupesapiens.com/*` (`matchType=domain`) a retourné **1 003 captures** entre **2013 et 2025**, dont **171 captures en statut `200`** réparties sur **70 URL uniques normalisées**.

### Périodes historiques identifiées
1. **Période 2012–2013 (Site Joomla!®)** :
   - Captures 2013 (`accueil__20130629045020.html`, article Kiaka `20130621073216`).
   - Contenu : Actualités minières (Kiaka / Volta Resources Inc., Mana, Bagrépôle, Konkera, Ampella, Afrique du Sud), partenaires 2012 (*Al Rajhi Saudi Group*, *SEMAFO Energie*, *PINSAPO GOLD S.A.*).
   - Copyright affiché : `© 2012 GROUPE SAPIENS INTERNATIONAL tous droits réservés`.
2. **Période 2014–2022 (Site PHP modulaire)** :
   - Pages principales : `/`, `/qui-sommes-nous.php`, `/vision-et-mission.php`, `/expertise-et-services.php`, `/principes-et-standards.php`, `/ilsnousfontconfiance.php`, `/contact.php`.
   - Particularité technique identifiée : les captures 2014–2018 réutilisaient un gabarit HTML/CSS issu d'un ancien site EDF (`&copy; EDF 2010`, menus latéraux EDF). Ce boilerplate technique a été **strictement filtré** lors de l'extraction.
   - En 2020–2022, le menu a évolué pour intégrer `Ils nous font confiance` (`ilsnousfontconfiance.php`) avec des références de projets concrètes au Burkina Faso (`OREZONE`, `SEMAFO`, `WINDIGA ENERGIE`, `ENDEAVOUR MINING`, `Gouvernement du BURKINA FASO`).
   - 7 guides PDF de standards internationaux ont été archivés en avril 2016 dans `/fichiers/`.
3. **Période 2024–2025** :
   - Capture `/` d'août 2024 vide (`0` octet).

---

## 3. Audit éditorial (Catégories A, B, C, D)

### Catégorie A — Contenu actuel confirmé (à valider avant mise en production)
- **Identité** : Groupe Sapiens International, basé au Burkina Faso avec des activités dans la sous-région ouest-africaine. Devise issue du logo : *« Autre Vision du monde »* ; devise de pied de page : *« Ensemble relevons le défi ! »*.
- **Équipe pluridisciplinaire** (`qui-sommes-nous.php`) : Ingénieurs des mines (environnement et ingénierie minière), géologues, géophysiciens, techniciens, ingénieurs en génie civil, sociologues, ingénieurs du développement rural et logisticiens.
- **Vision & Mission** (`vision-et-mission.php`) : Concilier exploitation des ressources naturelles / grands projets de développement et amélioration des conditions de vie des acteurs et développement durable (*« Favoriser un environnement gagnant entre les acteurs »*).
- **Domaines d'intervention** (`expertise-et-services.php`) :
  1. Mine (Géophysique, Géochimie, Géotechnique, Exploration géologique)
  2. Grands projets de développement (EIES pour barrages, irrigation à grande échelle, routes)
  3. Développement durable (Études, plans de développement intégré, suivi-évaluation, recherches)
  4. Renforcement des capacités (Formations des employés, renforcement des capacités communautaires)
  5. Logistique minière (Transport de matériel minier, location d'engins lourds, transport du personnel)
  6. Plaidoyer
  7. Management de la qualité & normes (ISO 14001, ISO 9000, ISO 26000, OHSAS ; standards SFI/IFC, Principes de l'Équateur, ICMM/AMC, Principes Volontaires, Processus de Kimberley, E3 Plus, Principes OCDE)
  8. Équipements de protection individuelle (EPI) et sécurité collective
- **Publications & Ressources** (`principes-et-standards.php` + 7 PDF intacts dans `medias/documents/`).

### Catégorie B — Contenu historique vérifié (présenté avec datation / contexte d'archive)
- **Références clients / projets** (`ilsnousfontconfiance.php`, archive 2022) : OREZONE (réinstallation SFI, relocalisation des tombes, PEPP, PRMS), SEMAFO (EIES/PAR Fofina, Superpit, Sio ; PSR aérodromes Boungou et Mana), WINDIGA ENERGIE (EIES/PSR projet solaire de Mana selon SFI & BAD), ENDEAVOUR MINING (suivi environnemental mine de Houndé, barrage minier, parc à résidus), Gouvernement du Burkina Faso.
- **Partenaires historiques 2012** (archive Joomla 2013) : Al Rajhi Saudi Group, SEMAFO Energie, PINSAPO GOLD S.A.
- **Article d'archive 2012** : *« Gisement d'or de Kiaka : Un nouvel espoir pour le Burkina »* (Armel Ilboudo, 27 janvier 2012).

### Catégorie C — Contenu nécessitant une actualisation
- **Coordonnées (archive 2015)** : `01 BP 15 55 OUAGADOUGOU 01 BURKINA FASO WEST - AFRICA`, `info@groupesapiens.com`, `(+226) 72 85 00 03 / 70 24 77 12`. Ces coordonnées sont affichées à titre indicatif/historique dans l'attente d'une confirmation écrite de la direction.

### Catégorie D — Contenu introuvable ou manquant (documenté dans `contenus-manquants.csv`)
- *Message du Directeur Exécutif* (non capturé)
- *Travailler avec nous* (non capturé)
- Textes complets des brèves 2011–2012 autres que Kiaka
- Fichier source vectoriel officiel du logo (le `logopng.png` archivé fait 20,9 Ko ; un SVG fidèle de présentation peut être utilisé sous réserve de validation graphique)
- Photographies récentes d'équipes et de missions terrain

---

## 4. Règle de non-confusion d'identité
Aucune donnée provenant de `groupe-sapiens.com` (homonyme distinct) n'a été importée. Toutes les données proviennent exclusivement des captures de `groupesapiens.com` et du logo transmis par l'utilisateur.
