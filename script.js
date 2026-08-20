/* ==========================================================
   MINESHAFT SHENANIGANS: REFORGED v2.0
   script.js
========================================================== */

"use strict";

/* ==========================================================
   ORES
========================================================== */

const ORES = {

    stone: {
        name: "Stone",
        emoji: "🪨",
        type: "Ore",
        hp: 75,
        xp: 5,
        rarity: 1,
        oreKey: "stone"
    },

    copperOre: {
        name: "Copper Ore",
        emoji: "🟫",
        type: "Ore",
        hp: 200,
        xp: 25,
        rarity: 2,
        oreKey: "copperOre"
    },

    coalOre: {
        name: "Coal",
        emoji: "⚫",
        type: "Ore",
        hp: 150,
        xp: 10,
        rarity: 1.5,
        oreKey: "coal"
    },

    ironOre: {
        name: "Iron Ore",
        emoji: "⬜",
        type: "Ore",
        hp: 325,
        xp: 125,
        rarity: 3,
        oreKey: "ironOre"
    },

    goldOre: {
        name: "Gold Ore",
        emoji: "🟨",
        type: "Ore",
        hp: 450,
        xp: 625,
        rarity: 4,
        oreKey: "goldOre"
    },

    diamondOre: {
        name: "Diamond Ore",
        emoji: "💎",
        type: "Ore",
        hp: 575,
        xp: 3125,
        rarity: 5,
        oreKey: "diamondOre"
    },

    darkCrystalOre: {
        name: "Dark Crystal Ore",
        emoji: "🟣",
        type: "Ore",
        hp: 700,
        xp: 15625,
        rarity: 6,
        oreKey: "darkCrystalOre"
    },

    guarguantianOre: {
        name: "Guarguantian Ore",
        emoji: "🌌",
        type: "Ore",
        hp: 7500,
        xp: 78125,
        rarity: 7,
        oreKey: "guarguantianOre"
    }

};


/* ==========================================================
   ORE SPAWN CHANCES
========================================================== */

const ORE_CHANCES = [
    { key: "stone", chance: 48.5 },
    { key: "copperOre", chance: 15 },
    { key: "coalOre", chance: 12.5 },
    { key: "ironOre", chance: 8.5 },
    { key: "goldOre", chance: 7.5 },
    { key: "diamondOre", chance: 7.5 },
    { key: "darkCrystalOre", chance: 2.99 },
    { key: "guarguantianOre", chance: 0.01 }
];


/* ==========================================================
   TOOLS
   DAMAGE VALUES = YOUR 4× VALUES
========================================================== */

const TOOL_MATERIALS = {

    stone: {
        name: "Stone",
        emoji: "🪨",
        pickaxePower: 20,
        swordDamage: 80,
        pickaxeDurability: 20,
        swordDurability: 15,
        cooldown: 0.40
    },

    copper: {
        name: "Copper",
        emoji: "🔶",
        pickaxePower: 32,
        swordDamage: 112,
        pickaxeDurability: 40,
        swordDurability: 35,
        cooldown: 0.35
    },

    iron: {
        name: "Iron",
        emoji: "⬜",
        pickaxePower: 48,
        swordDamage: 144,
        pickaxeDurability: 60,
        swordDurability: 55,
        cooldown: 0.30
    },

    gold: {
        name: "Gold",
        emoji: "⚜️",
        pickaxePower: 68,
        swordDamage: 180,
        pickaxeDurability: 80,
        swordDurability: 75,
        cooldown: 0.26
    },

    diamond: {
        name: "Diamond",
        emoji: "💎",
        pickaxePower: 100,
        swordDamage: 240,
        pickaxeDurability: 100,
        swordDurability: 95,
        cooldown: 0.22
    },

    darkCrystal: {
        name: "Dark Crystal",
        emoji: "◼️",
        pickaxePower: 140,
        swordDamage: 320,
        pickaxeDurability: 130,
        swordDurability: 125,
        cooldown: 0.18
    },

    guarguantian: {
        name: "Guarguantian",
        emoji: "🌌🌀",
        pickaxePower: 200,
        swordDamage: 440,
        pickaxeDurability: 180,
        swordDurability: 175,
        cooldown: 0.14
    }

};


/* ==========================================================
   INVENTORY
========================================================== */

let inventory = {

    stone: 0,

    copperOre: 0,
    copper: 0,

    coal: 2,

    ironOre: 0,
    iron: 0,

    goldOre: 0,
    gold: 0,

    diamondOre: 0,
    diamond: 0,

    darkCrystalOre: 0,
    darkCrystal: 0,

    guarguantianOre: 0,
    guarguantian: 0

};


/* ==========================================================
   TOOL INVENTORY
========================================================== */

let toolInventory = {

    pickaxes: {},

    swords: {}

};


/* ==========================================================
   CREATE TOOL INVENTORY
========================================================== */

function createToolInventory() {

    for (const material of Object.keys(TOOL_MATERIALS)) {

        if (!toolInventory.pickaxes[material]) {

            toolInventory.pickaxes[material] = {
                owned: false,
                durability: 0
            };

        }

        if (!toolInventory.swords[material]) {

            toolInventory.swords[material] = {
                owned: false,
                durability: 0
            };

        }

    }

    /* Starter tools */

    toolInventory.pickaxes.stone.owned = true;

    if (toolInventory.pickaxes.stone.durability <= 0) {

        toolInventory.pickaxes.stone.durability =
            TOOL_MATERIALS.stone.pickaxeDurability;

    }

    toolInventory.swords.stone.owned = true;

    if (toolInventory.swords.stone.durability <= 0) {

        toolInventory.swords.stone.durability =
            TOOL_MATERIALS.stone.swordDurability;

    }

}


/* ==========================================================
   EQUIPPED TOOLS
========================================================== */

let equippedPickaxe = "stone";
let equippedSword = "stone";


/* ==========================================================
   PLAYER
========================================================== */

let player = {

    level: 1,
    xp: 0,
    xpNeeded: 100,

    hp: 100,
    maxHP: 100,

    totalOres: 0,

    stats: {

        stone: 0,
        copperOre: 0,
        coal: 0,
        ironOre: 0,
        goldOre: 0,
        diamondOre: 0,
        darkCrystalOre: 0,
        guarguantianOre: 0

    }

};


/* ==========================================================
   GAME STATE
========================================================== */

let currentOre = null;
let currentOreHP = 0;
let currentOreMaxHP = 0;

let cooldownActive = false;
let cooldownTimer = null;

let gameStarted = false;

let respawnProtected = false;
let respawnInterval = null;

let smelting = false;


/* ==========================================================
   DOM
========================================================== */

const $ = id => document.getElementById(id);

const actionButton = $("actionButton");
const changeToolButton = $("changeToolButton");

const targetEmoji = $("targetEmoji");
const targetName = $("targetName");
const targetType = $("targetType");

const targetHPBar = $("targetHPBar");
const targetHPText = $("targetHPText");

const targetInfoName = $("targetInfoName");
const targetInfoType = $("targetInfoType");
const targetInfoHealth = $("targetInfoHealth");

const toolName = $("toolName");
const toolDisplay = $("toolDisplay");
const toolPower = $("toolPower");
const toolCooldown = $("toolCooldown");

const toolDurabilityBar = $("toolDurabilityBar");
const toolDurabilityText = $("toolDurabilityText");

const cooldownBar = $("cooldownBar");
const cooldownText = $("cooldownText");

const playerLevel = $("playerLevel");
const xpText = $("xpText");
const xpBar = $("xpBar");

const playerHPBar = $("playerHPBar");
const playerHPText = $("playerHPText");

const gameLog = $("gameLog");

const smeltSelect = $("smeltSelect");
const smeltButton = $("smeltButton");
const smeltBar = $("smeltBar");
const fuelText = $("fuelText");

const craftType = $("craftType");
const craftMaterial = $("craftMaterial");
const recipePreview = $("recipePreview");
const craftButton = $("craftButton");

const deathScreen = $("deathScreen");
const respawnButton = $("respawnButton");
const respawnShield = $("respawnShield");
const respawnTimer = $("respawnTimer");

const loadingScreen = $("loadingScreen");
const loadingBar = $("loadingBar");
const loadingText = $("loadingText");


/* ==========================================================
   UTILITY
========================================================== */

function formatNumber(number) {

    return Number(number).toLocaleString();

}


function log(message, type = "logSystem") {

    if (!gameLog) return;

    const entry = document.createElement("div");

    entry.className = `logEntry ${type}`;

    entry.textContent = message;

    gameLog.appendChild(entry);

    gameLog.scrollTop = gameLog.scrollHeight;

}


function showPopup(id, text) {

    const popup = $(id);

    if (!popup) return;

    popup.textContent = text;

    popup.classList.remove("hidden");
    popup.classList.remove("fadeIn");

    void popup.offsetWidth;

    popup.classList.add("fadeIn");

    setTimeout(() => {

        popup.classList.add("hidden");

    }, 900);

}


function shake(element, className = "shakeSmall") {

    if (!element) return;

    element.classList.remove(className);

    void element.offsetWidth;

    element.classList.add(className);

    setTimeout(() => {

        element.classList.remove(className);

    }, 400);

}


/* ==========================================================
   TOOL HELPERS
========================================================== */

function getPickaxe() {

    return TOOL_MATERIALS[equippedPickaxe];

}


function getSword() {

    return TOOL_MATERIALS[equippedSword];

}


function getPickaxeDurability() {

    return toolInventory.pickaxes[equippedPickaxe].durability;

}


function getSwordDurability() {

    return toolInventory.swords[equippedSword].durability;

}


/* ==========================================================
   GET OWNED USABLE TOOLS
========================================================== */

function getOwnedPickaxes() {

    return Object.keys(TOOL_MATERIALS).filter(material => {

        const tool = toolInventory.pickaxes[material];

        return tool &&
            tool.owned &&
            tool.durability > 0;

    });

}


function getOwnedSwords() {

    return Object.keys(TOOL_MATERIALS).filter(material => {

        const tool = toolInventory.swords[material];

        return tool &&
            tool.owned &&
            tool.durability > 0;

    });

}


/* ==========================================================
   TOOL UI
========================================================== */

function updateToolUI() {

    const pickaxe = getPickaxe();

    const durability =
        getPickaxeDurability();

    const maxDurability =
        pickaxe.pickaxeDurability;

    const displayName =
        `${pickaxe.emoji} ${pickaxe.name} Pickaxe`;

    if (toolName) {

        toolName.textContent =
            displayName;

    }

    if (toolDisplay) {

        toolDisplay.textContent =
            displayName;

    }

    if (toolPower) {

        toolPower.textContent =
            pickaxe.pickaxePower;

    }

    if (toolCooldown) {

        toolCooldown.textContent =
            `${pickaxe.cooldown.toFixed(2)}s`;

    }

    if (toolDurabilityBar) {

        toolDurabilityBar.max =
            maxDurability;

        toolDurabilityBar.value =
            durability;

    }

    if (toolDurabilityText) {

        toolDurabilityText.textContent =
            `${durability} / ${maxDurability}`;

    }

    updateActionButton();

}


/* ==========================================================
   ACTION BUTTON
========================================================== */

function updateActionButton() {

    if (!actionButton) return;

    actionButton.classList.remove(
        "mineMode",
        "attackMode"
    );

    actionButton.classList.add(
        "mineMode"
    );

    actionButton.textContent =
        "⛏️ MINE";

}


/* ==========================================================
   CHANGE PICKAXE
   ONLY OWNED TOOLS APPEAR
========================================================== */

function cyclePickaxe() {

    const owned =
        getOwnedPickaxes();

    if (owned.length === 0) {

        log(
            "You don't have a usable pickaxe!",
            "logSystem"
        );

        return;

    }

    if (!owned.includes(equippedPickaxe)) {

        equippedPickaxe =
            owned[0];

        updateToolUI();

        return;

    }

    if (owned.length === 1) {

        log(
            `You only have your ${TOOL_MATERIALS[owned[0]].name} Pickaxe.`,
            "logSystem"
        );

        return;

    }

    const currentIndex =
        owned.indexOf(equippedPickaxe);

    const nextIndex =
        (currentIndex + 1) % owned.length;

    equippedPickaxe =
        owned[nextIndex];

    updateToolUI();

    log(
        `Equipped ${TOOL_MATERIALS[equippedPickaxe].name} Pickaxe!`,
        "logSystem"
    );

}


/* ==========================================================
   BREAK PICKAXE
========================================================== */

function breakPickaxe() {

    const broken =
        equippedPickaxe;

    toolInventory.pickaxes[broken].owned =
        false;

    toolInventory.pickaxes[broken].durability =
        0;

    showPopup(
        "toolBreakPopup",
        `🛠️ ${TOOL_MATERIALS[broken].name} Pickaxe BROKE!`
    );

    log(
        `Your ${TOOL_MATERIALS[broken].name} Pickaxe broke!`,
        "logSystem"
    );

    const remaining =
        getOwnedPickaxes();

    if (remaining.length > 0) {

        equippedPickaxe =
            remaining[0];

    }

    else {

        /* Emergency starter replacement */

        equippedPickaxe =
            "stone";

        toolInventory.pickaxes.stone.owned =
            true;

        toolInventory.pickaxes.stone.durability =
            TOOL_MATERIALS.stone.pickaxeDurability;

    }

    updateToolUI();

}


/* ==========================================================
   BREAK SWORD
========================================================== */

function breakSword() {

    const broken =
        equippedSword;

    toolInventory.swords[broken].owned =
        false;

    toolInventory.swords[broken].durability =
        0;

    log(
        `Your ${TOOL_MATERIALS[broken].name} Sword broke!`,
        "logCombat"
    );

    const remaining =
        getOwnedSwords();

    if (remaining.length > 0) {

        equippedSword =
            remaining[0];

    }

    else {

        equippedSword =
            "stone";

        toolInventory.swords.stone.owned =
            true;

        toolInventory.swords.stone.durability =
            TOOL_MATERIALS.stone.swordDurability;

    }

}


/* ==========================================================
   DAMAGE ORE
========================================================== */

function damageOre() {

    if (!currentOre) return;

    if (cooldownActive) return;

    const pickaxe =
        getPickaxe();

    if (getPickaxeDurability() <= 0) {

        breakPickaxe();

        return;

    }

    startCooldown(
        pickaxe.cooldown
    );

    let damage =
        pickaxe.pickaxePower;

    const luckyRoll =
        Math.random();

    if (luckyRoll < 0.05) {

        damage *= 2.75;

        showPopup(
            "criticalPopup",
            "💥 CRITICAL HIT!"
        );

        shake(
            $("mineArea"),
            "shakeBig"
        );

    }

    else if (luckyRoll < 0.20) {

        damage *= 1.5;

        showPopup(
            "luckyPopup",
            "🍀 LUCKY HIT!"
        );

        shake(
            $("mineArea"),
            "shakeSmall"
        );

    }

    currentOreHP -= damage;

    if (currentOreHP < 0) {

        currentOreHP = 0;

    }

    updateTargetUI();

    if (currentOreHP <= 0) {

        finishOre();

    }

}


/* ==========================================================
   FINISH ORE
========================================================== */

function finishOre() {

    if (!currentOre) return;

    const ore =
        ORES[currentOre];

    /* Coal is mined directly into the Coal inventory. */

    toolInventory
        .pickaxes[equippedPickaxe]
        .durability--;

    const variantRoll =
        Math.random();

    let multiplier = 1;
    let variant = "Normal";

    if (variantRoll < 0.05) {

        multiplier = 3;
        variant = "Heart";

    }

    else if (variantRoll < 0.25) {

        multiplier = 2;
        variant = "Crystal";

    }

    const amount =
        multiplier;

    inventory[ore.oreKey] =
        (inventory[ore.oreKey] || 0) + amount;

    player.totalOres++;

    player.stats[ore.oreKey] =
        (player.stats[ore.oreKey] || 0) + amount;

    gainXP(ore.xp);

    updateInventoryUI();
    updateStatsUI();

    showPopup(
        "lootPopup",
        `${ore.emoji} +${amount} ${ore.name} (${variant})`
    );

    log(
        `Mined ${ore.name} (${variant}) ×${amount}.`,
        "logLoot"
    );

    if (
        toolInventory
            .pickaxes[equippedPickaxe]
            .durability <= 0
    ) {

        breakPickaxe();

    }

    else {

        updateToolUI();

    }

    spawnOre();

}


/* ==========================================================
   SPAWN ORE
   WEIGHTED RANDOM SYSTEM
========================================================== */

function spawnOre() {

    const roll =
        Math.random() * 100;

    let accumulated = 0;

    for (const entry of ORE_CHANCES) {

        accumulated += entry.chance;

        if (roll < accumulated) {

            currentOre =
                entry.key;

            break;

        }

    }

    if (!currentOre) {

        currentOre =
            "stone";

    }

    currentOreMaxHP =
        ORES[currentOre].hp;

    currentOreHP =
        currentOreMaxHP;

    updateTargetUI();

    log(
        `A new ${ORES[currentOre].name} appeared!`,
        "logSystem"
    );

}


/* ==========================================================
   TARGET UI
========================================================== */

function updateTargetUI() {

    if (!currentOre) return;

    const ore =
        ORES[currentOre];

    if (targetEmoji) {

        targetEmoji.textContent =
            ore.emoji;

    }

    if (targetName) {

        targetName.textContent =
            ore.name;

    }

    if (targetType) {

        targetType.textContent =
            `${ore.emoji} Ore`;

    }

    if (targetHPBar) {

        targetHPBar.max =
            currentOreMaxHP;

        targetHPBar.value =
            currentOreHP;

    }

    if (targetHPText) {

        targetHPText.textContent =
            `${formatNumber(currentOreHP)} / ${formatNumber(currentOreMaxHP)} HP`;

    }

    if (targetInfoName) {

        targetInfoName.textContent =
            ore.name;

    }

    if (targetInfoType) {

        targetInfoType.textContent =
            "Ore";

    }

    if (targetInfoHealth) {

        targetInfoHealth.textContent =
            `${formatNumber(currentOreHP)} / ${formatNumber(currentOreMaxHP)}`;

    }

}


/* ==========================================================
   XP
========================================================== */

function gainXP(amount) {

    player.xp += amount;

    while (
        player.xp >= player.xpNeeded
    ) {

        player.xp -=
            player.xpNeeded;

        player.level++;

        player.xpNeeded =
            Math.floor(
                player.xpNeeded * 1.25
            );

        player.hp =
            player.maxHP;

        showPopup(
            "levelUpPopup",
            `🌟 LEVEL ${player.level}!`
        );

        log(
            `You reached Level ${player.level}!`,
            "logSystem"
        );

    }

    updatePlayerUI();

}


/* ==========================================================
   PLAYER UI
========================================================== */

function updatePlayerUI() {

    if (playerLevel) {

        playerLevel.textContent =
            player.level;

    }

    if (xpText) {

        xpText.textContent =
            `${formatNumber(player.xp)} / ${formatNumber(player.xpNeeded)}`;

    }

    if (xpBar) {

        xpBar.max =
            player.xpNeeded;

        xpBar.value =
            player.xp;

    }

    if (playerHPBar) {

        playerHPBar.max =
            player.maxHP;

        playerHPBar.value =
            player.hp;

    }

    if (playerHPText) {

        playerHPText.textContent =
            `${Math.max(0, player.hp)} / ${player.maxHP}`;

    }

}


/* ==========================================================
   INVENTORY UI
========================================================== */

function updateInventoryUI() {

    const ids = {

        stone: "stoneCount",

        copperOre: "copperOreCount",
        copper: "copperCount",

        coal: "coalCount",

        ironOre: "ironOreCount",
        iron: "ironCount",

        goldOre: "goldOreCount",
        gold: "goldCount",

        diamondOre: "diamondOreCount",
        diamond: "diamondCount",

        darkCrystalOre: "darkCrystalOreCount",
        darkCrystal: "darkCrystalCount",

        guarguantianOre: "guarguantianOreCount",
        guarguantian: "guarguantianCount"

    };

    for (const key in ids) {

        const element =
            $(ids[key]);

        if (!element) continue;

        element.textContent =
            `×${formatNumber(inventory[key] || 0)}`;

    }

    if (fuelText) {

        fuelText.textContent =
            `⚫ ${inventory.coal} Coal`;

    }

}


/* ==========================================================
   STATISTICS UI
========================================================== */

function updateStatsUI() {

    const stats = {

        totalOres: player.totalOres,

        statStone:
            player.stats.stone || 0,

        statCopper:
            player.stats.copperOre || 0,

        statCoal:
            player.stats.coal || 0,

        statIron:
            player.stats.ironOre || 0,

        statGold:
            player.stats.goldOre || 0,

        statDiamond:
            player.stats.diamondOre || 0,

        statDarkCrystal:
            player.stats.darkCrystalOre || 0,

        statGuarguantian:
            player.stats.guarguantianOre || 0

    };

    for (const id in stats) {

        const element =
            $(id);

        if (element) {

            element.textContent =
                formatNumber(stats[id]);

        }

    }

}


/* ==========================================================
   COOLDOWN
========================================================== */

function startCooldown(seconds) {

    cooldownActive = true;

    if (cooldownBar) {

        cooldownBar.max = 100;
        cooldownBar.value = 0;

    }

    if (cooldownText) {

        cooldownText.textContent =
            "COOLDOWN...";

    }

    const start =
        performance.now();

    const duration =
        seconds * 1000;

    clearInterval(cooldownTimer);

    cooldownTimer =
        setInterval(() => {

            const elapsed =
                performance.now() - start;

            const progress =
                Math.min(
                    100,
                    (elapsed / duration) * 100
                );

            if (cooldownBar) {

                cooldownBar.value =
                    progress;

            }

            if (elapsed >= duration) {

                clearInterval(
                    cooldownTimer
                );

                cooldownActive =
                    false;

                if (cooldownBar) {

                    cooldownBar.value =
                        100;

                }

                if (cooldownText) {

                    cooldownText.textContent =
                        "READY!";

                }

            }

        }, 20);

}


/* ==========================================================
   PLAYER DAMAGE
========================================================== */

function damagePlayer(amount) {

    if (respawnProtected) return;

    player.hp -= amount;

    player.hp =
        Math.max(0, player.hp);

    showPopup(
        "damagePopup",
        `💥 -${amount}`
    );

    updatePlayerUI();

    if (player.hp <= 0) {

        die();

    }

}


/* ==========================================================
   DEATH
========================================================== */

function die() {

    if (deathScreen) {

        deathScreen.classList.remove(
            "hidden"
        );

    }

    log(
        "You died!",
        "logCombat"
    );

}


/* ==========================================================
   RESPAWN
========================================================== */

function respawn() {

    if (deathScreen) {

        deathScreen.classList.add(
            "hidden"
        );

    }

    player.hp =
        player.maxHP;

    player.xp =
        0;

    const loseKeys = [

        "stone",
        "copperOre",
        "copper",
        "ironOre",
        "iron",
        "goldOre",
        "gold",
        "diamondOre",
        "diamond"

    ];

    loseKeys.forEach(key => {

        inventory[key] =
            Math.max(
                0,
                inventory[key] -
                Math.floor(
                    Math.random() * 3 + 2
                )
            );

    });

    updatePlayerUI();
    updateInventoryUI();

    respawnProtected =
        true;

    let remaining =
        20;

    if (respawnShield) {

        respawnShield.classList.remove(
            "hidden"
        );

    }

    if (respawnTimer) {

        respawnTimer.textContent =
            remaining;

    }

    clearInterval(
        respawnInterval
    );

    respawnInterval =
        setInterval(() => {

            remaining--;

            if (respawnTimer) {

                respawnTimer.textContent =
                    remaining;

            }

            if (remaining <= 0) {

                clearInterval(
                    respawnInterval
                );

                respawnProtected =
                    false;

                if (respawnShield) {

                    respawnShield.classList.add(
                        "hidden"
                    );

                }

                log(
                    "Respawn protection ended.",
                    "logSystem"
                );

            }

        }, 1000);

    log(
        "You respawned with full health. XP lost.",
        "logSystem"
    );

}


/* ==========================================================
   SMELTING
   COPPER ORE IS NOW VALID
========================================================== */

function smeltOre() {

    if (smelting) return;

    const selected =
        smeltSelect.value;

    if (!selected) {

        log(
            "Select an ore to smelt.",
            "logSystem"
        );

        return;

    }

    const outputMap = {

        copperOre: "copper",
        ironOre: "iron",
        goldOre: "gold",
        diamondOre: "diamond",
        darkCrystalOre: "darkCrystal",
        guarguantianOre: "guarguantian"

    };

    const output =
        outputMap[selected];

    if (!output) {

        log(
            "That ore cannot be smelted.",
            "logSystem"
        );

        return;

    }

    if (
        (inventory[selected] || 0) <= 0
    ) {

        log(
            "You don't have that ore.",
            "logSystem"
        );

        return;

    }

    if (
        inventory.coal <= 0
    ) {

        log(
            "You need Coal as fuel!",
            "logSystem"
        );

        return;

    }

    smelting =
        true;

    inventory[selected]--;
    inventory.coal--;

    updateInventoryUI();

    smeltBar.value =
        0;

    const duration =
        2500;

    const start =
        performance.now();

    const interval =
        setInterval(() => {

            const progress =
                Math.min(
                    100,
                    ((performance.now() - start) /
                        duration) * 100
                );

            smeltBar.value =
                progress;

            if (progress >= 100) {

                clearInterval(
                    interval
                );

                inventory[output]++;

                smelting =
                    false;

                smeltBar.value =
                    0;

                updateInventoryUI();

                log(
                    `🔥 Smelted 1 ${ORES[selected].name} into ${TOOL_MATERIALS[output].name}.`,
                    "logLoot"
                );

            }

        }, 30);

}


/* ==========================================================
   CRAFTING PREVIEW
========================================================== */

function updateRecipePreview() {

    if (
        !craftType ||
        !craftMaterial ||
        !recipePreview
    ) return;

    const type =
        craftType.value;

    const material =
        craftMaterial.value;

    const data =
        TOOL_MATERIALS[material];

    if (!data) return;

    if (type === "pickaxe") {

        recipePreview.textContent =
            `⛏️ ${data.name} Pickaxe = 3 ${data.name}`;

    }

    else {

        recipePreview.textContent =
            `⚔️ ${data.name} Sword = 2 ${data.name}`;

    }

}


/* ==========================================================
   CRAFT
========================================================== */

function craftTool() {

    const type =
        craftType.value;

    const material =
        craftMaterial.value;

    const data =
        TOOL_MATERIALS[material];

    if (!data) return;

    const amountRequired =
        type === "pickaxe"
            ? 3
            : 2;

    if (
        (inventory[material] || 0) <
        amountRequired
    ) {

        log(
            `Not enough ${data.name}. Need ${amountRequired}.`,
            "logCraft"
        );

        return;

    }

    inventory[material] -=
        amountRequired;

    if (type === "pickaxe") {

        toolInventory.pickaxes[material] = {

            owned: true,

            durability:
                data.pickaxeDurability

        };

        log(
            `⛏️ Crafted ${data.name} Pickaxe!`,
            "logCraft"
        );

        equippedPickaxe =
            material;

        log(
            `Equipped ${data.name} Pickaxe!`,
            "logSystem"
        );

    }

    else {

        toolInventory.swords[material] = {

            owned: true,

            durability:
                data.swordDurability

        };

        equippedSword =
            material;

        log(
            `⚔️ Crafted and equipped ${data.name} Sword!`,
            "logCraft"
        );

    }

    updateInventoryUI();
    updateToolUI();

}


/* ==========================================================
   SAVE
========================================================== */

function saveGame() {

    const saveData = {

        inventory,
        toolInventory,

        equippedPickaxe,
        equippedSword,

        player

    };

    localStorage.setItem(
        "mineshaftShenanigansSave",
        JSON.stringify(saveData)
    );

    log(
        "Game saved! 💾",
        "logSystem"
    );

}


/* ==========================================================
   LOAD
========================================================== */

function loadGame() {

    const raw =
        localStorage.getItem(
            "mineshaftShenanigansSave"
        );

    if (!raw) {

        createToolInventory();

        return;

    }

    try {

        const data =
            JSON.parse(raw);

        if (data.inventory) {

            inventory = {

                ...inventory,
                ...data.inventory

            };

        }

        if (data.toolInventory) {

            toolInventory = {

                pickaxes: {
                    ...toolInventory.pickaxes,
                    ...(data.toolInventory.pickaxes || {})
                },

                swords: {
                    ...toolInventory.swords,
                    ...(data.toolInventory.swords || {})
                }

            };

        }

        if (data.player) {

            player = {

                ...player,
                ...data.player,

                stats: {

                    ...player.stats,
                    ...(data.player.stats || {})

                }

            };

        }

        if (
            data.equippedPickaxe &&
            toolInventory.pickaxes[data.equippedPickaxe]
        ) {

            equippedPickaxe =
                data.equippedPickaxe;

        }

        if (
            data.equippedSword &&
            toolInventory.swords[data.equippedSword]
        ) {

            equippedSword =
                data.equippedSword;

        }

        createToolInventory();

        log(
            "Save loaded! 💾",
            "logSystem"
        );

    }

    catch (error) {

        console.error(
            "Save loading failed:",
            error
        );

        createToolInventory();

        log(
            "Save file was corrupted. Starting safely.",
            "logSystem"
        );

    }

}


/* ==========================================================
   RESET PROGRESS
========================================================== */

function resetProgress() {

    if (
        !confirm(
            "Reset your game progress?"
        )
    ) return;

    localStorage.removeItem(
        "mineshaftShenanigansSave"
    );

    location.reload();

}


/* ==========================================================
   RESET EVERYTHING
========================================================== */

function resetEverything() {

    if (
        !confirm(
            "RESET EVERYTHING? This cannot be undone."
        )
    ) return;

    localStorage.clear();

    location.reload();

}


/* ==========================================================
   EVENTS
========================================================== */

if (actionButton) {

    actionButton.addEventListener(
        "click",
        damageOre
    );

}


if (changeToolButton) {

    changeToolButton.addEventListener(
        "click",
        cyclePickaxe
    );

}


if (respawnButton) {

    respawnButton.addEventListener(
        "click",
        respawn
    );

}


if (smeltButton) {

    smeltButton.addEventListener(
        "click",
        smeltOre
    );

}


if (craftButton) {

    craftButton.addEventListener(
        "click",
        craftTool
    );

}


if (craftType) {

    craftType.addEventListener(
        "change",
        updateRecipePreview
    );

}


if (craftMaterial) {

    craftMaterial.addEventListener(
        "change",
        updateRecipePreview
    );

}


if ($("saveButton")) {

    $("saveButton").addEventListener(
        "click",
        saveGame
    );

}


if ($("resetProgressButton")) {

    $("resetProgressButton").addEventListener(
        "click",
        resetProgress
    );

}


if ($("resetAllButton")) {

    $("resetAllButton").addEventListener(
        "click",
        resetEverything
    );

}


/* ==========================================================
   AUTO SAVE
========================================================== */

setInterval(() => {

    if (gameStarted) {

        const saveData = {

            inventory,
            toolInventory,

            equippedPickaxe,
            equippedSword,

            player

        };

        localStorage.setItem(
            "mineshaftShenanigansSave",
            JSON.stringify(saveData)
        );

    }

}, 30000);


/* ==========================================================
   START GAME
========================================================== */

function startGame() {

    loadGame();

    createToolInventory();

    if (
        !toolInventory.pickaxes[equippedPickaxe] ||
        !toolInventory.pickaxes[equippedPickaxe].owned ||
        toolInventory.pickaxes[equippedPickaxe].durability <= 0
    ) {

        const usable =
            getOwnedPickaxes();

        equippedPickaxe =
            usable.length > 0
                ? usable[0]
                : "stone";

    }

    if (
        !toolInventory.swords[equippedSword] ||
        !toolInventory.swords[equippedSword].owned ||
        toolInventory.swords[equippedSword].durability <= 0
    ) {

        const usable =
            getOwnedSwords();

        equippedSword =
            usable.length > 0
                ? usable[0]
                : "stone";

    }

    spawnOre();

    updateInventoryUI();
    updateStatsUI();
    updatePlayerUI();
    updateToolUI();
    updateRecipePreview();

    gameStarted =
        true;

    log(
        "The mine is ready. ⛏️",
        "logSystem"
    );

}


/* ==========================================================
   LOADING SCREEN
========================================================== */

function runLoadingScreen() {

    if (!loadingScreen) {

        startGame();

        return;

    }

    let progress = 0;

    const messages = [

        "Preparing the mine...",
        "Loading ores...",
        "Checking tools...",
        "Heating the furnace...",
        "Sharpening swords...",
        "Generating Shenanigans...",
        "Almost ready..."

    ];

    const loadingInterval =
        setInterval(() => {

            progress += 10;

            if (loadingBar) {

                loadingBar.value =
                    progress;

            }

            if (loadingText) {

                const index =
                    Math.min(
                        messages.length - 1,
                        Math.floor(
                            progress / 15
                        )
                    );

                loadingText.textContent =
                    messages[index];

            }

            if (progress >= 100) {

                clearInterval(
                    loadingInterval
                );

                setTimeout(() => {

                    loadingScreen.classList.add(
                        "hidden"
                    );

                    startGame();

                }, 250);

            }

        }, 100);

}


/* ==========================================================
   START
========================================================== */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        runLoadingScreen
    );

}

else {

    runLoadingScreen();

}


/* ==========================================================
   END OF SCRIPT.JS
========================================================== */