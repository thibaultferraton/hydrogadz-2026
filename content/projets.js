// ============================================================================
//  NOS PROJETS — page projets.html
//
//  ⚠️ On présente CE QU'ON FAIT, pas COMMENT on le fait.
//  Pas de choix de conception, pas de specs, pas de fournisseurs : le site est
//  public et lu par les équipes concurrentes. En cas de doute, on n'écrit rien.
//
//  LE JOURNAL de chaque chantier : une étape = une phrase courte, dans l'ordre.
//  Pas de dates : on dit où on en est, jamais avec quoi ni avec quels chiffres.
//  statut : "fait" | "en-cours" | "a-venir"
// ============================================================================

window.HG = window.HG || {};

HG.projets = {
  // Les trois chantiers de la saison.
  chantiers: [
    {
      numero: "01",
      titre: "La batterie",
      accroche: "Stocker l'énergie, et la gérer",
      texte:
        "Le règlement impose une quantité d'énergie embarquée limitée et identique pour tous. " +
        "Tout se joue donc sur la façon dont on la stocke, dont on la protège et dont on la " +
        "distribue pendant les trois heures d'endurance. C'est le cœur électrique du bateau.",
      photo: null, // photo à venir
      pjt: "PJT Batteries",
      journal: [
        { texte: "Bilan de la batterie de l'an dernier : trop lourde, et elle bridait le moteur.", statut: "fait" },
        { texte: "Comparaison des solutions possibles pour gagner du poids sans perdre d'énergie.", statut: "fait" },
        { texte: "Nouveau pack dimensionné et agencé en 3D.", statut: "fait" },
        { texte: "Nouvelles batteries et nouveaux composants achetés.", statut: "fait" },
        { texte: "Fabrication d'un nouveau caisson étanche pour le pack et toute l'électronique de puissance.", statut: "en-cours" },
        { texte: "Assemblage du pack et premiers essais.", statut: "a-venir" },
      ],
    },
    {
      numero: "02",
      titre: "Le cockpit et la direction",
      accroche: "La place du pilote",
      texte:
        "C'est la partie que l'on fabrique entièrement : la coque du cockpit, le poste de pilotage, " +
        "l'ergonomie et la sécurité. Le pilote doit tenir trois heures de course, voir où il va, " +
        "et pouvoir sortir vite en cas de problème. En plus du cockpit, l'équipe conçoit " +
        "un nouveau système de direction, baptisé « drosse ».",
      photo: null, // photo à venir
      pjt: "PJT Cockpit",
      journal: [
        { texte: "Relecture du règlement : objectif, un cockpit nettement plus léger.", statut: "fait" },
        { texte: "Découpe de l'arrière du cockpit : on ne garde que le nez, qui protège les jambes du pilote.", statut: "fait" },
        { texte: "Nez refabriqué en résine et nouveau volant à démontage rapide acheté.", statut: "fait" },
        { texte: "Nouvelle direction en validation, avant l'achat des cordages et des poulies.", statut: "en-cours" },
        { texte: "Montage de la direction et du poste de pilotage, puis essais de sortie du pilote.", statut: "a-venir" },
      ],
    },
    {
      numero: "03",
      titre: "La transmission",
      accroche: "Du moteur à l'eau",
      texte:
        "Transmettre la puissance du moteur jusqu'à l'hélice sans gaspiller d'énergie. " +
        "Chaque point de rendement gagné ici, c'est de la distance en plus à l'arrivée " +
        "de l'épreuve d'endurance.",
      photo: null, // photo à venir
      pjt: "PJT Transmission",
      journal: [
        { texte: "Enquête sur la casse de l'an dernier : la cause est trouvée.", statut: "fait" },
        { texte: "Nouveaux pignons choisis pour obtenir le rapport de réduction voulu et gagner en vitesse.", statut: "fait" },
        { texte: "Soutenance de mi-parcours devant l'école.", statut: "fait" },
        { texte: "Modèle 3D en validation avec les nouveaux pignons.", statut: "en-cours" },
        { texte: "Commande des pièces usinées, remontage sur le bateau et premiers essais.", statut: "a-venir" },
      ],
    },
  ],

  // Modèle 3D au format .glb, affiché en haut de la page.
  // Tant que c'est null, la vue n'apparaît pas du tout.
  // Le jour où on a la CAO : déposer le fichier dans assets/models/ puis écrire
  //   fichier: "assets/models/bateau.glb",
  modele3d: {
    fichier: null,
    apercu: "assets/photos/cockpit-hangar.webp",
    description: "Catamaran électrique Hydrogadz",
    // Si le modèle affiché n'est pas le nôtre, indiquer ici sa source et sa licence.
    credit: null,
  },
};
