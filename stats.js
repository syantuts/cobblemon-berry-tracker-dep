const statOrder = [
    "HP",
    "Attack",
    "Defense",
    "Sp. Atk",
    "Sp. Def",
    "Speed"
];

const statBerries =
    berries.filter(
        berry =>
            berry.bait &&
            berry.bait.category &&
            (
                berry.bait.category.toLowerCase() === "ev"
                ||
                berry.bait.category.toLowerCase() === "iv"
            )
    );

let currentStatBerries =
    [...statBerries];

let currentCategory =
    "all";

let currentSortOrder =
    "stat";

function renderStatBerries(
    berriesToRender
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
                <div class="berry-card">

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

                    <p class="berry-description">

                        ${renderBait(
                            berry.bait
                        )}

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

function filterStat(
    stat
)
{
    let filtered =
        [...statBerries];

    if (
        stat !== "all"
    )
    {
        filtered =
            filtered.filter(
                berry =>
                    berry.bait.target ===
                    stat
            );
    }

    if (
        currentCategory !== "all"
    )
    {
        filtered =
            filtered.filter(
                berry =>
                    berry.bait.category.toLowerCase() ===
                    currentCategory.toLowerCase()
            );
    }

    if (
        stat !== "all"
    )
    {
        filtered.sort(
            (a, b) =>
            {
                const aIsEV =
                    a.bait.category.toLowerCase() ===
                    "ev";

                const bIsEV =
                    b.bait.category.toLowerCase() ===
                    "ev";

                if (
                    aIsEV &&
                    !bIsEV
                )
                {
                    return -1;
                }

                if (
                    !aIsEV &&
                    bIsEV
                )
                {
                    return 1;
                }

                return 0;
            }
        );
    }

    currentStatBerries =
        filtered;

    if (
        currentSortOrder === "stat"
    )
    {
        renderStatBerries(
            currentStatBerries
        );
    }
    else
    {
        sortStatBerries(
            currentSortOrder
        );
    }
}

function filterStatCategory(
    category
)
{
    currentCategory =
        category;

    filterStat("all");
}

function sortStatBerries(
    order
)
{
    currentSortOrder =
        order;

    const sorted =
        [...currentStatBerries]
            .sort(
                (a, b) =>
                {
                    if (
                        order === "desc"
                    )
                    {
                        return (
                            b.bait.chance -
                            a.bait.chance
                        );
                    }

                    if (
                        order === "asc"
                    )
                    {
                        return (
                            a.bait.chance -
                            b.bait.chance
                        );
                    }

                    return 0;
                }
            );

    renderStatBerries(
        sorted
    );
}

function setActiveFilter(
    button
)
{
    document
        .querySelectorAll(
            ".filter-button"
        )
        .forEach(btn =>
            btn.classList.remove(
                "active"
            )
        );

    button.classList.add(
        "active"
    );
}

function setActiveCategory(
    button
)
{
    document
        .querySelectorAll(
            ".category-button"
        )
        .forEach(btn =>
            btn.classList.remove(
                "active"
            )
        );

    button.classList.add(
        "active"
    );
}

function setActiveSort(
    button
)
{
    document
        .querySelectorAll(
            ".sort-button"
        )
        .forEach(btn =>
            btn.classList.remove(
                "active"
            )
        );

    button.classList.add(
        "active"
    );
}

const defaultSorted =

    [...statBerries]

        .sort(
            (a, b) =>
            {
                const statCompare =

                    statOrder.indexOf(
                        a.bait.target
                    )

                    -

                    statOrder.indexOf(
                        b.bait.target
                    );

                if (
                    statCompare !== 0
                )
                {
                    return statCompare;
                }

                const aIsEV =
                    a.bait.category.toLowerCase() ===
                    "ev";

                const bIsEV =
                    b.bait.category.toLowerCase() ===
                    "ev";

                if (
                    aIsEV &&
                    !bIsEV
                )
                {
                    return -1;
                }

                if (
                    !aIsEV &&
                    bIsEV
                )
                {
                    return 1;
                }

                return 0;
            }
        );

renderStatBerries(
    defaultSorted
);