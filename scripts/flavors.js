const flavorBerries =
    [...berries];

let currentFlavor =
    "all";

let currentFlavorBerries =
    [...flavorBerries];

let currentSortOrder =
    "desc";

function getFlavorValue(
    berry,
    flavorName
)
{
    const flavor =
        berry.flavors.find(
            flavor =>
                flavor.name ===
                flavorName
        );

    return flavor
        ? flavor.value
        : 0;
}

function renderFlavorDescription(
    berry
)
{
    return `
        <div class="flavor-description">

            ${berry.flavors
                .map(
                    flavor => `
                        <div class="flavor-row">

                            <span class="${flavor.name}">
                                ${capitalize(
                                    flavor.name
                                )}
                            </span>

                            <span>
                                ${flavor.value}
                            </span>

                        </div>
                    `
                )
                .join("")}

        </div>
    `;
}

function renderFlavorBerries(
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
                                Description
                            </h4>

                            <p>
                                ${berry.description}
                            </p>

                            <h4>
                                Bait Info
                            </h4>

                            <p>
                                ${renderBait(
                                    berry.bait
                                )}
                            </p >

                        </div>

                    </div>

                    <div
                        class="berry-description">

                        ${renderFlavorDescription(
                            berry
                        )}

                    </div>

                    <label
                        class="berry-checkbox">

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

function filterFlavor(
    flavor
)
{
    currentFlavor =
        flavor;

    if (
        flavor === "all"
    )
    {
        currentFlavorBerries =
            [...flavorBerries];
    }
    else
    {
        currentFlavorBerries =
            flavorBerries.filter(
                berry =>
                    berry.flavors.some(
                        berryFlavor =>
                            berryFlavor.name ===
                            flavor
                    )
            );
    }

    sortFlavors(
        currentSortOrder
    );
}

function sortFlavors(
    order
)
{
    currentSortOrder =
        order;

    const sorted =
        [...currentFlavorBerries]

            .sort(
                (a, b) =>
                {
                    let aValue = 0;
                    let bValue = 0;

                    if (
                        currentFlavor !==
                        "all"
                    )
                    {
                        aValue =
                            getFlavorValue(
                                a,
                                currentFlavor
                            );

                        bValue =
                            getFlavorValue(
                                b,
                                currentFlavor
                            );
                    }
                    else
                    {
                        aValue =
                            Math.max(
                                ...a.flavors.map(
                                    flavor =>
                                        flavor.value
                                )
                            );

                        bValue =
                            Math.max(
                                ...b.flavors.map(
                                    flavor =>
                                        flavor.value
                                )
                            );
                    }

                    return order ===
                        "desc"
                        ? bValue -
                          aValue
                        : aValue -
                          bValue;
                }
            );

    renderFlavorBerries(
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

sortFlavors(
    "desc"
);