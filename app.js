// ==============================
// 📦 IMPORT DES MODULES
// ==============================
const mongoose = require('mongoose');
require('dotenv').config();

// ==============================
// 🔗 CONNEXION À MONGODB
// ==============================
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// ==============================
// 👤 CRÉATION DU SCHEMA
// ==============================
const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true // obligatoire
    },
    age: Number,
    favoriteFoods: [String] // tableau de chaînes
});

// ==============================
// 📦 CRÉATION DU MODÈLE
// ==============================
const Person = mongoose.model('Person', personSchema);

// ==============================
// 💾 CREATE AND SAVE PERSON
// ==============================
const createAndSavePerson = (done) => {
    const person = new Person({
        name: "Ali",
        age: 25,
        favoriteFoods: ["pizza", "burger"]
    });

    // Sauvegarde dans la base de données
    person.save((err, data) => {
        if (err) return done(err);
        done(null, data);
    });
};

// ==============================
// 👥 CREATE MANY PEOPLE
// ==============================
const createManyPeople = (arrayOfPeople, done) => {
    Person.create(arrayOfPeople, (err, data) => {
        if (err) return done(err);
        done(null, data);
    });
};

// ==============================
// 🔍 FIND PEOPLE BY NAME
// ==============================
const findPeopleByName = (personName, done) => {
    Person.find({ name: personName }, (err, data) => {
        if (err) return done(err);
        done(null, data);
    });
};

// ==============================
// 🍔 FIND ONE BY FOOD
// ==============================
const findOneByFood = (food, done) => {
    Person.findOne({ favoriteFoods: food }, (err, data) => {
        if (err) return done(err);
        done(null, data);
    });
};

// ==============================
// 🆔 FIND PERSON BY ID
// ==============================
const findPersonById = (personId, done) => {
    Person.findById(personId, (err, data) => {
        if (err) return done(err);
        done(null, data);
    });
};

// ==============================
// ✏️ FIND → EDIT → SAVE
// ==============================
const findEditThenSave = (personId, done) => {
    Person.findById(personId, (err, person) => {
        if (err) return done(err);

        // Ajouter "hamburger"
        person.favoriteFoods.push("hamburger");

        // Sauvegarder les modifications
        person.save((err, updatedPerson) => {
            if (err) return done(err);
            done(null, updatedPerson);
        });
    });
};

// ==============================
// 🔄 FIND AND UPDATE
// ==============================
const findAndUpdate = (personName, done) => {
    Person.findOneAndUpdate(
        { name: personName }, // recherche
        { age: 20 },          // modification
        { new: true },        // retourner version modifiée
        (err, data) => {
            if (err) return done(err);
            done(null, data);
        }
    );
};

// ==============================
// ❌ REMOVE BY ID
// ==============================
const removeById = (personId, done) => {
    Person.findByIdAndRemove(personId, (err, data) => {
        if (err) return done(err);
        done(null, data);
    });
};

// ==============================
// 🧹 REMOVE MANY PEOPLE
// ==============================
const removeManyPeople = (done) => {
    Person.remove({ name: "Mary" }, (err, result) => {
        if (err) return done(err);
        done(null, result);
    });
};

// ==============================
// 🔗 QUERY CHAIN (BURRITOS)
// ==============================
const queryChain = (done) => {
    Person.find({ favoriteFoods: "burritos" })
        .sort({ name: 1 })   // tri par nom (ascendant)
        .limit(2)            // limiter à 2 résultats
        .select("-age")      // cacher l'âge
        .exec((err, data) => {
            if (err) return done(err);
            done(null, data);
        });
};

// ==============================
// 📤 EXPORT POUR TESTS
// ==============================
module.exports = {
    Person,
    createAndSavePerson,
    createManyPeople,
    findPeopleByName,
    findOneByFood,
    findPersonById,
    findEditThenSave,
    findAndUpdate,
    removeById,
    removeManyPeople,
    queryChain
};