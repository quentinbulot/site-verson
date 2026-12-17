// Arborescence du site de Verson : c'est le SEUL fichier à modifier pour changer le menu,
// le pied de page « plan du site » et la recherche.
// Les liens partent de la racine du site (le script ajoute « ../ » tout seul dans les sous-dossiers).
// Chaque rubrique : titre, lien, icone, couleur et ses pages. mots : termes en plus pour la recherche.
window.ARBO = {
  acces: [
    { titre: "Agenda", lien: "agenda.html", icone: "cal" },
    { titre: "Actualité", lien: "kiosque.html", icone: "journal" },
    { titre: "Payer en ligne", lien: "https://portail.aiga.fr", externe: true, icone: "carte" }
  ],
  rubriques: [
    {
      titre: "Je fais une démarche", lien: "demarches/index.html", icone: "doc", couleur: "var(--bleu)",
      pages: [
        { titre: "État civil et papiers", lien: "demarches/etat-civil.html", mots: "carte d'identité passeport naissance mariage décès pacs acte recensement" },
        { titre: "École, cantine et périscolaire", lien: "demarches/ecole-periscolaire.html", mots: "menus cantine garderie centre de loisirs" },
        { titre: "Inscription scolaire", lien: "demarches/inscription-scolaire.html", mots: "école inscrire enfant maternelle élémentaire" },
        { titre: "Urbanisme et travaux", lien: "demarches/urbanisme.html", mots: "permis de construire déclaration préalable plu cadastre" },
        { titre: "Réserver une salle", lien: "demarches/reserver-une-salle.html", mots: "location salle polyvalente fête" },
        { titre: "Aides et solidarité", lien: "demarches/aides-solidarite.html", mots: "ccas social aînés logement" },
        { titre: "Sécurité et urgences", lien: "demarches/securite-urgences.html", mots: "police pompiers numéros signaler" }
      ]
    },
    {
      titre: "Je vis à Verson", lien: "vivre/index.html", icone: "maison", couleur: "var(--lagon)",
      pages: [
        { titre: "Enfance et jeunesse", lien: "vivre/enfance-jeunesse.html", mots: "crèche assistante maternelle conseil municipal des jeunes" },
        { titre: "Nature et environnement", lien: "vivre/nature-environnement.html", mots: "odon parc déchets tri collecte" },
        { titre: "Se déplacer", lien: "vivre/se-deplacer.html", mots: "bus twisto vélo piste cyclable" },
        { titre: "Commerces et entreprises", lien: "vivre/commerces-entreprises.html", mots: "marché emploi" },
        { titre: "Nouveaux habitants", lien: "vivre/nouveaux-habitants.html", mots: "emménager bienvenue" }
      ]
    },
    {
      titre: "Je sors, je bouge", lien: "sortir/index.html", icone: "sortie", couleur: "var(--corail)",
      pages: [
        { titre: "Agenda", lien: "agenda.html", mots: "événements sortie" },
        { titre: "Culture et Espace Senghor", lien: "sortir/culture-espace-senghor.html", mots: "théâtre concert cinéma bibliothèque médiathèque" },
        { titre: "Sport et loisirs", lien: "sortir/sport-loisirs.html", mots: "gymnase stade équipements" },
        { titre: "Associations", lien: "sortir/associations.html", mots: "club" },
        { titre: "Patrimoine et histoire", lien: "sortir/patrimoine-histoire.html", mots: "senghor église" }
      ]
    },
    {
      titre: "Ma mairie", lien: "mairie/index.html", icone: "mairie", couleur: "var(--marine)",
      pages: [
        { titre: "Horaires et contact", lien: "mairie/horaires-contact.html", mots: "adresse téléphone ouverture" },
        { titre: "Les élus", lien: "mairie/elus.html", mots: "maire adjoints" },
        { titre: "Conseil municipal", lien: "mairie/conseil-municipal.html", mots: "délibérations compte rendu séance" },
        { titre: "Projets et travaux", lien: "mairie/projets-travaux.html", mots: "chantier budget" }
      ]
    },
    {
      titre: "Actus et publications", lien: "actus/index.html", icone: "journal", couleur: "var(--rose)",
      pages: [
        { titre: "Actualités", lien: "actus/actualites.html", mots: "infos nouvelles" },
        { titre: "Actualité : Reflets, Le Mensuel", lien: "kiosque.html", mots: "journal magazine bulletin" },
        { titre: "Restez informés", lien: "actus/rester-informe.html", mots: "newsletter facebook whatsapp alerte" },
        { titre: "Photos et vidéos", lien: "actus/photos-videos.html", mots: "galerie" }
      ]
    }
  ]
};
