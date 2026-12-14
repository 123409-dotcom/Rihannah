"use strict";

/* =========================================================
1. CONFIGURATION
========================================================= */

const CONFIG = {
    currency: "KSh",
    whatsapp: "254764517359",
    shopName: "Riry's Fine Closet"
};


/* =========================================================
2. PRODUCTS
========================================================= */

const PRODUCTS = [

    {
        id: 1,
        name: "Tote Bags",
        category: "Bags",
        price: 600,
        image: "images/bagpack.jpeg",
        color: "#c19a6b",
        size: "S to L",
        note: "Mostly good for women",
        badge: "New"
    },

    {
        id: 2,
        name: "Two piece",
        category: "Trouser",
        price: 700,
        image: "images/Twopiece.jpeg",
        color: "#9db4a0",
        size: "M to XL",
        note: "They are soft"
    },

    {
        id: 3,
        name: "Water Bottles",
        category: "Bottles",
        price: 750,
        image: "images/bottles.jpeg",
        color: "#e8b4bc",
        size: "S to L",
        note: "Can keep both hot and cold water"
    },

    {
        id: 4,
        name: "Two piece Short",
        category: "Short",
        price: 680,
        image: "images/twopieceshort.jpeg",
        color: "#5b1f3a",
        size: "XS to M",
        note: "Stretchy cotton blend"
    },

    {
        id: 5,
        name: "Ladies Slide",
        category: "Shoes",
        price: 210,
        image: "images/ladiesslide.jpeg",
        color: "#3d3a4b",
        size: "28 to 36",
        note: ""
    },

    {
        id: 6,
        name: "Shoes",
        category: "Shoes",
        price: 700,
        image: "images/shoes.jpeg",
        color: "#b88a44",
        size: "S",
        note: "Moves well, lined",
        badge: "Last one"
    },

    {
        id: 7,
        name: "Leather bags",
        category: "Bags",
        price: 380,
        image: "images/sidebags.jpeg",
        color: "#c19a6b",
        size: "All types",
        note: "Water-resistant, belted"
    },

    {
        id: 8,
        name: "Dolly Shoes",
        category: "Shoes",
        price: 780,
        image: "images/heels.jpeg",
        color: "#5f7a99",
        size: "S to XL",
        note: "Heavy denim, brass buttons"
    },

    {
        id: 9,
        name: "Leather tote",
        category: "Accessories",
        price: 680,
        image: "images/Handbag.jpeg",
        color: "#6b3a2a",
        size: "All sizes",
        note: "Fits a 14-inch laptop"
    },

    {
        id: 10,
        name: "Stanley mugs",
        category: "Bottles",
        price: 750,
        image: "images/Bano58.jpeg",
        color: "#d9808f",
        size: "All types",
        note: "Keeps drinks hot and cold",
        badge: "New"
    },
    {
        id: 11,
        name: "Shirt",
        category: "Shirts",
        price: 350,
        image: "images/shirts.jpeg",
        color: "#d9808f",
        size: "All types",
        note: "Keeps warm, well size and easy to wash",
        badge: "New"
    }

];


/* =========================================================
   3. CATEGORIES
========================================================= */

const CATEGORIES = [
    "Bags",
    "Trouser",
    "Bottles",
    "Short",
    "Shoes",
    "Shirts"
];


/* =========================================================
   4. STATE
========================================================= */

const state = {

    category: "All",

    sort: "featured",

    savedOnly: false,

    saved: new Set(),

    bag: {}

};


/* =========================================================
5. HELPERS
========================================================= */

const $ = (selector) => document.querySelector(selector);


const money = (amount) => {

    return `${CONFIG.currency} ${amount.toLocaleString("en-US")}`;

};


const findProduct = (id) => {

    return PRODUCTS.find(product => product.id === id);

};


/* =========================================================
6. FALLBACK PRODUCT DRAWINGS
========================================================= */

const SHAPES = {

    Bags:
        '<path d="M38 18 L50 26 L62 18 L68 38 L60 46 L76 112 L24 112 L40 46 L32 38 Z"/>',

    Trouser:
        '<path d="M32 22 L50 30 L68 22 L90 44 L78 54 L68 48 L68 108 L32 108 L32 48 L22 54 L10 44 Z"/>',

    Bottles:
        '<path d="M30 20 H70 L78 112 H22 Z"/>',

    Short:
        '<path d="M30 20 L50 28 L70 20 L92 48 L82 60 L72 54 L72 112 L28 112 L28 54 L18 60 L8 48 Z"/>',

    Shoes:
        '<path d="M26 52 H74 L80 112 H20 Z"/><path d="M38 52 C38 24 62 24 62 52" stroke="currentColor" stroke-width="3" fill="none"/>',

    Accessories:
        '<rect x="25" y="30" width="50" height="75" rx="8"/><path d="M38 30 V20 H62 V30" fill="none" stroke="currentColor" stroke-width="3"/>'

};


function garmentSVG(product) {

    const shape = SHAPES[product.category] || SHAPES.Accessories;

    return `
        <svg viewBox="0 0 100 120"
            role="img"
            aria-label="${product.name}"
            style="color:${product.color}">

            <path
                d="M50 4 C56 4 58 11 52 14 L50 18"
                stroke="#b88a44"
                stroke-width="2.5"
                fill="none"
                stroke-linecap="round"
            />

            <g fill="${product.color}">
                ${shape}
            </g>

        </svg>
    `;

}


/* =========================================================
7. PRODUCT IMAGES
========================================================= */

function productImage(product) {

    if (!product.image) {

        return garmentSVG(product);

    }

    return `
        <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.replaceWith(Object.assign(document.createElement('span'), {textContent: 'Image unavailable', className: 'image-fallback'}))"
        >
    `;

}


/* =========================================================
8. LOCAL STORAGE
========================================================= */

function load() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("riry.saved") || "[]"
        );

        const bag = JSON.parse(
            localStorage.getItem("riry.bag") || "{}"
        );

        state.saved = new Set(
            saved.filter(id => PRODUCTS.some(p => p.id === id))
        );

        Object.entries(bag).forEach(([id, quantity]) => {

            const product = findProduct(Number(id));

            if (
                product &&
                Number.isInteger(quantity) &&
                quantity > 0
            ) {

                state.bag[id] = quantity;

            }

        });

    } catch (error) {

        state.saved = new Set();

        state.bag = {};

    }

}


function persist() {

    try {

        localStorage.setItem(
            "riry.saved",
            JSON.stringify([...state.saved])
        );

        localStorage.setItem(
            "riry.bag",
            JSON.stringify(state.bag)
        );

    } catch (error) {

        console.warn("Browser storage unavailable.");

    }

}


/* =========================================================
9. NOTIFICATIONS
========================================================= */

let toastTimer;


function toast(message) {

    const element = $("#toast");

    element.textContent = message;

    element.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        element.classList.remove("show");

    }, 2200);

}


/* =========================================================
10. FILTER PRODUCTS
========================================================= */

function visibleProducts() {

    let list = PRODUCTS.filter(product => {

        return state.category === "All" ||
            product.category === state.category;

    });


    if (state.savedOnly) {

        list = list.filter(product =>
            state.saved.has(product.id)
        );

    }


    const sorters = {

        low: (a, b) => a.price - b.price,

        high: (a, b) => b.price - a.price,

        name: (a, b) => a.name.localeCompare(b.name)

    };


    if (sorters[state.sort]) {

        list = [...list].sort(sorters[state.sort]);

    }


    return list;

}


/* =========================================================
11. RENDER FILTER BUTTONS
========================================================= */

function renderFilters() {

    const categories = ["All", ...CATEGORIES];

    $("#filters").innerHTML = categories.map(category => `

        <button
            class="chip"
            data-category="${category}"
            aria-pressed="${state.category === category}"
        >
            ${category}
        </button>

    `).join("");


    document.querySelectorAll(".tag").forEach(tag => {

        tag.classList.toggle(
            "active",
            tag.dataset.category === state.category
        );

    });

}


/* =========================================================
12. RENDER PRODUCT GRID
========================================================= */

function renderGrid() {

    const list = visibleProducts();

    const grid = $("#grid");


    $("#resultNote").textContent =

        `${list.length} ${list.length === 1 ? "piece" : "pieces"}` +

        (state.category !== "All"
            ? ` in ${state.category}`
            : "") +

        (state.savedOnly
            ? ", saved only"
            : "");


    if (!list.length) {

        grid.innerHTML = `

            <div class="empty">

                <p>
                    ${state.savedOnly
                        ? "You have not saved any pieces yet."
                        : "Nothing in this category right now."
                    }
                </p>

            </div>

        `;

        return;

    }


    grid.innerHTML = list.map(product => {

        const saved = state.saved.has(product.id);


        return `

            <article class="card">

                <div class="card-art">

                    ${product.badge
                        ? `<span class="badge">${product.badge}</span>`
                        : ""
                    }

                    <button
                        class="save"
                        data-save="${product.id}"
                        aria-pressed="${saved}"
                        aria-label="${saved ? "Remove" : "Save"} ${product.name}"
                    >
                        ${saved ? "&#9829;" : "&#9825;"}
                    </button>

                    ${productImage(product)}

                </div>


                <div class="card-body">

                    <h3>${product.name}</h3>

                    ${product.note
                        ? `<p class="card-meta">${product.note}</p>`
                        : ""
                    }

                    <p class="card-meta">
                        Size: ${product.size}
                    </p>

                    <p class="price">
                        ${money(product.price)}
                    </p>

                    <button
                        class="btn"
                        data-add="${product.id}"
                    >
                        Add to bag
                    </button>

                </div>

            </article>

        `;

    }).join("");

}


/* =========================================================
13. RENDER SHOPPING BAG
========================================================= */

function renderBag() {

    const ids = Object.keys(state.bag);


    const count = ids.reduce((sum, id) => {

        return sum + state.bag[id];

    }, 0);


    const total = ids.reduce((sum, id) => {

        const product = findProduct(Number(id));

        return sum + product.price * state.bag[id];

    }, 0);


    $("#cartCount").textContent = count;

    $("#cartTotal").textContent = money(total);

    $("#checkout").disabled = count === 0;

    $("#clearCart").hidden = count === 0;


    $("#cartList").innerHTML = ids.length

        ? ids.map(id => {

            const product = findProduct(Number(id));

            return `

                <li>

                    <div class="cart-thumb">

                        ${productImage(product)}

                    </div>


                    <div>

                        <h3>${product.name}</h3>

                        <p>
                            ${money(product.price)} &middot;
                            ${product.size}
                        </p>


                        <div class="qty">

                            <button
                                data-dec="${product.id}"
                                aria-label="One less ${product.name}"
                            >
                                &minus;
                            </button>

                            <span>${state.bag[id]}</span>

                            <button
                                data-inc="${product.id}"
                                aria-label="One more ${product.name}"
                            >
                                +
                            </button>

                        </div>

                    </div>


                    <strong>
                        ${money(product.price * state.bag[id])}
                    </strong>

                </li>

            `;

        }).join("")


        : `<li class="cart-empty">
            Your bag is empty. Add a piece from the closet.
            </li>`;


    $("#wishlistCount").textContent = state.saved.size;

}


/* =========================================================
14. ADD TO BAG
========================================================= */

function addToBag(id) {

    const product = findProduct(id);

    if (!product) return;


    state.bag[id] = (state.bag[id] || 0) + 1;

    persist();

    renderBag();

    toast(`${product.name} added to your bag`);

}


/* =========================================================
15. CHANGE QUANTITY
========================================================= */

function changeQty(id, delta) {

    if (!findProduct(id)) return;


    state.bag[id] = (state.bag[id] || 0) + delta;


    if (state.bag[id] <= 0) {

        delete state.bag[id];

    }


    persist();

    renderBag();

}


/* =========================================================
16. SAVE PRODUCTS
========================================================= */

function toggleSave(id) {

    const product = findProduct(id);

    if (!product) return;


    if (state.saved.has(id)) {

        state.saved.delete(id);

        toast(`${product.name} removed from saved`);

    } else {

        state.saved.add(id);

        toast(`${product.name} saved`);

    }


    persist();

    renderGrid();

    renderBag();

}


/* =========================================================
17. CATEGORY FILTER
========================================================= */

function setCategory(category) {

    state.category =

        state.category === category && category !== "All"

            ? "All"

            : category;


    renderFilters();

    renderGrid();

}


/* =========================================================
18. WHATSAPP CHECKOUT
========================================================= */

function checkout() {

    const ids = Object.keys(state.bag);

    if (!ids.length) return;


    const lines = ids.map(id => {

        const product = findProduct(Number(id));

        return `- ${product.name} (${product.size}) x${state.bag[id]}: ${money(product.price * state.bag[id])}`;

    });


    const total = ids.reduce((sum, id) => {

        const product = findProduct(Number(id));

        return sum + product.price * state.bag[id];

    }, 0);


    const message =

        `Hello Riry, I would like to order from ${CONFIG.shopName}:\n\n` +

        lines.join("\n") +

        `\n\nTotal: ${money(total)}`;


    const url =

        `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;


    window.open(url, "_blank", "noopener");

}


/* =========================================================
19. OPEN SHOPPING BAG
========================================================= */

function openCart() {

    $("#cartDrawer").classList.add("open");

    $("#cartDrawer").setAttribute("aria-hidden", "false");

    $("#scrim").hidden = false;

    $("#cartOpen").setAttribute("aria-expanded", "true");

    $("#cartClose").focus();

}


/* =========================================================
20. CLOSE SHOPPING BAG
========================================================= */

function closeCart() {

    $("#cartDrawer").classList.remove("open");

    $("#cartDrawer").setAttribute("aria-hidden", "true");

    $("#scrim").hidden = true;

    $("#cartOpen").setAttribute("aria-expanded", "false");

    $("#cartOpen").focus();

}


/* =========================================================
21. EVENT LISTENERS
========================================================= */

function bindEvents() {


    // Product grid

    $("#grid").addEventListener("click", event => {

        const add = event.target.closest("[data-add]");

        const save = event.target.closest("[data-save]");


        if (add) {

            addToBag(Number(add.dataset.add));

        }


        if (save) {

            toggleSave(Number(save.dataset.save));

        }

    });


    // Category filters

    $("#filters").addEventListener("click", event => {

        const chip = event.target.closest("[data-category]");

        if (chip) {

            setCategory(chip.dataset.category);

        }

    });


    // Hero category tags

    document.querySelectorAll(".tag").forEach(tag => {

        tag.addEventListener("click", () => {

            setCategory(tag.dataset.category);

            $("#shop").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


    // Product sorting

    $("#sort").addEventListener("change", event => {

        state.sort = event.target.value;

        renderGrid();

    });


    // Wishlist toggle

    $("#wishlistToggle").addEventListener("click", event => {

        state.savedOnly = !state.savedOnly;

        event.currentTarget.setAttribute(
            "aria-pressed",
            state.savedOnly
        );

        renderGrid();

        $("#shop").scrollIntoView({
            behavior: "smooth"
        });

    });


    // Shopping bag buttons

    $("#cartOpen").addEventListener("click", openCart);

    $("#cartClose").addEventListener("click", closeCart);

    $("#scrim").addEventListener("click", closeCart);


    // Escape key

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" &&
            $("#cartDrawer").classList.contains("open")) {

            closeCart();

        }

    });


    // Quantity buttons

    $("#cartList").addEventListener("click", event => {

        const inc = event.target.closest("[data-inc]");

        const dec = event.target.closest("[data-dec]");


        if (inc) {

            changeQty(Number(inc.dataset.inc), 1);

        }


        if (dec) {

            changeQty(Number(dec.dataset.dec), -1);

        }

    });


    // Empty shopping bag

    $("#clearCart").addEventListener("click", () => {

        state.bag = {};

        persist();

        renderBag();

    });


    // WhatsApp checkout

    $("#checkout").addEventListener("click", checkout);


}


/* =========================================================
22. INITIALIZE WEBSITE
========================================================= */

function init() {

    load();


    $("#year").textContent = new Date().getFullYear();


    $("#contactLink").href =

        `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(
            "Hello Riry, I have a question about a product."
        )}`;


    renderFilters();

    renderGrid();

    renderBag();

    bindEvents();

}


/* =========================================================
23. START WEBSITE
========================================================= */

document.addEventListener("DOMContentLoaded", init);
