// =====================
// Local Storage
// =====================

function setupCheckboxes() {
    const checkboxes =
        document.querySelectorAll(
            ".berry-checkbox-input"
        );

    checkboxes.forEach(checkbox => {

        loadCheckboxState(checkbox);

        checkbox.addEventListener(
            "change",
            () => {
                saveCheckboxState(
                    checkbox
                );
            }
        );
    });
}

function loadCheckboxState(
    checkbox
) {
    const savedValue =
        localStorage.getItem(
            checkbox.id
        );

    if (
        savedValue === "true"
    ) {
        checkbox.checked = true;
    }
}

function saveCheckboxState(
    checkbox
) {
    localStorage.setItem(
        checkbox.id,
        checkbox.checked
    );
}

// =====================
// Flavor Filtering
// =====================

function filterBerries(flavor) {
    const cards =
        document.querySelectorAll(
            ".berry-card"
        );

    cards.forEach(card => {
        const flavors =
            card.dataset.flavors;

        if (
            flavor === "all" ||
            flavors.includes(
                flavor
            )
        ) {
            card.style.display = "";
        }
        else {
            card.style.display = "none";
        }
    });
}

// =====================
// Flavor Renderer
// =====================

function renderFlavors(
    flavors
) {
    let html = "";

    flavors.forEach(
        flavor => {
            html += `
                <span class="${flavor.name}">
                    ${capitalize(
                flavor.name
            )}
                </span>

                <span>
                    ${flavor.value}
                </span>
            `;
        }
    );

    return html;
}

function capitalize(text) {
    return (
        text.charAt(0)
            .toUpperCase()
        + text.slice(1)
    );
}

// =====================
// Bait Renderer
// =====================

function renderBait(bait) {
    switch (bait.category.toLowerCase()) {
        case "ev":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Attract

                <span class="stat">
                    ${bait.target}
                </span>

                EV Yields
            `;

        case "nature":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Attract

                <span class="stat">
                    ${bait.target}
                </span>

                Nature
            `;

        case "size":

            return `
        <span class="percent">
            ${bait.chance}%
        </span>

        - Modify

        <span class="stat">
            Size
        </span>

        by

        <span class="multiplier">
            ${bait.amount}
        </span>
    `;

        case "gender":

            return `
        <span class="percent">
            ${bait.chance}%
        </span>

        - Attract

        <span class="stat">
            ${bait.target}
        </span>

        Gender
    `;

        case "reroll":

            return `
        <span class="percent">
            ${bait.chance}%
        </span>

        - 

        <span class="multiplier">
            ${bait.multiplier}x
        </span>

        Drops Reroll
    `;

        case "type":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                -

                <span class="multiplier">
                    ${bait.multiplier}x
                </span>

                Chance for

                <span class="type">
                    ${bait.target}
                </span>

                Types
            `;

        case "shiny":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                -

                <span class="multiplier">
                    ${bait.multiplier}x
                </span>

                <span class="shiny">
                    Shiny
                </span>

                Chance
            `;

        case "level":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Boost Level

                <span class="multiplier">
                    +${bait.amount}
                </span>
            `;

        case "mark":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - 

                <span class="multiplier">
                    +${bait.multiplier}%
                </span>

                Mark chance
            `;

        case "iv":

            return `
        <span class="percent">
            ${bait.chance}%
        </span>

        -

        <span class="stat">
            ${bait.target}
        </span>

        IV

        <span class="multiplier">
            +${bait.amount}
        </span>
    `;

        case "alpha":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Attract

                <span class="alpha">
                    Alpha
                </span>

                Pokemon
            `;
            case "hidden ability":

    return `
        <span class="percent">
            ${bait.chance}%
        </span>

        - Attract

        <span class="stat">
            Hidden Ability
        </span>
    `;

        case "egggroup":

    if (!bait.entries)
    {
        console.error(
            "EggGroup missing entries:",
            bait
        );

        return "Invalid EggGroup data";
    }

    return bait.entries
        .map(entry => `
            <span class="percent">
                ${entry.chance}%
            </span>

            -

            <span class="multiplier">
                ${entry.multiplier}x
            </span>

            Chance for

            <span class="egg-group">
                ${entry.target}
            </span>

            Egg Group
        `)
        .join("<br>");

        case "misc":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Reduce

                <span class="stat">
                    ${bait.effect}
                </span>

                <span class="multiplier">
                    ${bait.amount}%
                </span>
            `;

        default:

            return "Unknown Bait Effect";
    }
}

// =====================
// Card Renderer
// =====================

function renderBerries(
    berriesToRender = berries
)
{
    const container =
        document.getElementById(
            "berry-container"
        );

    container.innerHTML = "";

    berriesToRender.forEach(
        berry =>
        {
            container.innerHTML += `
                <div
                    class="berry-card"
                    data-flavors="${berry.flavors
                        .map(flavor => flavor.name)
                        .join(" ")}"
                    data-category="${berry.bait.category.toLowerCase()}">

                    <h3>
                        ${berry.name}
                    </h3>

                    <div class="image-container">

                        <img
                            class="berry-image"
                            src="${berry.image}"
                            alt="${berry.name}">

                        <div class="tooltip">

                            <h4>
                                Flavor Info
                            </h4>

                            <div class="flavor-list">

                                ${renderFlavors(
                                    berry.flavors
                                )}

                            </div>

                            <h4>
                                Bait Info
                            </h4>

                            <p>

                                ${renderBait(
                                    berry.bait
                                )}

                            </p>

                        </div>

                    </div>

                    <p>
                        ${berry.description}
                    </p>

                    <label class="berry-checkbox">

                        <input
                            type="checkbox"
                            class="berry-checkbox-input"
                            id="${berry.id}-cb">

                        Obtained

                    </label>

                </div>
            `;
        }
    );

    setupCheckboxes();

    setupTooltips();
}

function setupTooltips()
{
    const globalTooltip =
        document.getElementById(
            "global-tooltip"
        );

    document
        .querySelectorAll(
            ".image-container"
        )
        .forEach(container =>
        {
            const tooltip =
                container.querySelector(
                    ".tooltip"
                );

            container.addEventListener(
                "mouseenter",
                () =>
                {
                    globalTooltip.innerHTML =
                        tooltip.innerHTML;

                    globalTooltip.style.display =
                        "block";
                }
            );

            container.addEventListener(
                "mouseleave",
                () =>
                {
                    globalTooltip.style.display =
                        "none";
                }
            );

            container.addEventListener(
                "mousemove",
                event =>
                {
                    positionTooltip(
                        globalTooltip,
                        event.clientX,
                        event.clientY
                    );
                }
            );
        });
}

function positionTooltip(
    tooltip,
    mouseX,
    mouseY
)
{
    const padding = 15;

    let left =
        mouseX + padding;

    let top =
        mouseY + padding;

    const rect =
        tooltip.getBoundingClientRect();

    if (
        left + rect.width >
        window.innerWidth
    )
    {
        left =
            mouseX -
            rect.width -
            padding;
    }

    if (
        top + rect.height >
        window.innerHeight
    )
    {
        top =
            mouseY -
            rect.height -
            padding;
    }

    tooltip.style.left =
        left + "px";

    tooltip.style.top =
        top + "px";
}

function searchBerries()
{
    const searchInput =
        document.getElementById(
            "berry-search"
        );

    if (!searchInput)
    {
        return;
    }

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();

    const cards =
        document.querySelectorAll(
            ".berry-card"
        );

    cards.forEach(
        card =>
        {
            const searchableText =
                card.textContent
                    .toLowerCase();

            if (
                searchableText.includes(
                    searchTerm
                )
            )
            {
                card.style.display =
                    "";
            }
            else
            {
                card.style.display =
                    "none";
            }
        }
    );
}

function clearAllProgress()
{
    const confirmed =
        confirm(
            "Are you sure you want to clear all obtained berry progress? This cannot be undone."
        );

    if (!confirmed)
    {
        return;
    }

    document
        .querySelectorAll(
            ".berry-checkbox-input"
        )
        .forEach(
            checkbox =>
            {
                localStorage.removeItem(
                    checkbox.id
                );

                checkbox.checked =
                    false;
            }
        );

    alert(
        "All berry progress has been cleared."
    );
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const nav = header?.querySelector("nav");
  const toggleBtn = nav?.querySelector(".nav-toggle");
  const links = Array.from(nav?.querySelectorAll("a") || []);

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  links.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  function closeNav() {
    if (!nav || !toggleBtn) return;
    nav.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = nav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.addEventListener("click", (event) => {
    if (!nav?.classList.contains("is-open")) return;
    if (!header?.contains(event.target)) {
      closeNav();
    }
  });
});


// =====================
// Startup
// =====================

renderBerries();

setupCheckboxes();

setupTooltips();