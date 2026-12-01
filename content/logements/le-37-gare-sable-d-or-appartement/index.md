---
nom: "Le 37 Gare"
# Nom interne, jamais affiché sur le site : adresse – nom – type
nom_interne: "Le 37 Gare – Sable d'or"
etablissement: le-37-gare
publie: true
ordre: 30
type: appartement
reservation: directe
resume: "Appartement lumineux de 66 m² au 5e étage avec ascenseur : deux chambres modulables, parking privé et gare à 10 minutes à pied."

# 4 voyageurs dans les lits, jusqu'à 6 avec le canapé-lit du salon (sur demande, sans supplément)
capacite: 6
chambres: 2
lits:
  - type: simple
    nombre: 2
    piece: "Chambre 1 (2 × 80 cm, rapprochables en 160 cm)"
  - type: simple
    nombre: 2
    piece: "Chambre 2 (2 × 90 cm, rapprochables en 180 cm)"
  - type: canape-lit
    nombre: 1
    piece: "Salon, couchage d'appoint sur demande"
salles_de_bain: 1
surface_m2: 66
etage: "5"
ascenseur: true

equipements: [wifi, chauffage, cuisine-equipee, refrigerateur, four, micro-ondes, cafetiere, bouilloire, grille-pain, table-a-manger, lave-linge, etendoir, linge-fourni, produits-accueil, seche-cheveux, baignoire, streaming, console-jeux, rideaux-occultants, vue-jardin, protections-fenetres, ascenseur, parking, arrivee-autonome, bagagerie, non-fumeur, detecteur-fumee]
equipements_libres: ["Plaques de cuisson", "Vaisselle, couverts et verres à vin", "Café offert", "Cintres et rangements pour les vêtements", "Séjours de longue durée possibles"]

regles:
  animaux: non
  fumeurs: false
  fetes: false
  enfants: true
  silence_apres: "21:00"
  autres:
    - "Calme à respecter de 21 h à 9 h"
    - "Logement non-fumeur, cigarette électronique comprise"

annulation:
  modele: moderee

tarifs:
  # Prix plateforme par nuit : le site affiche ce prix moins la remise directe
  # (réglage « remise_directe_pct » de config/site.yml).
  prix_nuit: 70
  # Remarque interne, jamais affichée : effacez-la quand les prix sont à jour.
  remarque: "À COMPLÉTER : prix provisoire. Saisir le prix plateforme de base, celui des dates d'événements et les frais de ménage éventuels, puis effacer cette remarque."
  prix_plateforme_verifie: false
  frais_menage: 0
  # 4 voyageurs compris ; le 5e et le 6e (canapé-lit) sans supplément.
  # Pour un supplément plus tard : indiquez le montant par voyageur et par nuit.
  voyageurs_inclus: 4
  supplement_voyageur_nuit: 0
  saisons: []
  # Grands événements du circuit (dates à vérifier ; du = première nuit,
  # au = dernière nuit). Pour chacun : enlevez le « # » devant « prix_nuit »
  # et indiquez le prix plateforme pendant l'événement.
  periodes_speciales:
    - nom: "24 Heures Motos 2027"
      du: "2027-04-07"
      au: "2027-04-10"
      # prix_nuit: 140
    - nom: "Grand Prix de France moto 2027"
      du: "2027-05-13"
      au: "2027-05-15"
      # prix_nuit: 140
    - nom: "24 Heures du Mans 2027"
      du: "2027-06-05"
      au: "2027-06-13"
      # prix_nuit: 210
    - nom: "Le Mans Classic 2027"
      du: "2027-06-30"
      au: "2027-07-03"
      # prix_nuit: 140
  remises:
    semaine_pct: 0
    mois_pct: 0
  frais_animal: 0
  # Dépôt de garantie affiché (jamais encaissé par le site)
  caution: 500

# Calendriers : plateformes réelles + réservations directes. Les LIENS iCal
# vont dans les secrets GitHub ICAL_LE_37_GARE_SABLE_D_OR_APPARTEMENT_AIRBNB
# et _DIRECT (docs/04), jamais ici. Annonce Booking un jour : secret _BOOKING
# puis entrée « - nom: Booking.com / type: booking » ci-dessous.
calendriers:
  - nom: Airbnb
    type: airbnb
  - nom: Réservations directes
    type: direct

liens_externes:
  airbnb: "https://www.airbnb.fr/rooms/1821130071540495808"

labels: ["Parking privé", "Près de la gare"]
mots_cles: ["appartement Le Mans gare", "location 2 chambres Le Mans", "appartement 6 personnes Le Mans", "location 24 Heures du Mans parking"]
numero_enregistrement: ""

faq:
  - question: "Combien de personnes peuvent dormir dans l'appartement ?"
    reponse: "Quatre personnes dans les deux chambres. Le canapé-lit du salon accueille deux voyageurs de plus, sans supplément : précisez-le dans votre demande pour qu'il soit préparé."
  - question: "Peut-on avoir un grand lit double ?"
    reponse: "Oui. Dans chaque chambre, les deux lits simples se rapprochent : 160 cm dans la première, 180 cm dans la seconde. Dites-nous simplement la configuration souhaitée."
  - question: "Où se garer ?"
    reponse: "Un parking privé de la résidence est à votre disposition pendant tout le séjour."
# Référencement : titre et description pour Google (vides = générés automatiquement)
seo:
  titre: "Le 37 Gare – Appartement 6 pers. avec parking"
  description: "Appartement lumineux de 66 m² au 5e étage avec ascenseur : deux chambres modulables, parking privé, jusqu'à 6 voyageurs, à 10 min à pied de la gare du Mans."
---

Au 5e étage d'une résidence sécurisée et verdoyante, Le 37 Gare est un appartement de 66 m² baigné de lumière, avec vue sur les espaces verts. L'ascenseur monte vos bagages, le parking privé vous attend en bas : il ne reste qu'à poser les valises.

### L'espace

- Un salon chaleureux avec canapé, TV connectée, console de jeux et Wi-Fi rapide, pour décompresser après une journée de visite ou de travail
- Deux chambres modulables : deux lits de 80 cm dans la première, qui se rapprochent en un lit de 160 cm, et deux lits de 90 cm dans la seconde, qui forment un grand lit de 180 cm
- Une cuisine équipée (four, micro-ondes, plaques, réfrigérateur, cafetière, bouilloire, grille-pain) et une table pour partager vos repas
- Une salle de bain avec baignoire, un lave-linge et un étendoir

Linge de lit, serviettes et produits d'accueil sont fournis.

### Pour 4 voyageurs, ou jusqu'à 6

L'appartement est pensé pour 4 personnes. Le canapé-lit du salon accueille deux voyageurs de plus, sans supplément : indiquez-le simplement dans votre demande pour qu'il soit préparé.

### Arrivée et accès

L'arrivée est autonome grâce à une serrure à code : vous arrivez à votre rythme, les instructions vous sont envoyées avant votre venue. L'appartement est au 5e étage avec ascenseur, et le parking privé de la résidence vous est réservé.

### Le quartier

La gare et le tramway sont à une dizaine de minutes à pied : centre-ville, Cité Plantagenêt et circuit des 24 Heures se rejoignent facilement sans voiture, et les grands axes routiers sont tout proches. Une adresse pratique pour un week-end en famille, un déplacement professionnel ou un séjour prolongé.
