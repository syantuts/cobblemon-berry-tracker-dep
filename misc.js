const miscOrder = [
    "shiny",
    "hidden ability",
    "alpha",
    "mark",
    "gender",
    "size",
    "reroll",
    "level",
    "misc"
];

const miscBerries =
    berries
        .filter(
            berry =>
            {
                if (
                    !berry.bait ||
                    !berry.bait.category
                )
                {
                    return false;
                }

                const category =
                    berry.bait.category
                        .toLowerCase();

                return [
                    "misc",
                    "shiny",
                    "mark",
                    "size",
                    "gender",
                    "alpha",
                    "reroll",
                    "hidden ability",
                    "level"
                ].includes(
                    category
                );
            }
        )

        .sort(
            (a, b) =>
                miscOrder.indexOf(
                    a.bait.category.toLowerCase()
                ) -
                miscOrder.indexOf(
                    b.bait.category.toLowerCase()
                )
        );

    function renderMiscBerries(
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
                                Description
                            </h4>

                            <p>
                                ${berry.description}
                            </p>

                        </div>

                    </div>

                    <p class="berry-description">

                        ${renderBait(
                            berry.bait
                        )}

                    </p>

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

renderMiscBerries(
    miscBerries
);