const adventurer = {
    name: "Robin",
    health: 10,
    inventory: ["sword", "potion", "artifact"],
    companion: {
        name: "Leo",
        type: "Cat",
        companion: {
            name: "Frank",
            type: "Flea",
            inventory: ["small hat", "sunglasses"]
        }
    },
    roll(mod = 0) {
        const result = Math.floor(Math.random() * 20) + 1 + mod;
        console.log(`${this.name} rolled a ${result}.`)
    }
}

for (let i = 0; i < adventurer.inventory.length; i++) { // Loop through inventory
    // console.log(adventurer.inventory[i])
}

// adventurer.roll()

class Character {
    constructor(name) {
        this.name = name;
        this.health = 100;
        this.inventory = [];
    }

    roll(mod = 0) {
        const result = Math.floor(Math.random() * 20) + 1 + mod;
        console.log(`${this.name} rolled a ${result}.`)
    }

    static MAX_HEALTH(health){
        health = 100
    }

}

const robin = new Character('Robin');
robin.inventory = ["sword", "potion", "artifact"]
robin.companion = new Character("Leo");
robin.companion.type = "Cat";
robin.companion.companion = new Character("Frank");
robin.companion.companion.type = "Flea"
robin.companion.companion.inventory = ["small hat", "sunglasses"]
// console.log(robin)
// robin.roll()
// robin.companion.roll()
// robin.companion.companion.roll()

class Adventurer extends Character {
    constructor(name, role){
        super(name);
        // Adventurers have specialized roles.
        this.role = role;
        // Every adventurer starts with a bed, 50 gold coins and a map
        this.inventory.push("bedroll", "50 gold coins", "world map");
    }
    // Adventurers have the ability to scout ahead of them.
    scout() {
        console.log(`${this.name} is scouting ahead...`);
        super.roll();
    }

    static ROLES = ['Fighter', 'Healer', 'Wizard', 'Knight', 'Archer']

}

class Companion extends Character{
    constructor(name, type, isMount){
        super(name);
        this.type = type;
        this.isMount = isMount
    }
    mount(){
        this.isMount = false;
    }
}

const Robin = new Adventurer('Robin', 'Knight')
console.log(Robin)
Character.MAX_HEALTH
const Leo = new Companion('Leo', 'Cat', false)
console.log(Leo)
const Frank = new Companion('Frank', 'Flea', false)
console.log(Frank)