---
nom: "Le 47"
# Nom interne, jamais affiché sur le site : adresse – nom – type
nom_interne: "Le 47 – Sagebien"
etablissement: le-47
publie: true
ordre: 20
type: studio
reservation: directe
resume: "Studio cosy de 15 m² avec lit double, coin bureau et kitchenette, à 5 minutes à pied de la gare et à deux pas d'un parc."

capacite: 2
chambres: 0
lits:
  - type: double
    nombre: 1
    piece: "Pièce principale"
salles_de_bain: 1
surface_m2: 15
etage: "2"
ascenseur: false

equipements: [wifi, chauffage, kitchenette, refrigerateur, micro-ondes, cafetiere, bouilloire, tv, bureau, linge-fourni, produits-accueil, rideaux-occultants, entree-privee, parking-rue, arrivee-autonome, bagagerie, menage-inclus, non-fumeur, detecteur-fumee]
equipements_libres: ["Plaque de cuisson", "Machine à expresso et café offert", "Table pour deux", "Vaisselle et ustensiles de cuisine"]

regles:
  animaux: non
  fumeurs: false
  fetes: false
  enfants: true
  silence_apres: "22:00"
  autres:
    - "Calme à respecter de 22 h à 8 h"
    - "Enterrements de vie de célibataire et fêtes interdits"

annulation:
  modele: moderee

tarifs:
  # Prix Booking par nuit : le site affiche ce prix moins la remise directe
  # (réglage « remise_directe_pct » de config/site.yml, 15 %).
  prix_nuit: 45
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
      # prix_nuit: 90
    - nom: "Grand Prix de France moto 2027"
      du: "2027-05-13"
      au: "2027-05-15"
      # prix_nuit: 90
    - nom: "24 Heures du Mans 2027"
      du: "2027-06-05"
      au: "2027-06-13"
      # prix_nuit: 135
    - nom: "Le Mans Classic 2027"
      du: "2027-06-30"
      au: "2027-07-03"
      # prix_nuit: 90
  remises:
    semaine_pct: 0
    mois_pct: 0
  frais_animal: 0
  # Dépôt de garantie affiché (jamais encaissé par le site)
  caution: 300

# Calendriers : plateformes réelles + réservations directes. Les LIENS iCal
# vont dans les secrets GitHub ICAL_LE_47_SAGEBIEN_STUDIO_BOOKING, _AIRBNB
# et _DIRECT (docs/04), jamais ici.
calendriers:
  - nom: Airbnb
    type: airbnb
  - nom: Booking.com
    type: booking
  - nom: Réservations directes
    type: direct

liens_externes:
  airbnb: "https://www.airbnb.fr/rooms/1813116619201748725"

labels: ["Près de la gare"]
mots_cles: ["studio Le Mans gare", "location pas cher Le Mans", "studio Le Mans parc du Gué-de-Maulny"]
numero_enregistrement: ""
# Référencement : titre et description pour Google (vides = générés automatiquement)
seo:
  titre: "Le 47 – Studio à 5 min de la gare du Mans"
  description: "Studio cosy de 15 m² avec lit double, coin bureau et kitchenette, à 500 m de la gare du Mans et à deux pas du parc du Gué-de-Maulny. Réservez en direct."
---

Le 47 est un petit cocon pensé pour séjourner au Mans à petit prix, sans renoncer au confort. Le studio se trouve au 2e étage d'un immeuble calme, dans un quartier résidentiel tout proche de la gare et du parc du Gué-de-Maulny.

### L'espace

- Un vrai lit double, des rideaux occultants pour bien dormir et une télévision
- Un coin bureau, pratique pour travailler ou préparer vos sorties
- Une table pour deux et une kitchenette avec plaque de cuisson, micro-ondes, réfrigérateur, bouilloire et machine à expresso
- Une salle d'eau privative avec WC

Linge de lit, serviettes et produits d'accueil sont fournis, le Wi-Fi est inclus et le ménage est compris dans le prix.

### Arrivée et accès

L'arrivée est autonome grâce à une boîte à clés sécurisée : vous arrivez à votre rythme. Le studio est au 2e étage, accessible par l'escalier uniquement.

### Le quartier

La gare est à 500 m, soit 5 à 7 minutes à pied, avec le tramway et les bus pour rejoindre le centre-ville ou le circuit des 24 Heures. Le parc du Gué-de-Maulny est à deux minutes, des commerces sont accessibles à proximité et le stationnement est gratuit dans les rues voisines.
