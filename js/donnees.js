// Données du site de Verson : c'est ici que la chargée de communication met à jour
// l'agenda, les actualités, les associations et les horaires (sans toucher au reste du code).
// Les contenus ci-dessous sont des EXEMPLES à remplacer par les vrais.
window.VERSON = {
  mairie: {
    nom: "Mairie de Verson",
    adresse: "29 rue de l'Église, 14790 Verson",
    tel: "02 31 71 22 00",
    telLien: "+33231712200",
    email: "accueil@ville-verson.fr",
    itineraire: "https://www.google.com/maps/dir/?api=1&destination=Mairie+de+Verson+14790",
    // jour (0 = dimanche … 6 = samedi) : créneaux [ouverture, fermeture] en heures décimales
    horaires: {
      1: [[9, 12], [14, 17.5]],
      2: [[9, 12], [14, 17.5]],
      3: [[9, 12], [14, 17.5]],
      4: [[9, 12], [14, 17.5]],
      5: [[9, 12], [14, 17.5]]
    }
  },

  // Thèmes : une couleur chacun (voir --t1 … --t5 dans css/charte.css)
  themes: {
    "Fête": "var(--bleu)", "Culture": "var(--corail)", "Mairie": "var(--lagon)", "Sport": "var(--rose)",
    "Associations": "var(--marine)", "Famille": "var(--lagon)", "Nature": "var(--lagon)",
    "Travaux": "var(--corail)", "Jeunesse": "var(--rose)", "Solidarité": "var(--marine)"
  },

  // Agenda : date au format AAAA-MM-JJ
  // Repris du fichier AGENDA.xlsx fourni par la mairie (décembre 2026 à juin 2027).
  // Réservations bibliothèque : 02 31 26 44 80 · CCAS et mairie : 02 31 71 22 00
  evenements: [
    { date: "2026-12-19", titre: "Ma ville propre, j'y participe : éco-balade", lieu: "Parking de la mairie", theme: "Nature", heure: "10h30",
      texte: "Une balade pour ramasser les déchets ensemble dans les rues de Verson." },
    { date: "2027-01-02", titre: "Inscription des nouveaux élèves", lieu: "Mairie", theme: "Famille", heure: "jusqu'au 30 avril",
      texte: "Inscription des nouveaux élèves à l'école maternelle ou élémentaire auprès de la mairie. Plus d'infos : 02 31 71 22 00." },
    { date: "2027-01-05", titre: "Atelier partagé : regards croisés sur l'actualité", lieu: "Espace Senghor", theme: "Culture", heure: "14h - 15h30",
      texte: "Tous les 15 jours. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-01-08", titre: "Atelier partagé : entraide numérique", lieu: "Espace Senghor", theme: "Solidarité", heure: "chaque vendredi, 15h-17h",
      texte: "Jérôme vous aide à résoudre vos problèmes numériques. Chaque vendredi de 15h à 17h." },
    { date: "2027-01-08", titre: "Cérémonie des vœux", lieu: "Salle des Trois Ormes", theme: "Mairie", heure: "13h30",
      texte: "Vœux à la population, aux associations et aux entreprises." },
    { date: "2027-01-14", titre: "Club de l'amitié : reprise et galette des rois", lieu: "Verson", theme: "Associations",
      texte: "Reprise des activités du Club de l'amitié autour de la galette des rois." },
    { date: "2027-01-16", titre: "Ma ville propre, j'y participe : éco-balade", lieu: "Rue Exupère-Louis Dubosq", theme: "Nature", heure: "10h30",
      texte: "Rendez-vous rue Exupère-Louis Dubosq pour ramasser les déchets ensemble." },
    { date: "2027-01-16", titre: "Atelier partagé : initiation aux jeux stratégiques", lieu: "Espace Senghor", theme: "Culture", heure: "15h",
      texte: "Avec Cyril. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-01-17", titre: "Galette des rois du Jumelage de l'Odon", lieu: "Salle polyvalente de Tourville-sur-Odon", theme: "Associations", heure: "16h",
      texte: "Le Jumelage de l'Odon partage la galette des rois." },
    { date: "2027-01-19", titre: "Atelier partagé : regards croisés sur l'actualité", lieu: "Espace Senghor", theme: "Culture", heure: "14h - 15h30",
      texte: "Tous les 15 jours. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-01-21", titre: "Formation : accompagner un proche atteint d'Alzheimer", lieu: "Verson", theme: "Solidarité", heure: "jusqu'au 22 avril",
      texte: "Une formation pour mieux accompagner un proche atteint de la maladie d'Alzheimer, du 21 janvier au 22 avril." },
    { date: "2027-01-22", titre: "Nuits de la lecture : spectacle Contamino", lieu: "Espace Senghor", theme: "Famille", heure: "18h30",
      texte: "Dès 6 ans. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-01-23", titre: "Nuits de la lecture : Bébés lecteurs", lieu: "Espace Senghor", theme: "Famille", heure: "10h30",
      texte: "Pour les 0 à 3 ans. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-01-23", titre: "Nuits de la lecture : lectures pour les 4 ans et plus", lieu: "Espace Senghor", theme: "Famille", heure: "15h30",
      texte: "Animée par les bénévoles de Lire et faire lire. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-01-23", titre: "Nuits de la lecture : finale des Petits champions de la lecture", lieu: "Espace Senghor", theme: "Culture", heure: "18h30",
      texte: "La grande finale des Petits champions de la lecture, suivie d'un goûter." },
    { date: "2027-01-31", titre: "Repas des aînés", lieu: "Salle des Trois Ormes", theme: "Solidarité", heure: "12h30",
      texte: "Le repas offert aux aînés de Verson." },
    { date: "2027-02-02", titre: "Atelier partagé : regards croisés sur l'actualité", lieu: "Espace Senghor", theme: "Culture", heure: "14h - 15h30",
      texte: "Tous les 15 jours. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-02-08", titre: "Don du sang", lieu: "Salle des Trois Ormes", theme: "Solidarité", heure: "16h - 19h30",
      texte: "Prenez rendez-vous sur le site de l'EFS." },
    { date: "2027-02-11", titre: "Assemblée générale du Club de l'amitié", lieu: "Verson", theme: "Associations",
      texte: "Assemblée générale annuelle du Club de l'amitié." },
    { date: "2027-02-16", titre: "Atelier partagé : regards croisés sur l'actualité", lieu: "Espace Senghor", theme: "Culture", heure: "14h - 15h30",
      texte: "Tous les 15 jours. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-02-20", titre: "Ma ville propre, j'y participe : éco-balade", lieu: "Rue du Hameau Foulon", theme: "Nature", heure: "10h30",
      texte: "Rendez-vous rue du Hameau Foulon pour ramasser les déchets ensemble." },
    { date: "2027-02-28", titre: "Super loto de l'UCIA de l'Odon", lieu: "Salle des Trois Ormes", theme: "Associations",
      texte: "Super loto organisé par l'UCIA de l'Odon." },
    { date: "2027-03-01", titre: "Visite de la maison Senghor", lieu: "Maison Senghor", theme: "Culture", heure: "au cours du mois",
      texte: "Visites de la maison Senghor dans le cadre du mois de la Francophonie." },
    { date: "2027-03-09", titre: "Ateliers « Équilibre et habitat »", lieu: "Verson", theme: "Solidarité", heure: "les mardis, jusqu'au 6 avril",
      texte: "6 séances de 2 heures, sur inscription auprès du CCAS : 02 31 71 22 00." },
    { date: "2027-03-12", titre: "Soirée Latitudes", lieu: "Espace Senghor", theme: "Culture", heure: "19h",
      texte: "Animée par Bernard Magnier avec Georges Lory et Emma Doude van Troostwijk, dans le cadre du mois de la Francophonie." },
    { date: "2027-03-13", titre: "Soirée poule au pot du Club de l'amitié", lieu: "Verson", theme: "Associations", heure: "20h",
      texte: "Soirée organisée par le Club de l'amitié." },
    { date: "2027-03-17", titre: "Allons-y ensemble : « J'adore » au Sablier", lieu: "Le Sablier, Ifs", theme: "Culture", heure: "19h30",
      texte: "Sortie au spectacle en groupe." },
    { date: "2027-03-20", titre: "Concours de belote du Club de l'amitié", lieu: "Verson", theme: "Associations",
      texte: "Concours organisé par le Club de l'amitié." },
    { date: "2027-03-24", titre: "Allons-y ensemble : « Hyperboles »", lieu: "Comédie de Caen, théâtre d'Hérouville", theme: "Culture", heure: "20h",
      texte: "Sortie au spectacle en groupe." },
    { date: "2027-03-26", titre: "Spectacle « Démodé »", lieu: "Espace Senghor", theme: "Culture", heure: "19h",
      texte: "Dans le cadre du mois de la Francophonie. Sur réservation auprès de la bibliothèque : 02 31 26 44 80." },
    { date: "2027-03-27", titre: "Ma ville propre, j'y participe : éco-balade", lieu: "Rue Jeanne d'Arc (entrée de l'écoquartier Saint-Martin)", theme: "Nature", heure: "10h30",
      texte: "Rendez-vous rue Jeanne d'Arc, à l'entrée de l'écoquartier Saint-Martin, à côté du cimetière." },
    { date: "2027-04-18", titre: "Élection présidentielle : premier tour", lieu: "Bureaux de vote de Verson", theme: "Mairie",
      texte: "Premier tour de l'élection présidentielle." },
    { date: "2027-04-24", titre: "Ma ville propre, j'y participe : éco-balade", lieu: "Parking de la salle des Trois Ormes", theme: "Nature", heure: "10h30",
      texte: "Rendez-vous au parking de la salle des Trois Ormes pour ramasser les déchets ensemble." },
    { date: "2027-05-02", titre: "Élection présidentielle : second tour", lieu: "Bureaux de vote de Verson", theme: "Mairie",
      texte: "Second tour de l'élection présidentielle." },
    { date: "2027-05-06", fin: "2027-05-09", titre: "Le Jumelage de l'Odon accueille Hambühren", lieu: "Verson", theme: "Associations",
      texte: "Le Jumelage de l'Odon accueille ses amis du jumelage de Hambühren." },
    { date: "2027-05-10", titre: "Don du sang", lieu: "Salle des Trois Ormes", theme: "Solidarité", heure: "16h - 19h30",
      texte: "Prenez rendez-vous sur le site de l'EFS." },
    { date: "2027-05-21", fin: "2027-05-23", titre: "Fête de la Saint-Germain", lieu: "Verson", theme: "Fête",
      texte: "La fête de la Saint-Germain, trois jours de fête à Verson." },
    { date: "2027-05-22", titre: "Les boucles de l'Odon", lieu: "Verson", theme: "Sport",
      texte: "Circuits vélo dans le cadre de Mai à vélo, avec les Cyclos de l'Odon." },
    { date: "2027-05-22", titre: "Ma ville propre, j'y participe : éco-balade", lieu: "Parking du marché, allée de l'Amitié", theme: "Nature", heure: "10h30",
      texte: "Rendez-vous au parking du marché, allée de l'Amitié." },
    { date: "2027-06-26", titre: "Gala d'Evi Danse Jazz", lieu: "Le Cargö, Caen", theme: "Culture",
      texte: "Gala des danseurs d'Evi Danse Jazz." },
    { date: "2027-06-26", titre: "Ma ville propre, j'y participe : éco-balade", lieu: "Rue des Chardonnerets", theme: "Nature", heure: "10h30",
      texte: "Rendez-vous rue des Chardonnerets pour ramasser les déchets ensemble." }
  ],

  actus: [
    { id: "parc", photo: "parc-neige.jpg", legende: "Verson sous la neige", theme: "Nature", date: "2026-12-12", titre: "Le parc s'agrandit : 2 hectares de prairie en plus",
      chapo: "La ville a acquis la prairie qui borde le parc de la mairie. Elle sera aménagée en prairie fleurie et en verger partagé.",
      texte: ["Les travaux commenceront au printemps : plantation de 40 arbres fruitiers, création d'un cheminement doux et installation de bancs.", "Les habitants sont invités à donner leur avis sur l'aménagement lors d'une réunion publique le 22 janvier à 18h30 en mairie."] },
    { id: "eglise", photo: "eglise-saint-germain.jpg", legende: "l'église Saint-Germain", theme: "Travaux", date: "2026-12-10", titre: "Rue de l'Église : travaux du 5 au 16 janvier",
      chapo: "Renouvellement des réseaux d'eau potable : la circulation sera alternée.",
      texte: ["Les travaux auront lieu de 8h à 17h en semaine. L'accès aux commerces et à la mairie restera possible à pied.", "Le stationnement sera interdit entre le numéro 10 et le numéro 40 pendant toute la durée du chantier."] },
    { id: "cmj", photo: "ecole-elementaire.jpg", legende: "l'école élémentaire", theme: "Jeunesse", date: "2026-12-08", titre: "Le Conseil municipal des jeunes élus",
      chapo: "15 jeunes Versonnais de 10 à 15 ans ont été élus pour deux ans.",
      texte: ["Leurs premiers projets : un skatepark rénové, une journée de nettoyage de l'Odon et une boîte à idées dans les écoles."] },
    { id: "colis", theme: "Solidarité", date: "2026-12-03", titre: "Colis des aînés : distribution le 18 décembre",
      chapo: "Les personnes de plus de 75 ans inscrites recevront leur colis de fin d'année.",
      texte: ["La distribution a lieu à la salle polyvalente de 10h à 12h. Une livraison à domicile est possible sur demande au CCAS."] },
    { id: "senghor", photo: "concert-parc-betteville.jpg", legende: "concert au parc de Betteville", theme: "Culture", date: "2026-11-28", titre: "Espace Senghor : la saison 2027 dévoilée",
      chapo: "Théâtre, concerts, cinéma et expositions : 24 rendez-vous de janvier à juin.",
      texte: ["La billetterie ouvre le 5 janvier en ligne et à l'accueil de l'Espace Senghor."] },
    { id: "velo", photo: "bords-odon.jpg", legende: "les bords de l'Odon", theme: "Nature", date: "2026-11-20", titre: "Une piste cyclable jusqu'à Caen en 2027",
      chapo: "La liaison douce le long de la route de Caen sera terminée à l'été.",
      texte: ["3,2 km de piste séparée de la route, éclairée et reliée au réseau de Caen la mer."] }
  ],

  associations: [
    { nom: "Badminton Club Versonnais", cat: "Sport", lieu: "Gymnase · mardi et jeudi" },
    { nom: "Atelier théâtre", cat: "Culture et loisirs", lieu: "Espace Senghor · mercredi" },
    { nom: "Comité de jumelage", cat: "Autres", lieu: "Salle polyvalente" },
    { nom: "US Verson Football", cat: "Sport", lieu: "Stade · mercredi et samedi" },
    { nom: "Les Amis de l'Odon", cat: "Nature", lieu: "Parc de la mairie · 1er samedi du mois" },
    { nom: "Club des aînés", cat: "Solidarité", lieu: "Salle des fêtes · jeudi après-midi" },
    { nom: "École de musique", cat: "Culture et loisirs", lieu: "Espace Senghor · tous les jours" },
    { nom: "Tennis Club de Verson", cat: "Sport", lieu: "Tennis couverts · tous les jours" },
    { nom: "Association des parents d'élèves", cat: "Autres", lieu: "Écoles de Verson" }
  ],

  // Pages créées depuis l'administration (admin/) : affichées par page.html?id=… et ajoutées au menu de leur rubrique
  pages: [],

  equipements: [
    { nom: "City stade", lieu: "Rue des Sports", x: 16, y: 26 },
    { nom: "Skatepark", lieu: "Près du gymnase", x: 26, y: 52 },
    { nom: "Tennis (salle et extérieur)", lieu: "Complexe sportif", x: 60, y: 40 },
    { nom: "3 terrains synthétiques", lieu: "Stade municipal", x: 82, y: 76 },
    { nom: "Escalade", lieu: "Gymnase municipal", x: 40, y: 78 },
    { nom: "Tir à l'arc", lieu: "Bord de l'Odon", x: 72, y: 16 }
  ]
};
