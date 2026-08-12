alert("SCRIPT LOADER")

/* ==========================================================
   MINESHAFT SHENANIGANS: REFORGED
   script.js PART 1
   Foundation
========================================================== */

"use strict";


// ============================
// DOM ELEMENTS
// ============================

const mineButton =
document.getElementById("mineButton");

const attackButton =
document.getElementById("attackButton");

const changeButton =
document.getElementById("changeButton");


const oreEmoji =
document.getElementById("oreEmoji");

const oreName =
document.getElementById("oreName");

const oreHPBar =
document.getElementById("oreHPBar");

const oreHPText =
document.getElementById("oreHPText");


const playerHPBar =
document.getElementById("playerHPBar");

const playerHPText =
document.getElementById("playerHPText");


const toolName =
document.getElementById("toolName");

const toolDurabilityBar =
document.getElementById("toolDurabilityBar");

const toolDurabilityText =
document.getElementById("toolDurabilityText");


const xpText =
document.getElementById("xpText");


const gameLog =
document.getElementById("gameLog");


// ============================
// INVENTORY DOM
// ============================

const inventoryDOM = {

    stone:
    document.getElementById("stoneCount"),

    copperOre:
    document.getElementById("copperOreCount"),

    copper:
    document.getElementById("copperCount"),

    coal:
    document.getElementById("coalCount"),

    ironOre:
    document.getElementById("ironOreCount"),

    iron:
    document.getElementById("ironCount"),

    goldOre:
    document.getElementById("goldOreCount"),

    gold:
    document.getElementById("goldCount"),

    diamondOre:
    document.getElementById("diamondOreCount"),

    diamond:
    document.getElementById("diamondCount"),

    darkCrystalOre:
    document.getElementById("darkCrystalOreCount"),

    darkCrystal:
    document.getElementById("darkCrystalCount"),

    guarguantianOre:
    document.getElementById("guarguantianOreCount"),

    guarguantian:
    document.getElementById("guarguantianCount")

};


// ============================
// MATERIAL DATA
// ============================

const materials = {

    Stone:{
        rarity:0,
        cooldown:0.40,
        durability:20,
        damage:8,
        mining:1
    },

    Copper:{
        rarity:1,
        cooldown:0.35,
        durability:40,
        damage:12,
        mining:2
    },

    Iron:{
        rarity:2,
        cooldown:0.30,
        durability:70,
        damage:18,
        mining:4
    },

    Gold:{
        rarity:3,
        cooldown:0.25,
        durability:90,
        damage:24,
        mining:7
    },

    Diamond:{
        rarity:4,
        cooldown:0.20,
        durability:140,
        damage:34,
        mining:11
    },

    "Dark Crystal":{
        rarity:5,
        cooldown:0.15,
        durability:220,
        damage:48,
        mining:16
    },

    Guarguantian:{
        rarity:6,
        cooldown:0.15,
        durability:350,
        damage:70,
        mining:24
    }

};


// ============================
// PLAYER
// ============================

let player = {

    hp:100,

    maxHP:100,

    xp:0,

    level:1,

    alive:true

};


// ============================
// TOOL
// ============================

let tool = {

    type:"Pickaxe",

    material:"Stone",

    durability:20,

    maxDurability:20

};


// ============================
// INVENTORY
// ============================

let inventory = {

    stone:0,

    copperOre:0,
    copper:0,

    coal:2,

    ironOre:0,
    iron:0,

    goldOre:0,
    gold:0,

    diamondOre:0,
    diamond:0,

    darkCrystalOre:0,
    darkCrystal:0,

    guarguantianOre:0,
    guarguantian:0

};


// ============================
// GAME STATE
// ============================

let currentOre = null;

let currentEnemy = null;

let cooldown = false;

let smelting = false;


console.log(
"MINESHAFT SHENANIGANS: REFORGED LOADED"
);
/* ==========================================================
   PART 2
   Mining + Combat System
========================================================== */


// ============================
// ORE DATA
// ============================

const ores = [

    {
        name:"Stone (Normal)",
        emoji:"◾",
        hp:75,
        maxHP:75,
        drop:"stone",
        amount:1
    },

    {
        name:"Copper Ore",
        emoji:"🟫",
        hp:120,
        maxHP:120,
        drop:"copperOre",
        amount:1
    },

    {
        name:"Iron Ore",
        emoji:"⬜",
        hp:200,
        maxHP:200,
        drop:"ironOre",
        amount:1
    },

    {
        name:"Gold Ore",
        emoji:"🟨",
        hp:350,
        maxHP:350,
        drop:"goldOre",
        amount:1
    },

    {
        name:"Diamond Ore",
        emoji:"💎",
        hp:600,
        maxHP:600,
        drop:"diamondOre",
        amount:1
    },

    {
        name:"Dark Crystal Ore",
        emoji:"🟣",
        hp:900,
        maxHP:900,
        drop:"darkCrystalOre",
        amount:1
    },

    {
        name:"Guarguantian Ore",
        emoji:"🌌",
        hp:1500,
        maxHP:1500,
        drop:"guarguantianOre",
        amount:1,
        legendary:true
    }

];


// ============================
// ENEMY DATA
// ============================

const enemies = [

    {
        name:"Cave Bug",
        emoji:"🪲",
        hp:80,
        damage:8,
        cooldown:1.5
    },

    {
        name:"Deep Crawler",
        emoji:"🕷️",
        hp:250,
        damage:18,
        cooldown:2
    },

    {
        name:"Crystal Guardian",
        emoji:"💠",
        hp:800,
        damage:35,
        cooldown:3
    }

];


// ============================
// LOG
// ============================

function log(text){

    gameLog.innerHTML +=
    "<br>" + text;

    gameLog.scrollTop =
    gameLog.scrollHeight;

}


// ============================
// SPAWN ORE
// ============================

function spawnOre(){

    let random =
    ores[
        Math.floor(
            Math.random()*ores.length
        )
    ];


    currentOre =
    structuredClone(random);


    oreEmoji.textContent =
    currentOre.emoji;

    oreName.textContent =
    currentOre.name;


    oreHPBar.max =
    currentOre.maxHP;

    oreHPBar.value =
    currentOre.hp;


    oreHPText.textContent =
    `${currentOre.hp} / ${currentOre.maxHP} HP`;


    log(
    "A new ore appeared: "
    + currentOre.name
    );


}


// ============================
// MINE
// ============================

function mine(){

    if(!player.alive)
    return;


    if(cooldown)
    return;


    if(tool.type !== "Pickaxe"){

        log(
        "You need a pickaxe!"
        );

        return;

    }


    startCooldown();


    let power =
    materials[tool.material].mining;


    currentOre.hp -= power;


    tool.durability--;


    showDamage(power);


    updateTool();


    if(currentOre.hp <= 0){

        collectOre();

        spawnOre();

    }

    else{

        updateOre();

    }

}



// ============================
// COLLECT ORE
// ============================

function collectOre(){

    inventory[currentOre.drop]
    += currentOre.amount;


    player.xp +=5;


    log(
    `Collected ${currentOre.name}!`
    );


    updateInventory();

    updateXP();

}


// ============================
// ATTACK
// ============================

function attack(){

    if(!player.alive)
    return;


    if(cooldown)
    return;


    if(tool.type !== "Sword"){

        log(
        "You need a sword!"
        );

        return;

    }


    if(!currentEnemy){

        spawnEnemy();

        return;

    }


    startCooldown();


    let damage =
    materials[tool.material].damage;


    currentEnemy.hp -= damage;

    tool.durability--;


    log(
    `You dealt ${damage} damage!`
    );


    updateTool();


    if(currentEnemy.hp <=0){

        log(
        "Enemy defeated!"
        );

        player.xp +=20;

        currentEnemy=null;

    }

}


// ============================
// SPAWN ENEMY
// ============================

function spawnEnemy(){

    currentEnemy =
    structuredClone(
        enemies[
            Math.floor(
            Math.random()*enemies.length
            )
        ]
    );


    log(
    "Enemy appeared: "
    + currentEnemy.name
    );

}


// ============================
// COOLDOWN
// ============================

function startCooldown(){

    cooldown=true;


    setTimeout(()=>{

        cooldown=false;

    },

    materials[tool.material].cooldown*1000);

}
/* ==========================================================
   PART 3
   Enemy AI + Player Health + Respawn + Tool Switching
========================================================== */


// ============================
// HEALTH UPDATE
// ============================

function updateHealth(){

    playerHPBar.value =
    player.hp;

    playerHPText.textContent =
    `${player.hp} / ${player.maxHP}`;


    if(player.hp <= 30){

        playerHPBar.classList.add(
            "lowHealth"
        );

    }
    else{

        playerHPBar.classList.remove(
            "lowHealth"
        );

    }

}


// ============================
// ENEMY ATTACK LOOP
// ============================

setInterval(()=>{


    if(
        !currentEnemy ||
        !player.alive
    )
    return;


    let damage =
    currentEnemy.damage;


    player.hp -= damage;


    log(
    `${currentEnemy.name} hit you for ${damage}!`
    );


    updateHealth();


    if(player.hp <=0){

        die();

    }


},1000);



// ============================
// PLAYER DEATH
// ============================

function die(){

    player.alive=false;

    player.hp=0;


    updateHealth();


    const deathScreen =
    document.getElementById(
        "deathScreen"
    );


    deathScreen.classList.remove(
        "hidden"
    );


    log(
    "You died..."
    );


}



// ============================
// RESPAWN
// ============================

const respawnButton =
document.getElementById(
    "respawnButton"
);


if(respawnButton){

respawnButton.onclick=function(){


    player.hp =
    player.maxHP;


    player.alive=true;


    currentEnemy=null;


    updateHealth();


    document
    .getElementById("deathScreen")
    .classList.add(
        "hidden"
    );


    log(
    "You returned to the mine!"
    );


};

}



// ============================
// CHANGE TOOL
// ============================

changeButton.onclick=function(){


    if(tool.type==="Pickaxe"){

        tool.type="Sword";

        tool.durability =
        materials[tool.material].durability;


        tool.maxDurability =
        tool.durability;


        log(
        "Switched to Sword"
        );


    }

    else{

        tool.type="Pickaxe";


        tool.durability =
        materials[tool.material].durability;


        tool.maxDurability =
        tool.durability;


        log(
        "Switched to Pickaxe"
        );


    }


    updateTool();


};



// ============================
// UPDATE TOOL UI
// ============================

function updateTool(){


    toolName.textContent =
    `${tool.material} ${tool.type}`;


    toolDurabilityBar.max =
    tool.maxDurability;


    toolDurabilityBar.value =
    tool.durability;


    toolDurabilityText.textContent =
    `${tool.durability} / ${tool.maxDurability}`;



    if(tool.durability <=0){

        toolBroken();

    }

}



// ============================
// TOOL BREAK
// ============================

function toolBroken(){


    log(
    "Your tool broke!"
    );


    tool.material="Stone";


    tool.durability =
    materials.Stone.durability;


    tool.maxDurability =
    materials.Stone.durability;


    updateTool();


}



// ============================
// UPDATE ORE UI
// ============================

function updateOre(){

    oreHPBar.value =
    currentOre.hp;


    oreHPText.textContent =
    `${currentOre.hp} / ${currentOre.maxHP} HP`;

}



// ============================
// START
// ============================

spawnOre();

updateHealth();

updateTool();
/* ==========================================================
   PART 4
   Crafting + Smelting + Inventory + Statistics
========================================================== */


// ============================
// INVENTORY UPDATE
// ============================

function updateInventory(){

    for(let item in inventoryDOM){

        if(inventoryDOM[item]){

            inventoryDOM[item].textContent =
            inventory[item];

        }

    }

}


// ============================
// XP UPDATE
// ============================

function updateXP(){

    xpText.textContent =
    `${player.xp} XP`;

}


// ============================
// STATISTICS
// ============================

const statElements = {

    totalOres:
    document.getElementById("totalOres"),

    stone:
    document.getElementById("statStone"),

    copper:
    document.getElementById("statCopper"),

    iron:
    document.getElementById("statIron"),

    gold:
    document.getElementById("statGold"),

    diamond:
    document.getElementById("statDiamond"),

    darkCrystal:
    document.getElementById("statDarkCrystal"),

    guarguantian:
    document.getElementById("statGuarguantian")

};



function updateStats(){


    let total =

        inventory.stone +

        inventory.copper +

        inventory.iron +

        inventory.gold +

        inventory.diamond +

        inventory.darkCrystal +

        inventory.guarguantian;


    if(statElements.totalOres)

    statElements.totalOres.textContent =
    total;


    if(statElements.stone)

    statElements.stone.textContent =
    inventory.stone;


    if(statElements.copper)

    statElements.copper.textContent =
    inventory.copper;


    if(statElements.iron)

    statElements.iron.textContent =
    inventory.iron;


    if(statElements.gold)

    statElements.gold.textContent =
    inventory.gold;


    if(statElements.diamond)

    statElements.diamond.textContent =
    inventory.diamond;


    if(statElements.darkCrystal)

    statElements.darkCrystal.textContent =
    inventory.darkCrystal;


    if(statElements.guarguantian)

    statElements.guarguantian.textContent =
    inventory.guarguantian;


}



// ============================
// CRAFTING
// ============================

const craftButton =
document.getElementById("craftButton");


const craftType =
document.getElementById("craftType");


const craftMaterial =
document.getElementById("craftMaterial");



function materialKey(name){

    return name
    .replaceAll(" ","")
    .replace("DarkCrystal","darkCrystal")
    .replace("Guarguantian","guarguantian")
    .toLowerCase();

}



craftButton.onclick=function(){


    let type =
    craftType.value;


    let material =
    craftMaterial.value;


    let key =
    materialKey(material);



    if(material==="Coal"){

        log(
        "Coal cannot make tools!"
        );

        return;

    }



    let needed;


    if(type==="Pickaxe"){

        needed=3;

    }

    else{

        needed=2;

    }



    if(inventory[key] < needed){

        log(
        `Need ${needed} ${material}!`
        );

        return;

    }



    inventory[key]-=needed;


    tool.type=type;

    tool.material=material;


    tool.maxDurability =
    materials[material].durability;


    tool.durability =
    tool.maxDurability;



    log(
    `Crafted ${material} ${type}!`
    );


    updateInventory();

    updateTool();

};



// ============================
// SMELTING
// ============================

const smeltButton =
document.getElementById("smeltButton");


const smeltSelect =
document.getElementById("smeltSelect");


const smeltBar =
document.getElementById("smeltBar");


const fuelText =
document.getElementById("fuelText");



let smeltTimer;



smeltButton.onclick=function(){


    if(smelting)
    return;



    let ore =
    smeltSelect.value;



    if(!ore)
    return;



    if(inventory.coal<=0){

        log(
        "Need coal!"
        );

        return;

    }



    if(inventory[ore]<=0){

        log(
        "You don't have that ore!"
        );

        return;

    }



    inventory[ore]--;

    inventory.coal--;


    smelting=true;


    let progress=0;


    smeltTimer=setInterval(()=>{


        progress+=10;


        smeltBar.value =
        progress;



        if(progress>=100){


            clearInterval(smeltTimer);


            smelting=false;


            let result =
            ore.replace(
                "Ore",
                ""
            );


            inventory[result]++;



            log(
            `Smelted ${result}!`
            );


            smeltBar.value=0;


            updateInventory();


        }


    },300);



    updateInventory();

};
/* ==========================================================
   PART 5
   Save System + Reset + Effects
========================================================== */


// ============================
// SAVE SYSTEM
// ============================

const saveButton =
document.getElementById("saveButton");


const resetProgressButton =
document.getElementById("resetProgressButton");


const resetAllButton =
document.getElementById("resetAllButton");



function saveGame(){

    const saveData = {

        player,

        tool,

        inventory,

        stats

    };


    localStorage.setItem(

        "MSR_Save",

        JSON.stringify(saveData)

    );


    log(
    "Game saved!"
    );

}



function loadGame(){

    let saved =
    localStorage.getItem(
        "MSR_Save"
    );


    if(!saved)
    return;


    let data =
    JSON.parse(saved);


    Object.assign(
        player,
        data.player
    );


    Object.assign(
        tool,
        data.tool
    );


    Object.assign(
        inventory,
        data.inventory
    );


    Object.assign(
        stats,
        data.stats
    );


    updateHealth();

    updateTool();

    updateInventory();

    updateXP();

    updateStats();


    log(
    "Save loaded!"
    );

}



saveButton.onclick =
saveGame;



// ============================
// RESET PROGRESS
// ============================

resetProgressButton.onclick=function(){


    player.xp=0;

    player.level=1;

    player.hp=100;


    inventory.stone=0;
    inventory.copperOre=0;
    inventory.copper=0;

    inventory.ironOre=0;
    inventory.iron=0;

    inventory.goldOre=0;
    inventory.gold=0;

    inventory.diamondOre=0;
    inventory.diamond=0;

    inventory.darkCrystalOre=0;
    inventory.darkCrystal=0;

    inventory.guarguantianOre=0;
    inventory.guarguantian=0;


    updateInventory();

    updateHealth();

    updateXP();

    updateStats();


    log(
    "Progress reset!"
    );


};



// ============================
// RESET ALL
// ============================

resetAllButton.onclick=function(){


    localStorage.removeItem(
        "MSR_Save"
    );


    location.reload();


};



// ============================
// FLOATING EFFECTS
// ============================

function showFloating(

    element,

    text

){


    if(!element)
    return;


    element.textContent =
    text;


    element.classList.remove(
        "hidden"
    );


    setTimeout(()=>{


        element.classList.add(
            "hidden"
        );


    },800);

}



// ============================
// DAMAGE POPUP
// ============================

const damagePopup =
document.getElementById(
    "damagePopup"
);


function showDamage(amount){

    showFloating(

        damagePopup,

        "-" + amount

    );

}



// ============================
// LOOT POPUP
// ============================

const lootPopup =
document.getElementById(
    "lootPopup"
);



function showLoot(item){

    showFloating(

        lootPopup,

        "+1 " + item

    );

}



// ============================
// XP POPUP
// ============================

const xpPopup =
document.getElementById(
    "xpPopup"
);



function showXP(amount){

    showFloating(

        xpPopup,

        "+" + amount + " XP"

    );

}



// ============================
// CRITICAL HITS
// ============================

function criticalHit(){


    return Math.random() < 0.10;


}



// ============================
// LUCKY HITS
// ============================

function luckyHit(){


    return Math.random() < 0.05;


}



// ============================
// LOAD ON START
// ============================

loadGame();

updateInventory();

updateStats();

updateXP();

updateHealth();

updateTool();
/* ==========================================================
   PART 6
   Combat Polish + Tool Feedback + Action System
========================================================== */


// ============================
// ACTION BUTTON SYSTEM
// (Prep for one-button mining/fighting)
// ============================

function updateActionButton(){

    if(!mineButton)
    return;


    if(tool.type==="Pickaxe"){

        mineButton.textContent =
        "⛏️ MINE";

    }

    else{

        mineButton.textContent =
        "⚔️ HIT";

    }

}



// ============================
// CRITICAL DAMAGE
// ============================

function calculateDamage(base){


    let damage =
    base;


    if(criticalHit()){


        damage *=2;


        const criticalPopup =
        document.getElementById(
            "criticalHitPopup"
        );


        showFloating(

            criticalPopup,

            "💥 CRITICAL!"

        );


        log(
        "Critical hit!"
        );

    }


    return damage;

}



// ============================
// LUCKY DROP
// ============================

function luckyDrop(item){


    if(luckyHit()){


        inventory[item]++;


        log(
        "Lucky bonus drop!"
        );


        const luckyPopup =
        document.getElementById(
            "luckyHitPopup"
        );


        showFloating(

            luckyPopup,

            "💫"

        );


    }

}



// ============================
// IMPROVED TOOL UPDATE
// ============================

function updateTool(){


    toolName.textContent =

    `${tool.material} ${tool.type}`;



    toolDurabilityBar.max =

    tool.maxDurability;



    toolDurabilityBar.value =

    tool.durability;



    toolDurabilityText.textContent =

    `${tool.durability} / ${tool.maxDurability}`;



    if(tool.durability <=5){

        toolDurabilityBar.classList.add(
            "durabilityDanger"
        );

    }

    else{

        toolDurabilityBar.classList.remove(
            "durabilityDanger"
        );

    }


    updateActionButton();

}



// ============================
// MINE ANIMATION HOOK
// ============================

function mineEffect(){


    const ore =
    document.getElementById(
        "ore"
    );


    if(!ore)
    return;


    ore.classList.add(
        "mining"
    );


    setTimeout(()=>{


        ore.classList.remove(
            "mining"
        );


    },150);

}



// ============================
// ENEMY SPAWN EFFECT
// ============================

function enemyEffect(){


    const area =
    document.getElementById(
        "mineArea"
    );


    if(!area)
    return;


    area.classList.add(
        "enemy"
    );


}



// ============================
// ORE SPAWN EFFECT
// ============================

function oreEffect(){


    const ore =
    document.getElementById(
        "ore"
    );


    if(!ore)
    return;


    ore.classList.add(
        "oreSpawn"
    );


    setTimeout(()=>{


        ore.classList.remove(
            "oreSpawn"
        );


    },400);


}



// ============================
// HEAL EFFECT
// ============================

function heal(amount){


    if(!player.alive)
    return;


    player.hp += amount;


    if(player.hp >
    player.maxHP)

    player.hp =
    player.maxHP;



    updateHealth();


    const healPopup =
    document.getElementById(
        "healPopup"
    );


    showFloating(

        healPopup,

        "+"+amount+" ❤️"

    );

}



// ============================
// AUTO HEAL
// ============================

setInterval(()=>{


    if(

        player.alive &&

        player.hp <
        player.maxHP

    ){

        heal(2);

    }


},5000);



// ============================
// FINAL START CHECK
// ============================

updateActionButton();

console.log(
"MS:R Part 6 loaded"
);
/* ==========================================================
   PART 7
   Enemy Cooldowns + Respawn Shield + Combat Improvements
========================================================== */


// ============================
// ENEMY ATTACK COOLDOWN STATE
// ============================

let enemyCooldown = false;



// ============================
// IMPROVED ENEMY ATTACK
// ============================

function enemyAttack(){


    if(

        !currentEnemy ||

        !player.alive ||

        enemyCooldown

    )
    return;



    enemyCooldown = true;



    let damage =
    currentEnemy.damage;



    player.hp -= damage;



    log(
    `${currentEnemy.name} attacked for ${damage} damage!`
    );



    showFloating(

        document.getElementById(
            "damagePopup"
        ),

        "-" + damage

    );



    updateHealth();



    if(player.hp <=0){

        die();

    }



    setTimeout(()=>{


        enemyCooldown=false;


    },

    currentEnemy.cooldown*1000);


}



// Replace the old enemy timer
setInterval(()=>{

    enemyAttack();

},100);




// ============================
// RESPAWN SHIELD
// ============================

let shieldActive=false;



const respawnShield =
document.getElementById(
    "respawnShield"
);


const respawnTimer =
document.getElementById(
    "respawnTimer"
);



function startRespawnShield(){


    shieldActive=true;


    if(respawnShield)

    respawnShield.classList.remove(
        "hidden"
    );



    let time=20;



    if(respawnTimer)

    respawnTimer.textContent =
    time;



    let timer=setInterval(()=>{


        time--;



        if(respawnTimer)

        respawnTimer.textContent =
        time;



        if(time<=0){


            clearInterval(timer);


            shieldActive=false;



            if(respawnShield)

            respawnShield.classList.add(
                "hidden"
            );


        }


    },1000);


}



// ============================
// DEATH UPDATE
// ============================

function die(){


    if(!player.alive)
    return;



    player.alive=false;


    player.hp=0;


    updateHealth();



    const deathScreen =
    document.getElementById(
        "deathScreen"
    );


    if(deathScreen)

    deathScreen.classList.remove(
        "hidden"
    );



    log(
    "💀 You died!"
    );


}



// ============================
// RESPAWN UPDATE
// ============================

if(respawnButton){


respawnButton.onclick=function(){


    player.alive=true;


    player.hp =
    player.maxHP;



    currentEnemy=null;



    updateHealth();



    document
    .getElementById(
        "deathScreen"
    )
    .classList.add(
        "hidden"
    );



    startRespawnShield();



    log(
    "🛡️ Respawned safely!"
    );


};


}



// ============================
// DAMAGE PREVENTION
// ============================

function canTakeDamage(){


    return (

        player.alive &&

        !shieldActive

    );


}



// ============================
// GUARGUANTIAN CHECK
// ============================

function isLegendary(item){


    return item==="Guarguantian";


}



console.log(
"MS:R Part 7 loaded"
);
/* ==========================================================
   PART 8
   Legendary System + Drops + Particles
========================================================== */


// ============================
// ORE RARITY COLORS
// ============================

const oreRarity = {

    "Stone (Normal)":{
        chance:50,
        rarity:"Common"
    },

    "Copper Ore":{
        chance:25,
        rarity:"Uncommon"
    },

    "Iron Ore":{
        chance:15,
        rarity:"Rare"
    },

    "Gold Ore":{
        chance:7,
        rarity:"Epic"
    },

    "Diamond Ore":{
        chance:2.5,
        rarity:"Legendary"
    },

    "Dark Crystal Ore":{
        chance:0.45,
        rarity:"Mythic"
    },

    "Guarguantian Ore":{
        chance:0.05,
        rarity:"???"
    }

};



// ============================
// BETTER RANDOM ORE
// ============================

function getRandomOre(){


    let roll =
    Math.random()*100;


    let total=0;


    for(let ore of ores){


        total +=
        oreRarity[ore.name].chance;



        if(roll <= total){

            return ore;

        }

    }


    return ores[0];

}



// ============================
// LEGENDARY DETECTION
// ============================

function checkLegendary(ore){


    if(!ore.legendary)
    return;



    log(
    "🌌 A LEGENDARY ORE HAS APPEARED!"
    );


    oreEffect();



}



// ============================
// BETTER DROP SYSTEM
// ============================

function dropBonus(){


    let chance =
    Math.random();



    if(chance < 0.10){


        return 2;

    }



    if(chance < 0.02){


        return 5;

    }



    return 1;

}



// ============================
// PARTICLE CREATOR
// ============================

function createParticle(symbol){


    const container =
    document.getElementById(
        "floatingContainer"
    );



    if(!container)
    return;



    let particle =
    document.createElement(
        "div"
    );



    particle.textContent =
    symbol;



    particle.style.position =
    "absolute";



    particle.style.left =
    Math.random()*100+"%";



    particle.style.top =
    "70%";



    particle.style.fontSize =
    "24px";



    particle.style.animation =
    "floatUp .8s forwards";



    container.appendChild(
        particle
    );



    setTimeout(()=>{


        particle.remove();


    },800);


}



// ============================
// MINING PARTICLES
// ============================

function miningParticles(){


    createParticle("⛏️");

    createParticle("✨");

}



// ============================
// LOOT PARTICLES
// ============================

function lootParticles(){


    createParticle("💎");

    createParticle("⭐");

}



// ============================
// LEGENDARY PARTICLES
// ============================

function legendaryParticles(){


    for(let i=0;i<5;i++){


        createParticle("🌌");


    }


}



// ============================
// LEVEL SYSTEM
// ============================

function checkLevel(){


    let needed =
    player.level*100;



    if(player.xp >= needed){


        player.level++;


        player.xp=0;



        player.maxHP +=20;


        player.hp =
        player.maxHP;



        log(
        `⭐ Level up! Level ${player.level}`
        );


        updateHealth();


    }


}



// ============================
// XP WRAPPER
// ============================

function gainXP(amount){


    player.xp += amount;


    showXP(amount);


    checkLevel();


    updateXP();


}



// ============================
// START
// ============================

console.log(
"MS:R Part 8 loaded"
);
/* ==========================================================
   PART 9
   Cleanup + Connections + Balance Helpers
========================================================== */


// ============================
// SAFE INVENTORY ADD
// ============================

function addItem(item, amount=1){


    if(!inventory[item]){

        inventory[item]=0;

    }


    inventory[item]+=amount;


    updateInventory();

    updateStats();


}



// ============================
// REMOVE ITEM
// ============================

function removeItem(item, amount=1){


    if(
        !inventory[item] ||
        inventory[item] < amount
    ){

        return false;

    }


    inventory[item]-=amount;


    updateInventory();

    updateStats();


    return true;

}



// ============================
// TOOL MATERIAL CHANGE
// ============================

function equipMaterial(material){


    if(!materials[material])
    return;



    tool.material =
    material;


    tool.durability =
    materials[material].durability;


    tool.maxDurability =
    materials[material].durability;



    updateTool();



    log(
    `${material} ${tool.type} equipped!`
    );


}



// ============================
// TOOL STATS
// ============================

function getToolCooldown(){


    return materials[tool.material]
    .cooldown;


}



function getToolDamage(){


    return materials[tool.material]
    .damage;


}



function getMiningPower(){


    return materials[tool.material]
    .mining;


}



// ============================
// DURABILITY CHECK
// ============================

function useDurability(){


    tool.durability--;



    if(tool.durability<=0){


        log(
        "🛠️ Your tool broke!"
        );


        equipMaterial(
            "Stone"
        );


    }


    updateTool();


}



// ============================
// RANDOM ENEMY
// ============================

function spawnRandomEnemy(){


    let enemy =

    enemies[

        Math.floor(
            Math.random()
            *
            enemies.length
        )

    ];



    currentEnemy =
    structuredClone(enemy);



    log(
    `⚔️ ${enemy.name} appeared!`
    );


}



// ============================
// DAMAGE SHAKE
// ============================

function screenShake(){


    document.body
    .classList.add(
        "criticalFlash"
    );



    setTimeout(()=>{


        document.body
        .classList.remove(
            "criticalFlash"
        );


    },200);


}



// ============================
// RANDOM EVENT
// ============================

function randomMineEvent(){


    let roll =
    Math.random();



    if(roll < 0.02){


        log(
        "🌌 Something ancient watches you..."
        );


    }



    if(roll < 0.005){


        addItem(
            "guarguantianOre",
            1
        );


        log(
        "🌌 YOU FOUND GUAR GUANTIAN ORE!"
        );


        legendaryParticles();


    }


}



// ============================
// GAME LOOP
// ============================

setInterval(()=>{


    if(!player.alive)
    return;



    randomMineEvent();



},5000);



// ============================
// INITIAL SYNC
// ============================

function syncAll(){


    updateHealth();

    updateTool();

    updateInventory();

    updateStats();

    updateXP();


}



syncAll();



console.log(
"MS:R Part 9 loaded"
);
/* ==========================================================
   PART 10
   UI Polish + Feedback Systems
========================================================== */


// ============================
// FLOATING TEXT CREATOR
// ============================

function createFloatingText(
    text,
    type="normal"
){

    const container =
    document.getElementById(
        "floatingContainer"
    );


    if(!container)
    return;



    const popup =
    document.createElement(
        "div"
    );


    popup.textContent =
    text;


    popup.className =
    "floatingText " + type;


    popup.style.left =
    (50 + (Math.random()*20-10))
    + "%";


    popup.style.top =
    "60%";



    container.appendChild(
        popup
    );



    setTimeout(()=>{

        popup.remove();

    },900);


}



// ============================
// BETTER LOOT MESSAGE
// ============================

function showLootMessage(
    item,
    amount
){


    createFloatingText(

        `+${amount} ${item}`,

        "loot"

    );


}



// ============================
// BETTER DAMAGE MESSAGE
// ============================

function showDamageMessage(
    amount
){


    createFloatingText(

        `-${amount}`,

        "damage"

    );


}



// ============================
// HEAL MESSAGE
// ============================

function showHealMessage(
    amount
){


    createFloatingText(

        `+${amount} ❤️`,

        "heal"

    );


}



// ============================
// BUTTON CLICK EFFECT
// ============================

function buttonPop(
    button
){


    if(!button)
    return;



    button.style.transform =
    "scale(.92)";



    setTimeout(()=>{


        button.style.transform =
        "";


    },100);


}



// ============================
// CONNECT BUTTON EFFECTS
// ============================

if(mineButton){

mineButton.addEventListener(
"click",

()=>{

    buttonPop(
        mineButton
    );

}

);

}



if(attackButton){

attackButton.addEventListener(
"click",

()=>{

    buttonPop(
        attackButton
    );

}

);

}



// ============================
// TOOL INFO
// ============================

function toolInfo(){


    let data =
    materials[tool.material];



    log(
    `
    🛠️ ${tool.material} ${tool.type}
    <br>
    ⚡ Cooldown: ${data.cooldown}s
    <br>
    💪 Power: ${
        tool.type==="Sword"
        ?
        data.damage
        :
        data.mining
    }
    `
    );


}



// ============================
// AUTO SAVE
// ============================

setInterval(()=>{


    saveGame();



},60000);



// ============================
// WELCOME MESSAGE
// ============================

setTimeout(()=>{


    log(
    "⛏️ Start mining and discover rare materials!"
    );


},500);



console.log(
"MS:R Part 10 loaded"
);
/* ==========================================================
   PART 11
   Repair + Cooldown UI + Ore Regeneration
========================================================== */


// ============================
// TOOL REPAIR
// ============================

function repairTool(){

    let repairAmount =
    Math.floor(
        tool.maxDurability * 0.25
    );


    tool.durability += repairAmount;


    if(
        tool.durability >
        tool.maxDurability
    ){

        tool.durability =
        tool.maxDurability;

    }


    updateTool();


    log(
    `🛠️ Repaired tool by ${repairAmount}!`
    );

}



// ============================
// COOLDOWN UI
// ============================

const cooldownBar =
document.getElementById(
    "cooldownBar"
);


const cooldownText =
document.getElementById(
    "cooldownText"
);



function showCooldown(seconds){


    if(!cooldownBar)
    return;



    let total =
    seconds * 1000;


    let start =
    Date.now();



    let timer =
    setInterval(()=>{


        let elapsed =
        Date.now()-start;



        let remaining =
        total-elapsed;



        let percent =
        (remaining/total)*100;



        cooldownBar.value =
        percent;



        if(cooldownText)

        cooldownText.textContent =
        `${(remaining/1000).toFixed(2)}s`;



        if(remaining<=0){


            clearInterval(timer);


            cooldownBar.value=100;


            cooldownText.textContent =
            "Ready!";


        }


    },50);


}



// ============================
// BETTER COOLDOWN START
// ============================

function startCooldown(){


    cooldown=true;


    let time =
    materials[tool.material]
    .cooldown;



    showCooldown(time);



    setTimeout(()=>{


        cooldown=false;


    },

    time*1000);


}



// ============================
// ORE REGENERATION
// ============================

let oreBroken=false;



function regenerateOre(){


    if(!currentOre)
    return;



    if(currentOre.hp<=0){


        oreBroken=true;



        setTimeout(()=>{


            currentOre.hp =
            currentOre.maxHP;



            oreBroken=false;



            updateOre();



            log(
            `${currentOre.name} regenerated!`
            );


        },5000);


    }


}



// ============================
// MINING CHECK
// ============================

function canMine(){


    return (

        player.alive &&

        !cooldown &&

        tool.type==="Pickaxe" &&

        !oreBroken

    );


}



// ============================
// ATTACK CHECK
// ============================

function canAttack(){


    return (

        player.alive &&

        !cooldown &&

        tool.type==="Sword"

    );


}



// ============================
// DEBUG INFO
// ============================

function debugInfo(){


    console.log({

        Player:player,

        Tool:tool,

        Inventory:inventory,

        Ore:currentOre,

        Enemy:currentEnemy

    });


}



console.log(
"MS:R Part 11 loaded"
);
/* ==========================================================
   PART 12
   Materials + Tool Stats + Cooldown Formula
========================================================== */


// ============================
// MATERIAL DATABASE
// ============================

const materials = {

    Stone: {

        rarity:0,

        damage:5,

        mining:5,

        cooldown:0.40,

        durability:20

    },


    Copper: {

        rarity:1,

        damage:8,

        mining:8,

        cooldown:0.35,

        durability:40

    },


    Iron: {

        rarity:2,

        damage:12,

        mining:12,

        cooldown:0.30,

        durability:80

    },


    Gold: {

        rarity:3,

        damage:16,

        mining:10,

        cooldown:0.25,

        durability:60

    },


    Diamond: {

        rarity:4,

        damage:25,

        mining:25,

        cooldown:0.20,

        durability:150

    },


    "Dark Crystal": {

        rarity:5,

        damage:40,

        mining:40,

        cooldown:0.15,

        durability:250

    },


    Guarguantian: {

        rarity:6,

        damage:75,

        mining:75,

        cooldown:0.15,

        durability:500

    }

};



// ============================
// FORMULA VERSION
// (for future balancing)
// ============================

function calculateCooldown(material){


    let rarity =
    materials[material].rarity;



    let cooldown =
    0.40 -
    (rarity * 0.05);



    // Minimum cap

    if(cooldown < 0.15){

        cooldown=0.15;

    }


    return cooldown;


}



// ============================
// APPLY TOOL STATS
// ============================

function applyToolStats(){


    let data =
    materials[tool.material];



    if(!data)
    return;



    tool.damage =
    data.damage;


    tool.miningPower =
    data.mining;


    tool.cooldown =
    calculateCooldown(
        tool.material
    );



    tool.maxDurability =
    data.durability;



    if(
        tool.durability >
        tool.maxDurability
    ){

        tool.durability =
        tool.maxDurability;

    }



    updateTool();


}



// ============================
// SHOW TOOL STATS
// ============================

function showToolStats(){


    let data =
    materials[tool.material];



    log(`

    🛠️ ${tool.material} ${tool.type}

    💥 Damage: ${data.damage}

    ⛏️ Mining: ${data.mining}

    ⏱️ Cooldown: ${tool.cooldown}s

    🛡️ Durability:
    ${tool.durability}/${tool.maxDurability}

    `);


}



// ============================
// APPLY ON START
// ============================

applyToolStats();



console.log(
"MS:R Part 12 loaded"
);
/* ==========================================================
   PART 13
   Crafting System
========================================================== */


// ============================
// CRAFT RECIPES
// ============================

const craftRecipes = {

    Pickaxe:{

        amount:3

    },


    Sword:{

        amount:2

    }

};



// ============================
// CHECK IF MATERIAL CAN CRAFT
// ============================

function canCraftMaterial(material){


    return (

        material !== "Coal" &&

        materials[material] !== undefined

    );


}



// ============================
// CRAFT TOOL
// ============================

function craftTool(type, material){


    if(
        !craftRecipes[type]
    ){

        log(
        "❌ Invalid tool type!"
        );

        return;

    }



    if(
        !canCraftMaterial(material)
    ){

        log(
        "❌ This material cannot make tools!"
        );

        return;

    }



    let required =

    craftRecipes[type].amount;



    let itemName =
    material;



    if(
        inventory[itemName] < required
    ){

        log(
        `❌ Need ${required} ${material}!`
        );

        return;

    }



    // Remove materials

    inventory[itemName] -= required;



    // Create tool

    tool.type =
    type;


    tool.material =
    material;



    tool.maxDurability =
    materials[material].durability;



    tool.durability =
    tool.maxDurability;



    applyToolStats();



    updateInventory();



    updateTool();



    log(

    `🛠️ Crafted ${material} ${type}!`

    );

}



// ============================
// CRAFT BUTTON CONNECTION
// ============================

if(craftButton){


craftButton.onclick=function(){


    let type =
    craftType.value;



    let material =
    craftMaterial.value;



    craftTool(

        type,

        material

    );


};


}



// ============================
// EQUIP EXISTING TOOL
// ============================

function equipTool(type,material){


    tool.type =
    type;


    tool.material =
    material;



    tool.durability =
    materials[material].durability;



    applyToolStats();



    log(

    `⚙️ Equipped ${material} ${type}`

    );

}



console.log(
"MS:R Part 13 loaded"
);
/* ==========================================================
   PART 14
   One Button Mine / Hit System
========================================================== */


// ============================
// UPDATE MAIN ACTION BUTTON
// ============================

function updateActionButton(){


    if(!mineButton)
    return;



    if(tool.type === "Pickaxe"){


        mineButton.textContent =
        "⛏️ MINE";


        mineButton.className =
        "mineMode";


    }


    else if(tool.type === "Sword"){


        mineButton.textContent =
        "⚔️ HIT";


        mineButton.className =
        "attackMode";


    }


}



// ============================
// MAIN ACTION
// ============================

function performAction(){


    if(!player.alive)
    return;



    if(cooldown)
    return;



    if(tool.type==="Pickaxe"){


        mineOre();


    }


    else if(tool.type==="Sword"){


        hitEnemy();


    }


    else{


        log(
        "❌ No usable tool equipped!"
        );


    }


}



// ============================
// MINING FUNCTION
// ============================

function mineOre(){


    if(!currentOre)
    return;



    let damage =
    tool.miningPower;



    currentOre.hp -= damage;



    useDurability();


    miningParticles();



    createFloatingText(

        "-" + damage,

        "damage"

    );



    log(

    `⛏️ Mined ${damage} damage`

    );



    startCooldown();



    if(currentOre.hp <=0){


        breakOre();


    }


}



// ============================
// BREAK ORE
// ============================

function breakOre(){


    let amount =
    dropBonus();



    let item =
    currentOre.drop;



    addItem(

        item,

        amount

    );



    gainXP(5);



    showLootMessage(

        item,

        amount

    );



    lootParticles();



    log(

    `💎 Found ${amount} ${item}!`

    );



    spawnNewOre();


}



// ============================
// SWORD ATTACK
// ============================

function hitEnemy(){


    if(!currentEnemy){


        log(
        "⚔️ No enemy nearby!"
        );


        return;

    }



    let damage =
    calculateDamage(
        tool.damage
    );



    currentEnemy.hp -= damage;



    useDurability();



    screenShake();



    showDamageMessage(
        damage
    );



    startCooldown();



    if(currentEnemy.hp<=0){


        defeatEnemy();


    }


}



// ============================
// BUTTON CONNECTION
// ============================

if(mineButton){


mineButton.onclick=function(){


    performAction();


};


}



// ============================
// REFRESH BUTTON STATE
// ============================

updateActionButton();



console.log(
"MS:R Part 14 loaded"
);
/* ==========================================================
   PART 15
   Enemy System
========================================================== */


// ============================
// ENEMY DATABASE
// ============================

const enemies = [

    {
        name:"🦇 Cave Bat",
        hp:50,
        damage:5,
        cooldown:2.5,
        rarity:0
    },


    {
        name:"🪨 Rock Monster",
        hp:150,
        damage:12,
        cooldown:3,
        rarity:1
    },


    {
        name:"🕷️ Deep Spider",
        hp:300,
        damage:18,
        cooldown:2,
        rarity:2
    },


    {
        name:"🔥 Magma Beast",
        hp:700,
        damage:35,
        cooldown:4,
        rarity:3
    },


    {
        name:"💎 Crystal Guardian",
        hp:1500,
        damage:60,
        cooldown:5,
        rarity:4
    },


    {
        name:"🌌 Guarguantian Fragment",
        hp:5000,
        damage:120,
        cooldown:6,
        rarity:6
    }

];



// ============================
// CURRENT ENEMY
// ============================

let currentEnemy = null;

let enemyCooldown = false;



// ============================
// SPAWN ENEMY
// ============================

function spawnEnemy(){


    let enemy =

    enemies[
        Math.floor(
            Math.random()
            *
            enemies.length
        )
    ];



    currentEnemy = {

        ...enemy,

        maxHP:enemy.hp

    };



    log(

    `${enemy.name} appeared! ⚔️`

    );


    updateEnemyDisplay();


}



// ============================
// ENEMY DISPLAY
// ============================

function updateEnemyDisplay(){


    if(!currentEnemy)
    return;



    oreName.textContent =
    currentEnemy.name;



}



// ============================
// ENEMY ATTACK
// ============================

function enemyAttack(){


    if(
        !currentEnemy ||
        enemyCooldown ||
        !player.alive
    )
    return;



    enemyCooldown=true;



    let damage =
    currentEnemy.damage;



    player.hp -= damage;



    showDamageMessage(
        damage
    );



    log(

    `${currentEnemy.name} dealt ${damage} damage!`

    );



    updateHealth();



    setTimeout(()=>{


        enemyCooldown=false;


    },

    currentEnemy.cooldown*1000);


}



// ============================
// DEFEAT ENEMY
// ============================

function defeatEnemy(){


    if(!currentEnemy)
    return;



    log(

    `🏆 Defeated ${currentEnemy.name}!`

    );



    gainXP(
        currentEnemy.rarity*10 + 10
    );



    currentEnemy=null;



    setTimeout(()=>{


        spawnEnemy();


    },

    3000);


}



// ============================
// RANDOM ENCOUNTERS
// ============================

function enemyEncounter(){


    let chance =
    Math.random();



    if(chance < 0.15){


        spawnEnemy();


    }


}



// ============================
// ENEMY LOOP
// ============================

setInterval(()=>{


    if(player.alive){


        enemyEncounter();


        if(currentEnemy){


            enemyAttack();


        }


    }


},3000);



console.log(
"MS:R Part 15 loaded"
);
/* ==========================================================
   PART 16
   Smelting System
========================================================== */


// ============================
// SMELTING RECIPES
// ============================

const smeltingRecipes = {

    copperOre:{
        result:"Copper",
        time:3
    },


    ironOre:{
        result:"Iron",
        time:4
    },


    goldOre:{
        result:"Gold",
        time:5
    },


    diamondOre:{
        result:"Diamond",
        time:7
    },


    darkCrystalOre:{
        result:"Dark Crystal",
        time:10
    },


    guarguantianOre:{
        result:"Guarguantian",
        time:15
    }

};



// ============================
// SMELTING VARIABLES
// ============================

let smelting=false;

let smeltTimer=null;



// ============================
// START SMELTING
// ============================

function startSmelting(){


    if(smelting)
    {

        log(
        "🔥 Already smelting!"
        );

        return;

    }



    let selected =
    smeltSelect.value;



    if(!selected)
    {

        log(
        "❌ Choose an ore first!"
        );

        return;

    }



    let recipe =
    smeltingRecipes[selected];



    if(!recipe)
    return;



    if(
        inventory[selected] <=0
    )
    {

        log(
        "❌ You don't have that ore!"
        );

        return;

    }



    if(
        inventory.Coal <=0
    )
    {

        log(
        "❌ Need coal fuel!"
        );

        return;

    }



    inventory.Coal--;



    updateInventory();



    smelting=true;



    let progress=0;



    smeltBar.value=0;



    log(
    `🔥 Smelting ${selected}...`
    );



    smeltTimer =
    setInterval(()=>{


        progress++;


        smeltBar.value =
        (progress /
        recipe.time)
        *100;



        if(progress>=recipe.time)
        {


            finishSmelting(
                selected,
                recipe.result
            );


        }


    },1000);


}



// ============================
// FINISH SMELTING
// ============================

function finishSmelting(
    ore,
    result
){


    clearInterval(
        smeltTimer
    );



    smelting=false;



    inventory[ore]--;



    addItem(
        result,
        1
    );



    smeltBar.value=100;



    log(
    `🔥 Smelted ${ore} into ${result}!`
    );


    setTimeout(()=>{


        smeltBar.value=0;


    },1000);



    updateInventory();



}



// ============================
// BUTTON CONNECTION
// ============================

if(smeltButton){


smeltButton.onclick =
startSmelting;


}



console.log(
"MS:R Part 16 loaded"
);
/* ==========================================================
   PART 17
   Save / Load System
========================================================== */


// ============================
// SAVE VERSION
// ============================

const SAVE_VERSION = 1;



// ============================
// SAVE DATA
// ============================

function createSaveData(){


    return {

        version:SAVE_VERSION,


        player:{

            hp:player.hp,

            maxHP:player.maxHP,

            xp:player.xp

        },


        inventory:{

            ...inventory

        },


        tool:{

            type:tool.type,

            material:tool.material,

            durability:tool.durability,

            maxDurability:
            tool.maxDurability

        }


    };


}



// ============================
// SAVE GAME
// ============================

function saveGame(){


    let data =
    createSaveData();



    localStorage.setItem(

        "MSR_SAVE",

        JSON.stringify(data)

    );



    log(
    "💾 Game saved!"
    );


}



// ============================
// LOAD GAME
// ============================

function loadGame(){


    let saved =

    localStorage.getItem(
        "MSR_SAVE"
    );



    if(!saved)
    {

        log(
        "📂 No save found."
        );

        return;

    }



    let data =
    JSON.parse(saved);



    if(
        data.version !== SAVE_VERSION
    )
    {

        log(
        "⚠️ Old save version detected!"
        );

    }



    player.hp =
    data.player.hp;



    player.maxHP =
    data.player.maxHP;



    player.xp =
    data.player.xp;



    inventory =
    data.inventory;



    tool.type =
    data.tool.type;



    tool.material =
    data.tool.material;



    tool.durability =
    data.tool.durability;



    tool.maxDurability =
    data.tool.maxDurability;



    applyToolStats();



    syncAll();



    log(
    "📂 Save loaded!"
    );


}



// ============================
// RESET PROGRESS
// ============================

function resetProgress(){


    player.hp =
    player.maxHP;



    player.xp=0;



    inventory={

        Stone:0,

        Copper:0,

        Iron:0,

        Gold:0,

        Diamond:0,

        "Dark Crystal":0,

        Guarguantian:0,

        Coal:2

    };



    equipTool(
        "Pickaxe",
        "Stone"
    );



    syncAll();



    log(
    "🔄 Progress reset!"
    );


}



// ============================
// RESET EVERYTHING
// ============================

function resetAll(){


    localStorage.removeItem(
        "MSR_SAVE"
    );



    resetProgress();



    log(
    "💀 ALL DATA DELETED!"
    );


}



// ============================
// BUTTON CONNECTIONS
// ============================

if(saveButton){


saveButton.onclick =
saveGame;


}



if(resetProgressButton){


resetProgressButton.onclick =
resetProgress;


}



if(resetAllButton){


resetAll;


}



console.log(
"MS:R Part 17 loaded"
);
/* ==========================================================
   PART 18
   Legendary Events + Particles
========================================================== */


// ============================
// RARE EVENT CHANCES
// ============================

const events = [

    {
        chance:0.05,

        message:
        "✨ You found a hidden cave!",

        reward:"Coal"

    },


    {
        chance:0.02,

        message:
        "💎 A crystal vein appeared!",

        reward:"Diamond"

    },


    {
        chance:0.005,

        message:
        "🌌 GUAR GUANTIAN ENERGY DETECTED!",

        reward:"Guarguantian"

    }

];



// ============================
// RANDOM EVENT CHECK
// ============================

function checkRareEvent(){


    let roll =
    Math.random();



    let total=0;



    for(
        let event of events
    ){


        total += event.chance;



        if(
            roll < total
        ){


            log(
            event.message
            );



            addItem(
                event.reward,
                1
            );



            createParticles(
                "✨"
            );



            return;

        }

    }


}



// ============================
// PARTICLE CREATOR
// ============================

function createParticles(
    emoji
){


    let container =
    document.getElementById(
        "floatingContainer"
    );



    if(!container)
    return;



    for(
        let i=0;
        i<12;
        i++
    ){


        let particle =
        document.createElement(
            "div"
        );



        particle.textContent =
        emoji;



        particle.className =
        "particle";



        particle.style.left =
        Math.random()*100
        +"%";



        particle.style.top =
        "50%";



        particle.style.transform =
        `rotate(${Math.random()*360}deg)`;



        container.appendChild(
            particle
        );



        setTimeout(()=>{


            particle.remove();


        },1200);


    }


}



// ============================
// LEGENDARY ORE CHECK
// ============================

function checkLegendaryOre(){


    if(
        !currentOre
    )
    return;



    if(
        currentOre.drop ===
        "Guarguantian"
    ){


        log(
        "🌌 A legendary ore pulses with energy..."
        );



        createParticles(
            "🌌"
        );


    }


}



// ============================
// LUCK BONUS
// ============================

let luck = 0;



function addLuck(amount){


    luck += amount;



    log(
    `🍀 Luck increased by ${amount}`
    );


}



// ============================
// BETTER DROP CALCULATION
// ============================

function dropBonus(){


    let amount=1;



    let roll =
    Math.random();



    if(
        roll < luck/100
    ){

        amount++;

    }



    return amount;


}



// ============================
// EVENT LOOP
// ============================

setInterval(()=>{


    if(player.alive)
    {

        checkRareEvent();

    }


},15000);



console.log(
"MS:R Part 18 loaded"
);
/* ==========================================================
   PART 19
   Balance System + Rarity
========================================================== */


// ============================
// ORE DATABASE
// ============================

const oreDatabase = {

    Stone:{

        chance:60,

        xp:1,

        rarity:0

    },


    Copper:{

        chance:25,

        xp:5,

        rarity:1

    },


    Iron:{

        chance:10,

        xp:12,

        rarity:2

    },


    Gold:{

        chance:4,

        xp:25,

        rarity:3

    },


    Diamond:{

        chance:0.9,

        xp:50,

        rarity:4

    },


    "Dark Crystal":{

        chance:0.09,

        xp:150,

        rarity:5

    },


    Guarguantian:{

        chance:0.01,

        xp:1000,

        rarity:6

    }

};



// ============================
// RANDOM ORE GENERATION
// ============================

function generateOre(){


    let roll =
    Math.random()*100;



    let current=0;



    for(
        let ore in oreDatabase
    ){


        current +=
        oreDatabase[ore].chance;



        if(
            roll <= current
        ){


            return ore;


        }


    }



    return "Stone";


}



// ============================
// XP SYSTEM
// ============================

let xpNeeded = 100;



function gainXP(amount){


    player.xp += amount;



    createFloatingText(

        `+${amount} XP`,

        "xp"

    );



    while(
        player.xp >= xpNeeded
    ){


        player.xp -= xpNeeded;


        levelUp();



    }



    updateXP();


}



// ============================
// PLAYER LEVEL
// ============================

function levelUp(){


    player.level++;



    xpNeeded =
    Math.floor(
        xpNeeded * 1.25
    );



    player.maxHP += 5;


    player.hp =
    player.maxHP;



    log(

    `⭐ Level ${player.level} reached!`

    );


    createParticles(
        "⭐"
    );


}



// ============================
// RARITY MULTIPLIER
// ============================

function rarityMultiplier(
    rarity
){


    return 1 +
    (rarity * 0.25);


}



// ============================
// RARE DROP BONUS
// ============================

function calculateRareDrop(
    ore
){


    let data =
    oreDatabase[ore];



    if(!data)
    return 1;



    return Math.floor(

        rarityMultiplier(
            data.rarity
        )

    );


}



// ============================
// NEW ORE SPAWN
// ============================

function spawnNewOre(){


    let ore =
    generateOre();



    currentOre={


        name:ore,


        drop:ore,


        hp:
        50 +
        (
            oreDatabase[ore]
            .rarity
            *
            100
        ),



        maxHP:
        50 +
        (
            oreDatabase[ore]
            .rarity
            *
            100
        )


    };



    log(
    `⛏️ New ore found: ${ore}`
    );


    updateOre();



}



// ============================
// STARTING LEVEL
// ============================

if(!player.level){

    player.level=1;

}



console.log(
"MS:R Part 19 loaded"
);
/* ==========================================================
   PART 20
   Final Forge - Game Initialization
========================================================== */


// ============================
// GAME INITIALIZATION
// ============================

function initGame(){


    console.log(
    "⛏️ Starting Mineshaft Shenanigans: Reforged..."
    );



    // Load save first

    loadGame();



    // Apply tool data

    applyToolStats();



    // Create first ore

    if(!currentOre){

        spawnNewOre();

    }



    // Create enemy chance

    if(!currentEnemy){

        enemyEncounter();

    }



    // Update everything

    syncAll();



    updateActionButton();



    updateCooldown();



    log(
    "⛏️ Welcome to the mines!"
    );


}



// ============================
// SAFETY CHECKS
// ============================

function safetyCheck(){


    if(!player.hp)

        player.hp =
        player.maxHP;



    if(
        tool.durability <=0
    ){

        equipTool(
            "Pickaxe",
            "Stone"
        );

    }



    if(
        !inventory.Coal
    ){

        inventory.Coal=0;

    }



}



// ============================
// AUTO BACKUP SAVE
// ============================

setInterval(()=>{


    if(player.alive){


        saveGame();



    }


},30000);



// ============================
// START GAME
// ============================

window.onload=function(){

    alert("1")

    safetyCheck();

    alert("2")

    initGame();

    alert("3")

};



console.log(
"MS:R FINAL FORGE LOADED 🔥"
);