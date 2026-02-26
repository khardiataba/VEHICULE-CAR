// 1. Définition de l'interface Vehicle
// Une interface définit un "contrat" que toutes les classes qui l'implémentent doivent respecter
// Ici, un Vehicle doit avoir :
// - make : marque de type string
// - model : modèle de type string
// - year : année de type number
// - start() : une méthode qui ne retourne rien (void)
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2. Implémentation de la classe Car
// La classe Car "implémente" l'interface Vehicle, donc elle doit posséder toutes les propriétés et méthodes de Vehicle
class Car implements Vehicle {
  // Déclaration des propriétés de la classe
  make: string;
  model: string;
  year: number;

  // Le constructeur initialise les propriétés make, model et year lors de la création d'une instance
  constructor(make: string, model: string, year: number) {
    this.make = make;   // Assignation de la marque
    this.model = model; // Assignation du modèle
    this.year = year;   // Assignation de l'année
  }

  // Implémentation de la méthode start() demandée par l'interface
  // Cette méthode affiche un message dans la console
  start(): void {
    console.log("Moteur de la voiture démarré");
  }
}

// 3. Création d'une instance de Car
// On crée un nouvel objet myCar de type Car avec les valeurs : marque = Toyota, modèle = Corolla, année = 2022
const myCar = new Car("Toyota", "Corolla", 2022);

// 4. Appel de la méthode start
// On utilise la méthode start() de l'objet myCar
// Cela affichera "Moteur de la voiture démarré" dans la console
myCar.start();