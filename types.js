const typeBerries =
    berries.filter(
        berry =>
        {
            if (!berry.bait)
            {
                return false;
            }

            return (
                berry.bait.category
                    .toLowerCase() ===
                "type"
            );
        }
    );

function renderTypeBerries(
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

renderTypeBerries(
    typeBerries
);