---
nom: "Le 84 – Studio Standard"
# Nom interne, jamais affiché sur le site : adresse – numéro de porte – type
nom_interne: "Le 84 – 1 – Studio standard"
etablissement: le-84
publie: true
ordre: 11
type: studio
reservation: directe
resume: "Studio lumineux de 18 m² avec vue sur la ville, lit double et coin cuisine, au cœur du Mans."

capacite: 2
chambres: 0
lits:
  - type: double
    nombre: 1
    piece: "Pièce principale"
salles_de_bain: 1
surface_m2: 18
etage: ""
ascenseur: false

equipements: [wifi, chauffage, ventilateur, kitchenette, refrigerateur, micro-ondes, cafetiere, bouilloire, grille-pain, tv, seche-cheveux, linge-fourni, produits-accueil, entree-privee, arrivee-autonome, menage-inclus, non-fumeur]
equipements_libres: ["Parquet", "Coin repas avec table", "Vue sur la ville"]

regles:
  animaux: sur-demande
  fumeurs: false
  fetes: false
  enfants: true
  silence_apres: "22:00"
  autres:
    - "Personne qui réserve : 21 ans minimum"
    - "Calme à respecter de 22 h à 9 h"
    - "Enterrements de vie de célibataire et fêtes interdits"
    - "Pas de lit bébé ni de lit d'appoint"

annulation:
  modele: moderee

tarifs:
  # Prix Booking par nuit : le site affiche ce prix moins la remise directe
  # (réglage « remise_directe_pct » de config/site.yml, 15 %).
  prix_nuit: 55
  # Remarque interne, jamais affichée : effacez-la quand les prix sont à jour.
  remarque: "À COMPLÉTER : prix provisoire. Saisir le prix Booking de base et celui des dates d'événements, puis effacer cette remarque."
  prix_plateforme_verifie: false
  # Ménage compris dans le prix
  frais_menage: 0
  supplement_voyageur_nuit: 0
  saisons: []
  # Grands événements du circuit (dates à vérifier ; du = première nuit,
  # au = dernière nuit). Pour chacun : enlevez le « # » devant « prix_nuit »
  # et indiquez le prix Booking pendant l'événement.
  periodes_speciales:
    - nom: "24 Heures Motos 2027"
      du: "2027-04-07"
      au: "2027-04-10"
      # prix_nuit: 110
    - nom: "Grand Prix de France moto 2027"
      du: "2027-05-13"
      au: "2027-05-15"
      # prix_nuit: 110
    - nom: "24 Heures du Mans 2027"
      du: "2027-06-05"
      au: "2027-06-13"
      # prix_nuit: 165
    - nom: "Le Mans Classic 2027"
      du: "2027-06-30"
      au: "2027-07-03"
      # prix_nuit: 110
  remises:
    semaine_pct: 0
    mois_pct: 0
  # Animaux sur demande, sans supplément
  frais_animal: 0
  # Dépôt de garantie affiché (jamais encaissé par le site)
  caution: 500

# Calendriers : plateformes réelles + réservations directes. Les LIENS iCal
# vont dans les secrets GitHub ICAL_LE_84_1_STUDIO_STANDARD_BOOKING, _AIRBNB
# et _DIRECT (docs/04), jamais ici.
calendriers:
  - nom: Booking.com
    type: booking
  - nom: Airbnb
    type: airbnb
  - nom: Réservations directes
    type: direct

liens_externes:
  airbnb: "https://www.airbnb.fr/rooms/1700246740835449905"

labels: []
mots_cles: ["studio Le Mans centre", "location studio rue Gambetta Le Mans", "studio Le Mans 24 Heures"]
numero_enregistrement: ""
# Référencement : titre et description pour Google (vides = générés automatiquement)
seo:
  titre: "Le 84 – Studio Standard, 18 m² au centre du Mans"
  description: "Studio lumineux de 18 m² avec vue sur la ville, lit double et coin cuisine, rue Gambetta au centre du Mans, tramway au pied de l'immeuble. Réservez en direct."
---

Au 84 rue Gambetta, ce studio de 18 m² réunit tout le nécessaire pour un séjour simple et confortable en plein centre du Mans, que vous veniez pour le travail, un week-end ou une course au circuit.

### L'espace

- Une pièce de vie claire avec parquet, vue sur la ville et lit double
- Un coin cuisine équipé : plaques de cuisson, réfrigérateur, micro-ondes, ustensiles, cafetière, bouilloire et grille-pain
- Une table pour vos repas et une télévision à écran plat
- Une salle d'eau privative avec douche et sèche-cheveux

Linge de lit et serviettes sont fournis, le Wi-Fi est gratuit, et le ménage est compris dans le prix.

### Le quartier

Le tramway et les bus passent au pied de l'immeuble ; commerces, cafés et restaurants sont à quelques minutes à pied.
