function createMutationBerrySpan(
    berryName
)
{
    const parentBerry =
        berries.find(
            berry =>
                berry.name === berryName
        );

    const image =
        parentBerry
            ? parentBerry.image
            : "";

    return `
        <span
            class="mutation-parent"
            data-image="${image}"
            data-name="${berryName}">

            ${berryName}

        </span>
    `;
}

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

    let mutationHtml = "";

    if (
        berry.mutation.groups
    )
    {
        mutationHtml =
            berry.mutation.groups
                .map(group =>
                {
                    if (
                        group.type ===
                        "required"
                    )
                    {
                        return `
                            <div class="mutation-group">

                                ${group.berries
                                    .map(
                                        createMutationBerrySpan
                                    )
                                    .join(" + ")}

                            </div>
                        `;
                    }

                    if (
                        group.type ===
                        "oneOf"
                    )
                    {
                        return `
                            <div class="mutation-group">

                                <strong>
                                    and one of:
                                </strong>

                                <div class="mutation-options">

                                    ${group.berries
                                        .map(
                                            berryName =>
                                                `
                                                <div>

                                                    ${createMutationBerrySpan(
                                                        berryName
                                                    )}

                                                </div>
                                            `
                                        )
                                        .join("")}

                                </div>

                            </div>
                        `;
                    }

                    return "";
                })
                .join("");
    }

    else if (
        berry.mutation.parents
    )
    {
        mutationHtml =
            `
                <div
                    class="mutation-parents">

                    ${berry.mutation.parents
                        .map(
                            createMutationBerrySpan
                        )
                        .join(" + ")}

                </div>
            `;
    }

    const mulch =
        berry.mutation.mulch
            ? `
                <span
                    class="mutation-mulch"
                    data-image="${berry.mutation.mulch.image}"
                    data-name="${berry.mutation.mulch.name}">

                    ${berry.mutation.mulch.name}

                </span>
              `
            : "";

   return `
    <div class="mutation-description">

        <div class="mutation-ingredients">

            ${mutationHtml}

        </div>

        <div class="mutation-mulch-container">

            <h4>
                Preferred Mulch:
            </h4>

            <p>
                ${mulch}
            </p>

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

    if (!globalTooltip)
    {
        return;
    }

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

                globalTooltip.innerHTML =
                    `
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
                    class="berry-card">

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

                    <div
                        class="berry-description">

                        ${renderMutationDescription(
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
    setupMutationPreviews();
}

const mutationBerries =
    berries.filter(
        berry =>
            berry.mutation
    );

renderMutationBerries(
    mutationBerries
);