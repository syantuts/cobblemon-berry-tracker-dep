function renderMutationDescription(berry)
{
    if (!berry.mutation)
    {
        return `
            No known mutation.
        `;
    }

    const parents =
        berry.mutation.parents
            .map(parent =>
                `<span class="mutation-parent">${parent}</span>`
            )
            .join(" + ");

    const mulch =
    `<span class="mutation-mulch">${berry.mutation.mulch}</span>`;

    return `
        <div class="mutation-description">
            <div class="mutation-parents">
                ${parents}
            </div>

            <div class="mutation-mulch-container">
                <h3>Preferred Mulch</h3>
                <p>${mulch}</p>
            </div>
        </div>
    `;
}

function renderMutationBerries(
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
                <div
                    class="berry-card"
                    data-flavors="${berry.flavors
                        .map(flavor => flavor.name)
                        .join(" ")}">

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
                        ${renderMutationDescription(
                            berry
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

const mutationBerries =
    berries.filter(
        berry => berry.mutation
    );

renderMutationBerries(
    mutationBerries
);