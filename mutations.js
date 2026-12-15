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
        {
            const parentBerry =
                berries.find(
                    berry =>
                        berry.name === parent
                );

            const image =
                parentBerry
                    ? parentBerry.image
                    : "";

            return `
                <span
                    class="mutation-parent"
                    data-image="${image}"
                    data-name="${parent}">
                    ${parent}
                </span>
            `;
        })
        .join(" + ");

    const mulch =
        `
        <span
            class="mutation-mulch"
            data-image="${berry.mutation.mulch.image}"
            data-name="${berry.mutation.mulch.name}">
            ${berry.mutation.mulch.name}
        </span>
        `;

    return `
        <div class="mutation-description">

            <div class="mutation-parents">
                ${parents}
            </div>

            <div class="mutation-mulch-container">

                <h4>Preferred Mulch</h4>
                <p>${mulch}</p>

            </div>

        </div>
    `;
}

function setupMutationPreviews()
{
    const globalTooltip =
        document.getElementById(
            "global-tooltip"
        );

    const items =
        document.querySelectorAll(
            ".mutation-parent, .mutation-mulch"
        );

    items.forEach(item =>
    {
        item.addEventListener(
            "mouseenter",
            () =>
            {
                const name =
                    item.dataset.name;

                const image =
                    item.dataset.image;

                globalTooltip.innerHTML = `
                    <div style="text-align:center;">

                        <img
                            src="${image}"
                            alt="${name}"
                            style="
                                width:75px;
                                height:75px;
                                image-rendering:pixelated;
                            ">

                        <p>
                            ${name}
                        </p>

                    </div>
                `;

                globalTooltip.style.display =
                    "block";
            }
        );

        item.addEventListener(
            "mouseleave",
            () =>
            {
                globalTooltip.style.display =
                    "none";
            }
        );

        item.addEventListener(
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

    setupMutationPreviews();
}

const mutationBerries =
    berries.filter(
        berry => berry.mutation
    );

renderMutationBerries(
    mutationBerries
);
