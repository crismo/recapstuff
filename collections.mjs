


function makeSoldier() {
    return {
        lives: 3,
        weapon: "rifle",
        shoot: function () {
            this.rifle
        }
    }
}

let sodier = new Soldier();
let sodier2 = new makeSoldier()

sodier.shoot();