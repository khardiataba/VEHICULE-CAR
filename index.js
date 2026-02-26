// 2️⃣ Implémentation de la classe Car
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Moteur de la voiture démarré");
    };
    return Car;
}());
// 3️⃣ Création d'une instance
var myCar = new Car("Toyota", "Corolla", 2022);
// 4️⃣ Appel de la méthode start
myCar.start();
