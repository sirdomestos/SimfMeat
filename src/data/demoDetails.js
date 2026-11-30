// ТЕСТОВЫЕ подробности для окна товара. Значения придуманы по типичным диапазонам
// для категорий и НЕ являются данными о реальной продукции. Товары с такими данными
// помечены demo: true — в окне показывается пометка, в админке она снимается галочкой.
// Реальные значения вносятся в админке (Товары → Подробности).

const CATEGORY_PROFILES = {
    fork: {
        composition: 'Свинина, соль поваренная, сахар, чеснок, перец чёрный, специи натуральные.',
        weight: ['0,8 кг', '1 кг', '1,2 кг', '500 г'], price: [520, 780],
        kcal: [280, 350], protein: [14, 18], fat: [24, 30], carbs: [0, 1],
    },
    boiled: {
        composition: 'Свинина, вода, соль поваренная, сахар, специи натуральные.',
        weight: ['500 г', '700 г', '1 кг'], price: [480, 650],
        kcal: [220, 290], protein: [17, 21], fat: [15, 22], carbs: [0, 1],
    },
    poultry: {
        composition: 'Мясо птицы, соль поваренная, специи натуральные.',
        weight: ['1 кг', '1,2 кг', '1,5 кг'], price: [280, 420],
        kcal: [160, 230], protein: [17, 20], fat: [10, 16], carbs: [0, 0],
    },
    sausages_boiled: {
        composition: 'Свинина, говядина, молоко сухое, яйцо куриное, соль поваренная, сахар, орех мускатный.',
        weight: ['300 г', '400 г', '500 г'], price: [380, 520],
        kcal: [250, 300], protein: [11, 13], fat: [23, 27], carbs: [1, 2],
    },
    sausages1: {
        composition: 'Свинина, говядина, вода питьевая, соль поваренная, специи натуральные.',
        weight: ['400 г', '500 г', '600 г'], price: [330, 450],
        kcal: [240, 280], protein: [11, 13], fat: [21, 25], carbs: [1, 2],
    },
    sausages2: {
        composition: 'Говядина, свинина, молоко, соль поваренная, специи натуральные.',
        weight: ['350 г', '450 г', '600 г'], price: [350, 480],
        kcal: [230, 270], protein: [11, 12], fat: [20, 24], carbs: [1, 2],
    },
    halal: {
        composition: 'Мясо птицы (курица, индейка), соль поваренная, специи натуральные.',
        weight: ['300 г', '400 г', '500 г'], price: [400, 600],
        kcal: [180, 250], protein: [15, 18], fat: [12, 18], carbs: [1, 2],
    },
    pkvk: {
        composition: 'Свинина, говядина, шпик, соль поваренная, сахар, чеснок, перец чёрный, специи.',
        weight: ['300 г', '400 г', '500 г'], price: [650, 950],
        kcal: [380, 460], protein: [16, 20], fat: [35, 42], carbs: [0, 1],
    },
    specials: {
        composition: 'Свинина, соль поваренная, сахар, чеснок, специи натуральные.',
        weight: ['300 г', '400 г', '600 г'], price: [800, 1300],
        kcal: [300, 420], protein: [15, 22], fat: [24, 38], carbs: [0, 1],
    },
};

// Способ приготовления по сокращениям в названии (п/к, в/к, с/к…)
function cookingByName(name) {
    const n = name.toLowerCase();
    if (/сыр(о)?копч|с\/к/.test(n)) return 'Сырокопчёная';
    if (/варено-копч|варёно-копч|в\/к/.test(n)) return 'Варёно-копчёная';
    if (/п\/к|полукопч/.test(n)) return 'Полукопчёная';
    if (/запечен|запечён/.test(n)) return 'Запечённая';
    if (/гриль|жарен/.test(n)) return 'Жареная';
    if (/тушка/.test(n)) return 'Охлаждённая (сырая)';
    return '';
}

// Детерминированное «случайное» число 0..1 по зерну: результат не меняется от запуска к запуску
const rnd = (seed) => ((seed * 9301 + 49297) % 233280) / 233280;
const between = ([lo, hi], seed, digits = 0) => {
    const value = lo + rnd(seed) * (hi - lo);
    return digits ? value.toFixed(digits).replace('.', ',') : String(Math.round(value));
};

export function demoDetails(categoryId, item, index) {
    const profile = CATEGORY_PROFILES[categoryId];
    if (!profile) return {};
    const seed = index * 17 + item.name.length * 31 + 7;

    return {
        weight: profile.weight[seed % profile.weight.length],
        composition: profile.composition,
        kcal: between(profile.kcal, seed + 1),
        protein: between(profile.protein, seed + 2, 1),
        fat: between(profile.fat, seed + 3, 1),
        carbs: between(profile.carbs, seed + 4, 1),
        cooking: cookingByName(item.name), // пусто — подставится способ категории
        price: `${Math.round(between(profile.price, seed + 5) / 10) * 10} ₽/кг`,
        demo: true,
    };
}
