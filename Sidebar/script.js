
// ============================
// SVG NAVIGATION ICONS
// ============================

const paths = {

    Home: `
        <path d="m3 10 9-7 9 7v10H3z"/>
        <path d="M9 20v-7h6v7"/>
    `,

    Measure: `
        <path d="m14 3 7 7-11 11-7-7z"/>
        <path d="M11 6l3 3m-6 0
                 3 3m-6 0 3 3"/>
    `,

    Analyze: `
        <path d="M3 3v18h18"/>
        <path d="M6 15l5-6 4 4 6-7"/>
    `,

    Reduce: `
        <rect x="3" y="5"
              width="4" height="15" rx="1"/>
        <rect x="10" y="10"
              width="4" height="10" rx="1"/>
        <rect x="17" y="15"
              width="4" height="5" rx="1"/>
    `,

    Report: `
        <rect x="5" y="3"
              width="14" height="18" rx="3"/>
        <path d="M9 8h6m-6 4h6m-6 4h4"/>
    `,

    Team: `
        <circle cx="9" cy="7" r="3"/>
        <path d="M3 20v-3a6 6 0 0 1
                 12 0v3"/>
        <path d="M16 4a3 3 0 0 1 0 6
                 m2 3a5 5 0 0 1 3 5"/>
    `,

    Calendar: `
        <rect x="3" y="5"
              width="18" height="16" rx="3"/>
        <path d="M7 3v4m10-4v4M3 10h18"/>
    `,

    Inbox: `
        <rect x="3" y="5"
              width="18" height="14" rx="3"/>
        <path d="m3 7 9 7 9-7"/>
    `
};


// ============================
// SVG HELPER FUNCTION
// ============================

const svg = path => `

    <svg viewBox="0 0 24 24"
         aria-hidden="true">

        ${path}

    </svg>

`;


// ============================
// BRAND LOGO
// ============================

document.querySelector("#logo").innerHTML = svg(`

    <path d="M5 19C2 8 13 3 20 4
             c0 10-6 16-15 15Z
             M5 19L16 8"/>

`);


// ============================
// SEARCH ICON
// ============================

document.querySelector("#searchIcon").innerHTML = svg(`

    <circle cx="10" cy="10" r="6"/>

    <path d="m15 15 5 5"/>

`);


// ============================
// SELECT ELEMENTS
// ============================

const nav = document.querySelector("#nav");

const indicator =
    document.querySelector("#indicator");

const sidebar =
    document.querySelector("#sidebar");

const search =
    document.querySelector("#search");

let active = "Measure";

let timer;


// ============================
// TOAST FUNCTION
// ============================

function notify(message) {

    const toast =
        document.querySelector("#toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(timer);

    timer = setTimeout(() => {

        toast.classList.remove("show");

    }, 1800);
}


// ============================
// GENERATE NAVIGATION BUTTONS
// ============================

for (const [name, path] of Object.entries(paths)) {

    const button =
        document.createElement("button");

    button.dataset.name = name;

    button.setAttribute("aria-label", name);

    button.innerHTML =

        svg(path) +

        `<span class="hide">
            ${name}
        </span>`;


    // Report notification

    if (name === "Report") {

        button.innerHTML += `
            <span class="badge hide">3</span>
        `;
    }


    // Inbox notification

    if (name === "Inbox") {

        button.innerHTML += `
            <span class="badge hide">5</span>
        `;
    }


    // Analyze dropdown arrow

    if (name === "Analyze") {

        button.innerHTML += `
            <span class="chev hide">⌄</span>
        `;
    }


    nav.append(button);


    // Navigation click event

    button.onclick = () => {

        active = name;

        if (name === "Analyze") {

            const submenu =
                document.querySelector(".submenu");

            const open =
                submenu.classList.toggle("open");

            button.setAttribute(
                "aria-expanded",
                open
            );

            button.querySelector(".chev")
                .style.transform = open
                    ? "rotate(180deg)"
                    : "";
        }

        update();
    };


    // Create Analyze submenu

    if (name === "Analyze") {

        button.setAttribute(
            "aria-expanded",
            "false"
        );

        const submenu =
            document.createElement("div");

        submenu.className = "submenu";

        submenu.innerHTML = `

            <div>

                <button>Overview</button>

                <button>Trends</button>

            </div>

        `;

        submenu.querySelectorAll("button")
            .forEach(item => {

                item.onclick = () => {

                    notify(
                        item.textContent +
                        " selected"
                    );
                };
            });

        nav.append(submenu);
    }
}


// ============================
// ACTIVE INDICATOR ANIMATION
// ============================

function update() {

    const buttons =
        nav.querySelectorAll("[data-name]");

    buttons.forEach(button => {

        const isActive =
            button.dataset.name === active;

        button.classList.toggle(
            "active",
            isActive
        );

        if (isActive) {

            button.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            button.removeAttribute(
                "aria-current"
            );
        }
    });


    const activeButton =
        nav.querySelector(".active");

    if (!activeButton) return;


    // Hide indicator during filtered search

    indicator.style.opacity =
        activeButton.hidden ? "0" : "1";


    // Match indicator height

    indicator.style.height =
        activeButton.offsetHeight + "px";


    // Smooth vertical sliding

    indicator.style.transform =

        `translateY(${activeButton.offsetTop}px)`;


    // Update right panel text

    document.querySelector("#vertical")
        .textContent = active.toUpperCase();
}


// Automatically update indicator position

new ResizeObserver(update).observe(nav);


// ============================
// COLLAPSE / EXPAND SIDEBAR
// ============================

document.querySelector("#collapse")
    .onclick = event => {

        const collapsed =
            sidebar.classList.toggle("collapsed");

        event.currentTarget.textContent =
            collapsed ? "›" : "‹";

        event.currentTarget.setAttribute(

            "aria-label",

            collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
        );

        update();
    };


// ============================
// LIVE SEARCH FUNCTION
// ============================

search.oninput = () => {

    const query =
        search.value.toLowerCase();

    nav.querySelectorAll("[data-name]")
        .forEach(button => {

            const match =
                button.dataset.name
                    .toLowerCase()
                    .includes(query);

            button.hidden = !match;

            button.style.display =
                match ? "" : "none";
        });


    if (query) {

        document.querySelector(".submenu")
            .classList.remove("open");
    }

    update();
};


// ============================
// CTRL + K SEARCH SHORTCUT
// ============================

document.addEventListener("keydown", event => {

    if (

        (event.metaKey || event.ctrlKey) &&

        event.key.toLowerCase() === "k"

    ) {

        event.preventDefault();

        sidebar.classList.remove("collapsed");

        document.querySelector("#collapse")
            .textContent = "‹";

        search.focus();
    }
});


// ============================
// RIGHT PANEL BUTTON EVENTS
// ============================

document.querySelectorAll("[data-action]")
    .forEach(button => {

        button.onclick = () => {

            notify(
                button.dataset.action +
                " selected"
            );
        };
    });


// ============================
// INITIALIZE SIDEBAR
// ============================

update();
