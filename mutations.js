function renderMutationDescription(
    berry
)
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

    return `
        Plant ${parents}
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