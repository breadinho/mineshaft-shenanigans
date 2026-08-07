console.log("JS STARTED");

[ 7 августа 2026 г. 9:41 ] ⁨Максим⁩: /* ==========================================
   MINESHAFT SHENANIGANS: REFORGED
   script.js - Part 1
   Variables & Setup
========================================== */

// =====================
// Player
// =====================

let playerHP = 100;
let maxPlayerHP = 100;

let xp = 0;

let enemyProtection = false;

// =====================
// Tool
// =====================

let currentTool = "pickaxe";

let toolTier = 1;

let toolMaterial = "Stone";

let toolCooldown = 0.35;

let toolDamage = 20;

let toolDurability = 20;
let maxToolDurability = 20;

// =====================
// Sword
// =====================

let swordDamage = 20;

let swordDurability = 15;
let maxSwordDurability = 15;

// =====================
// Coal
// =====================

let fuelSeconds = 30;

// Starts with 2 coal

// =====================
// Inventory
// =====================

const inventory = {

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

// =====================
// Statistics
// =====================

const stats = {

    total:0,

    stone:0,

    copper:0,

    coal:0,

    iron:0,

    gold:0,

    diamond:0,

    darkCrystal:0,

    guarguantian:0

};

// =====================
// Ore
// =====================

let currentOre = null;

let oreHP = 0;

let oreMaxHP = 0;

let oreVariant = "Normal";

// =====================
// Enemy
// =====================

let enemy = null;

let enemyHP = 0;

let enemyMaxHP = 0;

let enemyStunned = false;

// =====================
// Cooldowns
// =====================

let canHit = true;

let regenTimer = null;

let respawnTimer = null;

// =====================
// Elements
// =====================

const oreEmoji = document.getElementById("oreEmoji");
const oreName = document.getElementById("oreName");

const oreHPBar = document.getElementById("oreHPBar");
const oreHPText = document.getElementById("oreHPText");

const mineButton = document.getElementById("mineButton");
const attackButton = document.getElementById("attackButton");

const toolName = document.getElementById("toolName");

const toolDurabilityBar =
document.getElementById("toolDurabilityBar");

const toolDurabilityText =
document.getElementById("toolDurabilityText");

const cooldownBar =
document.getElementById("cooldownBar");

const cooldownText =
document.getElementById("cooldownText");

const hpBar =
document.getElementById("playerHPBar");

const hpText =
document.getElementById("playerHPText");

const xpText =
document.getElementById("xpText");

const gameLog =
document.getElementById("gameLog");

// =====================
// Start
// =====================

updateUI();

generateOre();

log("⛏️ Welcome to MINESHAFT SHENANIGANS: REFORGED!");

log("🔥 You start with 2 Coal.");

log("🪨 Equipped: Stone Pickaxe.");
/* ==========================================
   script.js - Part 2
   Ore Generation
========================================== */

const ores = [

{
    name:"Stone",
    emoji:"◾",
    chance:65,
    rarity:1
},

{
    name:"Copper Ore",
    emoji:"🟫",
    chance:15,
    rarity:2
},

{
    name:"Coal",
    emoji:"⚫",
    chance:12.5,
    rarity:3
},

{
    name:"Iron Ore",
    emoji:"⬜",
    chance:8.5,
    rarity:4
},

{
    name:"Gold Ore",
    emoji:"🟨",
    chance:7.5,
    rarity:5
},

{
    name:"Diamond Ore",
    emoji:"💎",
    chance:7.5,
    rarity:6
},

{
    name:"Dark Crystal Ore",
    emoji:"🟣",
    chance:2.99,
    rarity:7
},

{
    name:"Guarguantian Ore",
    emoji:"🌌",
    chance:0.01,
    rarity:8
}

];

// =====================
// Generate Ore
// =====================

function generateOre(){

    enemy = null;

    let roll = Math.random()*100;

    let total = 0;

    for(const ore of ores){

        total += ore.chance;

        if(roll <= total){

            currentOre = ore;

            break;

        }

    }

    generateVariant();

}

// =====================
// Variant
// =====================

function generateVariant(){

    let roll = Math.random()*100;

    if(roll<=75){

        oreVariant="Normal";

    }

    else if(roll<=95){

        oreVariant="Crystal";

    }

    else{

        oreVariant="Heart";

    }

    setupOre();

}

// =====================
// Setup Ore
// =====================

function setupOre(){

    oreHP = calculateOreHP(currentOre);

    oreMaxHP = oreHP;

    oreEmoji.textContent =
    getOreEmoji(currentOre);

    oreName.textContent =
    currentOre.name +
    " (" +
    oreVariant +
    ")";

    oreHPBar.max = oreMaxHP;

    oreHPBar.value = oreHP;

    oreHPText.textContent =
    oreHP +
    " / " +
    oreMaxHP +
    " HP";

}

// =====================
// HP
// =====================

function calculateOreHP(ore){

    if(ore.name==="Stone"){

        return 75;

    }

    if(ore.name==="Guarguantian Ore"){

        return 7500;

    }

    return 75 + (125 * ore.rarity);

}

// =====================
// Emoji
// =====================

function getOreEmoji(ore){

    if(oreVariant==="Normal"){

        return ore.emoji;

    }

    if(oreVariant==="Crystal"){

        switch(ore.name){

            case"Stone":

                return"◼️";

            case"Gold Ore":

                return"🧡";

            case"Guarguantian Ore":

                return"🖤";

            default:

                return"♦";

        }

    }

    switch(ore.name){

        case"Stone":

            return"🩶";

        case"Gold Ore":

            return"💛";

        case"Guarguantian Ore":

            return"🖤";

        default:

            return"❤️";

    }

}
/* ==========================================
   script.js - Part 3
   Mining System
========================================== */

// =====================
// Events
// =====================

mineButton.addEventListener("click", mine);

oreEmoji.addEventListener("click", mine);

// =====================
// Mine
// =====================

function mine(){

    if(!canHit) return;

    if(enemy) return;

    if(!currentOre) return;

    if(!canMine(currentOre.rarity)){

        log("⛏️ Your pickaxe can't mine this!");

        return;

    }

    startCooldown();

    let damage = toolDamage;

    let effectRoll = Math.random()*100;

    if(effectRoll <= 5){

        damage *= 2.75;

        showCritical();

    }

    else if(effectRoll <= 20){

        damage *= 1.5;

        showLucky();

    }

    damage = Math.floor(damage);

    oreHP -= damage;

    if(oreHP < 0){

        oreHP = 0;

    }

    oreHPBar.value = oreHP;

    oreHPText.textContent =
    oreHP + " / " + oreMaxHP + " HP";

    toolDurability--;

    updateToolDurability();

    if(oreHP <= 0){

        collectOre();

    }

}

// =====================
// Can Mine?
// =====================

function canMine(rarity){

    // Stone pickaxe = rarity 1
    // Can mine its own tier +2 rarities

    return rarity <= toolTier + 2;

}

// =====================
// Collect Ore
// =====================

function collectOre(){

    let amount = 1;

    if(oreVariant === "Crystal"){

        amount =
        currentOre.name === "Guarguantian Ore"
        ? 2
        : 2;

    }

    else if(oreVariant === "Heart"){

        amount =
        currentOre.name === "Guarguantian Ore"
        ? 2
        : 3;

    }

    giveOre(amount);

    let gainedXP = Math.pow(5, currentOre.rarity);

    if(oreVariant === "Crystal"){

        gainedXP *= 1.5;

    }

    else if(oreVariant === "Heart"){

        gainedXP *= 2;

    }

    gainedXP = Math.floor(gainedXP);

    xp += gainedXP;

    stats.total++;

    xpText.textContent =
    xp + " XP";

    showXP(gainedXP);

    log("⛏️ Mined " +
        currentOre.name +
        "!");

    spawnNext();

}

// =====================
// Inventory
// =====================

function giveOre(amount){

    switch(currentOre.name){

        case "Stone":

            inventory.stone += amount;
            stats.stone++;
            break;

        case "Copper Ore":

            inventory.copperOre += amount;
            stats.copper++;
            break;

        case "Coal":

            inventory.coal += amount;
            stats.coal++;
            break;

        case "Iron Ore":

            inventory.ironOre += amount;
            stats.iron++;
            break;

        case "Gold Ore":

            inventory.goldOre += amount;
            stats.gold++;
            break;

        case "Diamond Ore":

            inventory.diamondOre += amount;
            stats.diamond++;
            break;

        case "Dark Crystal Ore":

            inventory.darkCrystalOre += amount;
            stats.darkCrystal++;
            break;

        case "Guarguantian Ore":

            inventory.guarguantianOre += amount;
            stats.guarguantian++;
            break;

    }

    updateInventory();

}

// =====================
// Next Spawn
// =====================

function spawnNext(){

    if(Math.random() < 0.20){

        spawnEnemy();

    }

    else{

        generateOre();

    }

}
/* ==========================================
   script.js - Part 5A
   Tools & Crafting
========================================== */

// =====================
// Tool Stats
// =====================

const toolStats = {

    Stone:{
        damage:20,
        durability:20,
        tier:1
    },

    Copper:{
        damage:55,
        durability:45,
        tier:2
    },

    Iron:{
        damage:90,
        durability:70,
        tier:3
    },

    Gold:{
        damage:125,
        durability:95,
        tier:4
    },

    Diamond:{
        damage:160,
        durability:120,
        tier:5
    },

    "Dark Crystal":{
        damage:195,
        durability:145,
        tier:6
    },

    Guarguantian:{
        damage:230,
        durability:170,
        tier:7
    }

};

// =====================
// Change Tool
// =====================

changeButton.addEventListener(
    "click",
    changeTool
);

function changeTool(){

    if(currentTool==="pickaxe"){

        currentTool="sword";

    }

    else{

        currentTool="pickaxe";

    }

    toolName.textContent=
        toolMaterial+
        " "+
        (currentTool==="pickaxe"
        ? "Pickaxe"
        : "Sword");

    updateToolDurability();

}

// =====================
// Craft Tool
// =====================

craftButton.addEventListener(
    "click",
    craftTool
);

function craftTool(){

    const material=
        document.getElementById(
            "craftMaterial"
        ).value;

    if(!toolStats[material]){

        log("❌ Invalid material!");

        return;

    }

    const stats=
        toolStats[material];

    toolMaterial=material;

    toolTier=stats.tier;

    toolDamage=stats.damage;

    swordDamage=stats.damage;

    maxToolDurability=
        stats.durability;

    toolDurability=
        maxToolDurability;

    maxSwordDurability=
        stats.durability;

    swordDurability=
        maxSwordDurability;

    toolName.textContent=
        material+
        " "+
        (currentTool==="pickaxe"
        ? "Pickaxe"
        : "Sword");

    updateToolDurability();

    log(
        "🛠️ Crafted "+
        material+
        " "+
        (currentTool==="pickaxe"
        ? "Pickaxe!"
        : "Sword!")
    );

}

// =====================
// Durability
// =====================

function updateToolDurability(){

    if(currentTool==="pickaxe"){

        toolDurabilityBar.max=
            maxToolDurability;

        toolDurabilityBar.value=
            toolDurability;

        toolDurabilityText.textContent=
            toolDurability+
            " / "+
            maxToolDurability;

    }

    else{

        toolDurabilityBar.max=
            maxSwordDurability;

        toolDurabilityBar.value=
            swordDurability;

        toolDurabilityText.textContent=
            swordDurability+
            " / "+
            maxSwordDurability;

    }

}
/* ==========================================
   script.js - Part 5B
   Smelting & UI Helpers
========================================== */

// =====================
// Smelting
// =====================

smeltButton.addEventListener(
    "click",
    smeltOre
);

function smeltOre(){

    const ore =
    document.getElementById(
        "smeltSelect"
    ).value;


    // Coal only activates when smelting
    if(inventory.coal <= 0){

        log("❌ You need Coal!");

        return;

    }


    if(!inventory[ore] ||
       inventory[ore] <= 0){

        log("❌ You don't have this ore!");

        return;

    }


    inventory.coal--;


    switch(ore){

        case "copperOre":

            inventory.copperOre--;

            inventory.copper++;

            break;


        case "ironOre":

            inventory.ironOre--;

            inventory.iron++;

            break;


        case "goldOre":

            inventory.goldOre--;

            inventory.gold++;

            break;


        case "diamondOre":

            inventory.diamondOre--;

            inventory.diamond++;

            break;


        case "darkCrystalOre":

            inventory.darkCrystalOre--;

            inventory.darkCrystal++;

            break;


        case "guarguantianOre":

            inventory.guarguantianOre--;

            inventory.guarguantian++;

            break;


        default:

            log("❌ Cannot smelt this!");

            inventory.coal++;

            return;

    }


    log(
        "🔥 Smelted "+
        ore+
        "!"
    );


    updateInventory();

}


// =====================
// Inventory UI
// =====================

function updateInventory(){

    const ids = {

        stone:"stoneCount",

        copperOre:"copperOreCount",
        copper:"copperCount",

        coal:"coalCount",

        ironOre:"ironOreCount",
        iron:"ironCount",

        goldOre:"goldOreCount",
        gold:"goldCount",

        diamondOre:"diamondOreCount",
        diamond:"diamondCount",

        darkCrystalOre:"darkCrystalOreCount",
        darkCrystal:"darkCrystalCount",

        guarguantianOre:"guarguantianOreCount",
        guarguantian:"guarguantianCount"

    };


    for(let item in ids){

        const element =
        document.getElementById(
            ids[item]
        );


        if(element){

            element.textContent =
            inventory[item];

        }

    }

}


// =====================
// HP UI
// =====================

function updateHP(){

    hpBar.value =
        playerHP;


    hpText.textContent =
        playerHP+
        " / "+
        maxPlayerHP;

}


// =====================
// XP UI
// =====================

function updateXP(){

    xpText.textContent =
        xp+
        " XP";

}


// =====================
// Game Log
// =====================

function log(message){

    if(!gameLog)
        return;


    gameLog.innerHTML +=
        "<br>"+
        message;


    gameLog.scrollTop =
        gameLog.scrollHeight;

}


// =====================
// Initial UI Refresh
// =====================

function updateUI(){

    updateHP();

    updateXP();

    updateInventory();

    updateToolDurability();

}
/* ==========================================
   script.js - Part 6A
   Save / Load / Reset
========================================== */

// =====================
// Save Data
// =====================

function getSaveData(){

    return {

        playerHP,
        xp,

        inventory,

        toolMaterial,
        toolTier,
        toolDamage,

        toolDurability,
        maxToolDurability,

        swordDamage,
        swordDurability,
        maxSwordDurability,

        currentTool,

        stats

    };

}


// =====================
// Save Game
// =====================

saveButton.addEventListener(
    "click",
    saveGame
);


function saveGame(){

    const data =
        JSON.stringify(
            getSaveData()
        );


    localStorage.setItem(
        "mineshaftSave",
        data
    );


    log("💾 Game saved!");

}


// =====================
// Load Game
// =====================

function loadGame(){

    const saved =
        localStorage.getItem(
            "mineshaftSave"
        );


    if(!saved){

        log("❌ No save found!");

        return;

    }


    const data =
        JSON.parse(saved);


    playerHP =
        data.playerHP ?? 100;


    xp =
        data.xp ?? 0;


    Object.assign(
        inventory,
        data.inventory
    );


    Object.assign(
        stats,
        data.stats
    );


    toolMaterial =
        data.toolMaterial ?? "Stone";


    toolTier =
        data.toolTier ?? 1;


    toolDamage =
        data.toolDamage ?? 20;


    toolDurability =
        data.toolDurability ?? 20;


    maxToolDurability =
        data.maxToolDurability ?? 20;


    swordDamage =
        data.swordDamage ?? 20;


    swordDurability =
        data.swordDurability ?? 15;


    maxSwordDurability =
        data.maxSwordDurability ?? 15;


    currentTool =
        data.currentTool ?? "pickaxe";


    updateUI();


    log("📂 Save loaded!");

}


// =====================
// Auto Load
// =====================

window.addEventListener(
    "load",
    ()=>{

        loadGame();

        generateOre();

    }
);


// =====================
// Reset Progress
// =====================

resetProgressButton.addEventListener(
    "click",
    resetProgress
);


function resetProgress(){

    playerHP = 100;

    xp = 0;


    for(let item in inventory){

        inventory[item]=0;

    }


    inventory.coal = 2;


    toolMaterial="Stone";

    toolTier=1;

    toolDamage=20;


    toolDurability=20;

    maxToolDurability=20;


    swordDamage=20;

    swordDurability=15;

    maxSwordDurability=15;


    currentTool="pickaxe";


    updateUI();


    log("🔄 Progress reset!");

}


// =====================
// Reset ALL
// =====================

resetAllButton.addEventListener(
    "click",
    resetAll
);


function resetAll(){

    localStorage.removeItem(
        "mineshaftSave"
    );


    resetProgress();


    for(let key in stats){

        stats[key]=0;

    }


    log(
        "💥 ALL DATA RESET!"
    );

}
/* ==========================================
   script.js - Part 6B
   Final Systems
========================================== */


/* =====================
   Player Item Cooldown
===================== */

function getItemCooldown(){

    // rarer material = lower cooldown

    let rarityBonus =
        (toolTier - 1) * 0.05;


    let cooldown =
        0.4 - rarityBonus;


    // minimum cooldown

    if(cooldown < 0.15){

        cooldown = 0.15;

    }


    return cooldown;

}


function startCooldown(){

    canHit=false;


    let cd =
        getItemCooldown();


    cooldownBar.max =
        cd;


    cooldownBar.value =
        cd;


    cooldownText.textContent =
        "Cooldown";


    let timer =
        setInterval(()=>{


            cd -= 0.05;


            if(cd <= 0){

                clearInterval(timer);

                canHit=true;

                cooldownBar.value=0;

                cooldownText.textContent =
                "Ready!";

                return;

            }


            cooldownBar.value =
                cd;


        },50);

}



/* =====================
   Enemy Data
===================== */

const enemyStats = {

    Slime:{

        damage:10,

        cooldown:1.5

    },


    Zombie:{

        damage:18,

        cooldown:1.2

    },


    Skeleton:{

        damage:24,

        cooldown:1.15

    },


    Spider:{

        damage:25,

        cooldown:0.8

    }

};



let enemyAttackTimer=null;


/* =====================
   Enemy Attack Loop
===================== */

function startEnemyAttack(){

    if(!enemy)
        return;


    if(enemyAttackTimer){

        clearInterval(enemyAttackTimer);

    }


    let data =
        enemyStats[enemy.name];


    enemyAttackTimer =
    setInterval(()=>{


        if(!enemy)
            return;


        if(enemyStunned)
            return;


        damagePlayer(
            data.damage
        );


    }, data.cooldown * 1000);

}



/* =====================
   Player Damage
===================== */

function damagePlayer(amount){

    playerHP -= amount;


    if(playerHP < 0){

        playerHP=0;

    }


    updateHP();

    resetRegen();


    showDamage(amount);


    if(playerHP<=0){

        playerDeath();

    }

}



/* =====================
   Better Regen
===================== */

let regenInterval=null;


function resetRegen(){

    if(regenInterval){

        clearInterval(regenInterval);

    }


    regenInterval=null;


    setTimeout(()=>{


        regenInterval =
        setInterval(()=>{


            if(playerHP >= maxPlayerHP){

                return;

            }


            playerHP += 2;


            if(playerHP > maxPlayerHP){

                playerHP=maxPlayerHP;

            }


            updateHP();

            showHeal(2);


        },250);


    },8000);

}



/* =====================
   Floating Effects
===================== */

function createFloat(text, type){


    let popup =
    document.createElement("div");


    popup.textContent=text;


    popup.className =
    type;


    popup.style.left =
    Math.random()*70 + "%";


    popup.style.top =
    "55%";


    document
    .getElementById(
        "floatingContainer"
    )
    .appendChild(popup);



    setTimeout(()=>{

        popup.remove();

    },800);

}



function showCritical(){

    createFloat(
        "💥",
        "criticalHitPopup"
    );

}


function showLucky(){

    createFloat(
        "💫",
        "luckyHitPopup"
    );

}


function showDamage(amount){

    createFloat(
        "-"+amount,
        "damagePopup"
    );

}


function showHeal(amount){

    createFloat(
        "+"+amount,
        "healPopup"
    );

}


function showXP(amount){

    createFloat(
        "+"+amount+" XP",
        "xpPopup"
    );

}



/* =====================
   Enemy Spawn Hook
===================== */

// when spawnEnemy runs,
// call startEnemyAttack()

const oldSpawnEnemy =
spawnEnemy;


spawnEnemy=function(){

    oldSpawnEnemy();

    startEnemyAttack();

};

console.log("JS FINISHED");