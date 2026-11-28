const natureOrder = [
    "Attack",
    "Defense",
    "Sp. Atk",
    "Sp. Def",
    "Speed"
];

const natureBerries =
    berries
        .filter(
            berry =>
                berry.bait &&
                berry.bait.category &&
                berry.bait.category.toLowerCase() ===
                "nature"
        )
        .sort(
            (a, b) =>
                natureOrder.indexOf(
                    a.bait.target
                ) -
                natureOrder.indexOf(
                    b.bait.target
                )
        );

let currentNatureBerries =
    [...natureBerries];

let currentSortOrder =
    "nature";

function renderNatureBerries(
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

function filterNature(
    nature
)
{
    if (
        nature === "all"
    )
    {
        currentNatureBerries =
            [...natureBerries];
    }
    else
    {
        currentNatureBerries =
            natureBerries.filter(
                berry =>
                    berry.bait.target ===
                    nature
            );
    }

    if (
        currentSortOrder === "nature"
    )
    {
        renderNatureBerries(
            currentNatureBerries
        );
    }
    else
    {
        sortNatureBerries(
            currentSortOrder
        );
    }
}

function sortNatureBerries(
    order
)
{
    currentSortOrder =
        order;

    const sorted =
        [...currentNatureBerries]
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

                    return (
                        a.bait.chance -
                        b.bait.chance
                    );
                }
            );

    renderNatureBerries(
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

renderNatureBerries(
    natureBerries
);