export const common=[
{id:'nom',label:'Votre nom et prénom',required:true,auto:'name'},
{id:'entreprise',label:'Nom de l’entreprise, de la marque ou du projet',required:true,auto:'organization'},
{id:'telephone',label:'Votre numéro WhatsApp avec indicatif',required:true,type:'tel',auto:'tel',placeholder:'Ex. : +226 70 00 00 00'},
{id:'email',label:'Votre adresse e-mail',type:'email',auto:'email'},
{id:'activite',label:'Que faites-vous et que proposez-vous ?',type:'textarea',required:true,placeholder:'Produits, services, zone d’activité…'},
{id:'public',label:'À qui vous adressez-vous ?',required:true,placeholder:'Ex. : dirigeants de PME à Ouagadougou'},
{id:'ville',label:'Ville et zone d’intervention',placeholder:'Ex. : Ouagadougou, Burkina Faso'},
{id:'liens',label:'Site actuel et liens de vos réseaux sociaux',type:'textarea',placeholder:'Collez les liens, si vous en avez.'}
];
export const finalFields=[
{id:'budget',label:'Budget prévu pour cette prestation',required:true,placeholder:'Un montant, une fourchette ou « à définir »'},
{id:'date',label:'Date de livraison souhaitée',type:'date'},
{id:'imperatif',label:'Cette date est-elle impérative ?',type:'select',options:['Flexible','Impérative : événement ou lancement','À définir ensemble']},
{id:'fichiers',label:'Liens vers vos fichiers (logo, photos, textes…)',type:'textarea',placeholder:'Liens Drive, Dropbox, WeTransfer ou autre dossier accessible. Évitez les documents confidentiels.'},
{id:'manquants',label:'Quels éléments ne sont pas encore prêts ?',type:'textarea',placeholder:'Vous pourrez joindre les fichiers directement à la conversation WhatsApp ou à votre e-mail.'},
{id:'validateur',label:'Qui validera le travail et regroupera les retours ?',placeholder:'Nom ou fonction de l’interlocuteur'},
{id:'precisions',label:'Autres précisions, contraintes ou choses à éviter',type:'textarea'}
];
export const briefs={
site:{name:'Site web',short:'Un site vitrine ou e-commerce adapté à votre activité.',time:'8 à 12 minutes',intro:'Pages, fonctionnalités, contenus, domaine et objectifs : précisez l’essentiel pour préparer un devis utile.',fields:[
{id:'objectif',label:'Quel est l’objectif principal du site ?',type:'select',required:true,options:['Recevoir des demandes de devis','Présenter l’entreprise et rassurer','Vendre des produits','Recevoir des inscriptions','Présenter un catalogue','Autre — à préciser dans les détails']},
{id:'type',label:'Quel type de site souhaitez-vous ?',type:'select',required:true,options:['Une page de présentation','Site vitrine de plusieurs pages','Catalogue sans paiement en ligne','Boutique avec panier','Refonte d’un site existant','Je souhaite être conseillé']},
{id:'formule',label:'Une formule vous intéresse-t-elle ?',type:'select',options:['À définir ensemble','Pack Vitrine Essentiel — 119 000 FCFA','Pack Vitrine Pro + Admin — 250 000 à 450 000 FCFA','Option Espace Membre — dès +200 000 FCFA','Boutique ou sur mesure — sur devis','Budget inférieur à 100 000 FCFA']},
{id:'pages',label:'Quelles pages souhaitez-vous ?',type:'checks',options:['Accueil','À propos','Services','Réalisations','Tarifs','Catalogue / boutique','Formations','Blog / conseils','FAQ','Contact']},
{id:'details',label:'Décrivez les services ou produits à présenter',required:true,type:'textarea',placeholder:'Liste des prestations, catégories et informations importantes.'},
{id:'fonctions',label:'Quelles fonctionnalités vous seraient utiles ?',type:'checks',options:['WhatsApp','Formulaire de devis','Carte / itinéraire','Galerie photos','Téléchargement de documents','Prise de rendez-vous','Inscription','Paiement en ligne','Newsletter','Espace privé','Gestion autonome des contenus']},
{id:'catalogue',label:'Si catalogue ou boutique : combien de produits, quelles variantes et quel mode de livraison ?',type:'textarea',placeholder:'Indiquez aussi les moyens de paiement souhaités. Faisabilité à confirmer.'},
{id:'langues',label:'Langues du site',placeholder:'Ex. : français ; français et anglais'},
{id:'contenus',label:'Vos textes et photos sont-ils prêts ?',type:'select',options:['Oui, tout est prêt','Une partie seulement','Non, j’ai besoin de rédaction / visuels','À vérifier']},
{id:'domaine',label:'Avez-vous déjà un nom de domaine ?',placeholder:'Indiquez le domaine ou vos idées de nom. Ne transmettez aucun mot de passe.'},
{id:'hebergement',label:'Avez-vous un hébergement ou une plateforme actuelle ?',placeholder:'Nom du fournisseur, si connu. Aucun accès confidentiel.'},
{id:'emails',label:'Souhaitez-vous des adresses e-mail professionnelles ?',placeholder:'Ex. : contact@votredomaine — 2 boîtes'},
{id:'coordonnees',label:'Coordonnées à afficher publiquement',type:'textarea',placeholder:'Téléphone, e-mail, adresse professionnelle, horaires. Uniquement les informations à publier.'},
{id:'design',label:'Couleurs, style et sites dont vous aimez l’approche',type:'textarea',placeholder:'Collez 1 à 3 liens et expliquez ce qui vous plaît, sans demander une copie.'},
{id:'suivi',label:'Qui mettra les contenus à jour ?',type:'select',options:['Moi / mon équipe','WEB AFRICA, avec une offre de suivi','À définir ensemble']}
]},
solution:{name:'Solution digitale sur mesure',short:'Un outil métier, calculateur ou automatisation sur mesure.',time:'6 à 10 minutes',intro:'Décrivez vos processus métiers, vos besoins de calcul ou d’automatisation.',fields:[
{id:'besoin',label:'Quel est le besoin ou l’outil à concevoir ?',type:'textarea',required:true,placeholder:'Ex. : Calculateur de devis en direct pour mes clients, formulaire de capture de prospects, tableau de bord interne…'},
{id:'utilisateurs',label:'Qui utilisera cette solution ?',type:'select',required:true,options:['Mes clients / prospects (public)','Mon équipe interne','Moi-même et mes partenaires','Mixte (clients et administration)']},
{id:'fonctions',label:'Fonctionnalités clés recherchées',type:'checks',options:['Calcul de prix en temps réel','Envoi des devis sur WhatsApp','Envoi par e-mail automatique','Formulaire avec étapes dynamiques','Base de données cloud sécurisée','Génération de PDF automatique']},
{id:'processus',label:'Décrivez le fonctionnement actuel ou souhaité',type:'textarea',required:true,placeholder:'Comment traitez-vous ces tâches aujourd’hui et que souhaitez-vous automatiser ?'},
{id:'delai',label:'Délai souhaité',type:'select',options:['Dans le mois','Sous 2 à 3 semaines','Flexible / à définir']}
]}
};
