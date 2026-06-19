# ProgWeb1 — Révision

Site de révision complet pour le module **Programmation Web 1** (FSR Rabat) :
résumés des 4 chapitres, cartes mentales, tableaux comparatifs, priorités
d'examen, quiz de 100 questions, corrections des 5 TD, et fiche
ultra-condensée A4. Tout le contenu est imprimable.

## Structure

```
.
├── index.html              # Page d'accueil
├── css/main.css            # Design system complet (couleurs, typo, print)
├── js/layout.js            # Sidebar / navigation partagée
├── js/quiz.js               # Moteur du quiz interactif
├── data/quiz.json          # 100 questions (filtrable par chapitre)
├── pages/
│   ├── resume-ch1.html ... resume-ch4.html   # Résumés de chapitre
│   ├── resume-global.html                     # Synthèse du module
│   ├── mindmap.html                           # Carte mentale SVG
│   ├── tableaux.html                          # Tableaux comparatifs
│   ├── priorites.html                         # Infographie de priorité
│   ├── fiche-condensee.html                   # Fiche A4 ultra-condensée
│   ├── quiz.html                              # Quiz 100 questions
│   ├── td1.html ... td5.html                  # Corrections de TD
│   └── examens.html                           # Annales (en attente)
├── vercel.json
└── package.json
```

Aucune étape de build n'est nécessaire — HTML/CSS/JS statique pur.

## Déployer sur Vercel

### Option A — via l'interface web (le plus simple)
1. Va sur [vercel.com/new](https://vercel.com/new).
2. Choisis **"Deploy without Git"** / glisse-dépose ce dossier entier.
3. Vercel détecte un projet statique automatiquement (`vercel.json` inclus) — clique **Deploy**.

### Option B — via Git (recommandé pour mises à jour faciles)
```bash
cd progweb1-revision
git init
git add .
git commit -m "Site de révision Programmation Web 1"
# Crée un repo sur GitHub puis :
git remote add origin <URL_DE_TON_REPO>
git push -u origin main
```
Puis sur [vercel.com/new](https://vercel.com/new), importe ce repo GitHub — déploiement automatique à chaque push.

### Option C — via Vercel CLI
```bash
npm install -g vercel
cd progweb1-revision
vercel --prod
```

## Impression

Chaque page de résumé, le quiz, la fiche condensée et les corrections de TD
ont un bouton **🖨️ Imprimer** qui déclenche la mise en page d'impression
(noir sur blanc, A4). La fiche condensée est optimisée pour l'impression en
**orientation Paysage**.

## Compléter les annales d'examen

Les fichiers `Rattrapage2024.pdf`, `Prog C2.pdf` et `Normale2024.pdf`
mentionnés n'étaient pas présents au moment de la création du site.
Dépose-les dans une conversation avec Claude pour générer leur correction
et l'ajouter à `pages/examens.html`.
