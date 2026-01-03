const projectData = {
    _id: {
        $oid: "63b64dc9e3b230ebb60a495d",
    },
    _key: "topic:2085",
    category: "Course",
    cid: {
        $numberDouble: "NaN",
    },
    commitment: "4 hours",
    commitment_type: "custom",
    deadline: "",
    description:
        "<p>Have you ever thought, Pareto's Law can be applied to cooking? Your thinking starts when you start thinking beyond your thinking.</p>\n<p>Let's prepare Sandwiches, we will use Pareto&rsquo;s Law. That&rsquo;s an 80-20 approach.<br>80% of the time in researching, and planning and 20% of the time in implementation.</p>\n<p>So for preparing sandwiches, we need vegetables, bread, cheese, butter and much more. So initially we collect all the stuff and then chop the vegetables, grate the cheese, and make a mash of potato. So this all comes in 80% and then comes 20% where we will roast the bread, spread the sauce, place the mash put some cheese, and heat it for a while and our sandwich is ready.</p>\n<p>Similarly while creating any functionality 80% of the time is spent on consequences that might appear, some parameters we have to take care of, the scope of the variable, and some dependent functions, and then 20% comes from implementation.</p>\n<p>Let's start thinking together, and search for how you can get the essence of project management.</p>",
    faqs: [],
    globalTags: [],
    isActive: true,
    lastposttime: 0,
    learning_outcomes: [
        "Bare minimum knowledge of project management",
        "4SA Concept",
        "Would be able to handle any project efficiently",
    ],
    mainPid: 0,
    postcount: 0,
    pre_requisites: [
        "An open mind to learn any concept",
        "Thought of Unlearning and Relearning ",
    ],
    project_image:
        "https://bs-uploads.toptal.io/blackfish-uploads/components/seo/content/og_image_file/og_image/1114276/0413_What_is_a_Technical_Project_Manager_Luke_Social-21e35c2d76465934c0f844c396db762a.png",
    short_description:
        "You can learn project management by applying the simple methods of project management. How you can apply project management in each and every step of your deliverables? Let's figure it out together",
    slug: "2085/technical-project-management",
    status: "published",
    tasks: [
        {
            task_id: 18882,
            task_title: "Explore the world of management",
            task_description:
                "As a project manager, you play an important role in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",
            status: "notworkyet",
            assets: [
                {
                    asset_id: 18883,
                    asset_title: "Technical Project Management",
                    asset_description:
                        "Story of Alignment\r\nScope of Agility\r\nSpecific Accountable \r\nStaggering Approach\r\n\r\n",
                    asset_content: " https://www.youtube.com/embed/TiMRwri1xJ8",
                    asset_type: "display_asset",
                    asset_content_type: "video",
                },
                {
                    asset_id: 18884,
                    asset_title: "Threadbuild",
                    asset_description:
                        "Watch the video and thread build, and jot out key threads while watching that video.",
                    asset_content: " ",
                    asset_type: "input_asset",
                    asset_content_type: "threadbuilder",
                },
                {
                    asset_id: 18885,
                    asset_title: "Structure you pointers ",
                    asset_description:
                        "Write a 400-500 word article, from your thread. Publish your understanding, and showcase your learning to the entire world.",
                    asset_content: " ",
                    asset_type: "input_asset",
                    asset_content_type: "article",
                },
                {
                    asset_id: 18886,
                    asset_title: "4SA Method",
                    asset_description: "To explore more read more",
                    asset_content:
                        " https://dtthon.deepthought.education/sharer?id=01aa3cff-db8e-8d9d-afc0-1671715937878",
                    asset_type: "display_asset",
                    asset_content_type: "article",
                },
            ],
        },
    ],
    tid: 2085,
    timestamp: 1672891849700,
    title: "Technical Project Management",
    type: "project",
    uid: 100,
    viewcount: 0,
    publishedAt: 1672893847792,
};

let activeTaskId = null;

document.addEventListener("DOMContentLoaded", () => {
    initProject(projectData);
    initSidebar();
});

function initProject(data) {
    if (!data) return;
    const projectTitleEl = document.getElementById("project-title");
    if (projectTitleEl) projectTitleEl.innerText = data.title;

    const currentTask = data.tasks[0];
    if (currentTask) {
        activeTaskId = currentTask.task_id;
        document.getElementById("task-title").innerText =
            currentTask.task_title;
        document.getElementById("task-description").innerText =
            currentTask.task_description;
        renderJourneyBoard(data, activeTaskId);
        renderAssets(currentTask.assets);
    }
}

function initSidebar() {
    const leftSidebar = document.getElementById("left-sidebar");
    const toggleBtn = document.getElementById("left-sidebar-toggle");
    const toggleIcon = toggleBtn.querySelector("i");

    toggleBtn.addEventListener("click", () => {
        leftSidebar.classList.toggle("expanded");
        leftSidebar.classList.toggle("collapsed");

        if (leftSidebar.classList.contains("expanded")) {
            toggleIcon.classList.remove("fa-arrow-right");
            toggleIcon.classList.add("fa-arrow-left");
        } else {
            toggleIcon.classList.remove("fa-arrow-left");
            toggleIcon.classList.add("fa-arrow-right");
        }
    });
    // Right Sidebar Toggle
    const rightSidebar = document.querySelector(".right-sidebar");
    const noticeBoardTab = document.querySelector(".notice-board-tab");

    if (noticeBoardTab) {
        noticeBoardTab.addEventListener("click", () => {
            rightSidebar.classList.toggle("expanded");
        });
    }

    // Floating Actions & Navbar Buttons (Mock functionality)
    document
        .querySelectorAll(".action-btn, .nav-icon-btn, .submit-task-btn")
        .forEach((btn) => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const btnText = btn.innerText || "this button";
                alert(
                    `You clicked ${btnText.trim()}! Functionality coming soon.`
                );
            });
        });
}

function selectTaskById(taskId) {
    const task = projectData.tasks.find((t) => t.task_id === taskId);
    if (!task) return;
    activeTaskId = taskId;
    document.getElementById("task-title").innerText = task.task_title;
    document.getElementById("task-description").innerText =
        task.task_description;
    renderJourneyBoard(projectData, activeTaskId);
    renderAssets(task.assets);
}

function renderJourneyBoard(data, activeTaskId) {
    const journeyList = document.getElementById("journey-list");
    journeyList.innerHTML = "";

    const projectItem = document.createElement("li");
    projectItem.className = "journey-item project-title-item";
    projectItem.innerText = data.title;
    journeyList.appendChild(projectItem);

    data.tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "journey-item task-item";
        if (task.task_id === activeTaskId) {
            li.classList.add("active");
        }

        const taskTitleSpan = document.createElement("span");
        taskTitleSpan.innerText = task.task_title;
        taskTitleSpan.addEventListener("click", () => {
            selectTaskById(task.task_id);
        });
        li.appendChild(taskTitleSpan);

        if (task.assets && task.assets.length > 0) {
            const ul = document.createElement("ul");
            task.assets.forEach((asset) => {
                const assetLi = document.createElement("li");
                assetLi.innerText = asset.asset_title;
                ul.appendChild(assetLi);
            });
            li.appendChild(ul);
        }

        journeyList.appendChild(li);
    });
}

function renderAssets(assets) {
    const assetsContainer = document.getElementById("assets-grid");
    assetsContainer.innerHTML = "";

    assets.forEach((asset) => {
        const assetElement = createAssetComponent(asset);
        assetsContainer.appendChild(assetElement);
    });
}

function createAssetComponent(asset) {
    const container = document.createElement("div");
    container.className = "asset-card";

    const header = document.createElement("div");
    header.className = "asset-header";

    const title = document.createElement("h3");
    title.innerText = asset.asset_title;

    const infoIcon = document.createElement("div");
    infoIcon.className = "info-icon";
    infoIcon.innerText = "i";

    header.appendChild(title);
    header.appendChild(infoIcon);

    const body = document.createElement("div");
    body.className = "asset-body";

    const descriptionSection = document.createElement("div");
    descriptionSection.className = "asset-description";

    const descHeader = document.createElement("div");
    descHeader.className = "desc-header";
    const arrowIcon = document.createElement("i");
    arrowIcon.className = "fas fa-chevron-up";
    const descLabel = document.createElement("span");
    descLabel.innerHTML = "<b>Description</b>";
    descHeader.appendChild(descLabel);
    descHeader.appendChild(arrowIcon);

    const descContent = document.createElement("div");
    descContent.className = "desc-content";
    descContent.style.paddingTop = "10px";
    descContent.innerHTML = `<p>${asset.asset_description}</p>`;
    descContent.style.display = "block";

    arrowIcon.addEventListener("click", (e) => {
        e.stopPropagation();
        if (descContent.style.display === "none") {
            descContent.style.display = "block";
            arrowIcon.className = "fas fa-chevron-up";
        } else {
            descContent.style.display = "none";
            arrowIcon.className = "fas fa-chevron-down";
        }
    });

    descriptionSection.appendChild(descHeader);
    descriptionSection.appendChild(descContent);

    // Content Section
    const contentSection = document.createElement("div");
    contentSection.className = "asset-content-wrapper";
    contentSection.innerHTML = getAssetContentHTML(asset);

    // ---------------------------------------------------------
    // Add Interactivity to Dynamic Content (Threadbuilder, 4SA)
    // ---------------------------------------------------------

    // 1. Threadbuilder: Add Sub-thread
    const addSubThreadBtn = contentSection.querySelector(".add-subthread-btn");
    if (addSubThreadBtn) {
        addSubThreadBtn.addEventListener("click", () => {
            const threadSection =
                contentSection.querySelector(".thread-section");
            const threadRows = threadSection.querySelectorAll(".thread-row");
            const lastRow = threadRows[threadRows.length - 1];

            // Clone the last row
            const newRow = lastRow.cloneNode(true);

            // Clear inputs in new row
            newRow
                .querySelectorAll("textarea")
                .forEach((tx) => (tx.value = ""));

            // Insert before the button
            threadSection.insertBefore(newRow, addSubThreadBtn);
        });
    }

    // 2. 4SA Method: Accordion
    const accordionHeaders =
        contentSection.querySelectorAll(".accordion-header");
    accordionHeaders.forEach((header) => {
        header.addEventListener("click", () => {
            const body = header.nextElementSibling; // The .accordion-body
            const icon = header.querySelector("i");

            if (body.style.display === "none" || !body.style.display) {
                body.style.display = "block";
                if (icon) icon.className = "fas fa-chevron-up";
            } else {
                body.style.display = "none";
                if (icon) icon.className = "fas fa-chevron-down";
            }
        });

        // Initialize state (Collapse all except first? Or expand all? Screenshot shows expanded)
        // Let's default to expanded, so click toggles to hide.
        // Actually, usually accordions start collapsed except one.
        // Let's set initial state to expanded to match "See More" visibility
        const body = header.nextElementSibling;
        if (body) body.style.display = "block";
    });

    body.appendChild(descriptionSection);
    body.appendChild(contentSection);

    container.appendChild(header);
    container.appendChild(body);

    return container;
}

function getAssetContentHTML(asset) {
    // 1. Threadbuilder (Asset ID 18884)
    if (asset.asset_content_type === "threadbuilder") {
        return `
            <div class="thread-section">
                <div class="thread-header-bar">
                    <i class="fas fa-chevron-up"></i>
                    <span class="thread-header-title">Thread A</span>
                </div>
                <div class="thread-row">
                    <div class="thread-col">
                        <div class="sub-thread-card">
                            <label>Sub thread 1</label>
                            <textarea placeholder="Enter Text here"></textarea>
                        </div>
                        <div class="thread-icons">
                            <i class="fas fa-lightbulb"></i>
                            <i class="fas fa-comment-alt"></i>
                            <i class="fas fa-question"></i>
                            <i class="fas fa-spa"></i>
                        </div>
                    </div>
                    <div class="thread-col">
                         <div class="sub-thread-card">
                            <label>Sub Interpretation 1</label>
                            <textarea placeholder="Enter Text here"></textarea>
                        </div>
                        <div class="thread-selects">
                             <select><option>Select Categ</option></select>
                             <select><option>Select Proces</option></select>
                        </div>
                    </div>
                </div>
                
                <button class="add-subthread-btn">+ Sub-thread</button>
                
                <div class="sub-thread-card summary-card">
                    <label>Summary for Thread A</label>
                    <textarea placeholder="Enter Text Here"></textarea>
                </div>
            </div>
        `;
    }

    // 2. Structure your pointers (Asset ID 18885) - Input Asset / Article
    // Identified by asset_type 'input_asset' and content_type 'article'
    if (
        asset.asset_type === "input_asset" &&
        asset.asset_content_type === "article"
    ) {
        return `
            <div class="structure-pointers-section">
                <div class="input-block">
                    <label>Title</label>
                    <input type="text" class="simple-input">
                </div>
                <div class="input-block">
                    <label>Content</label>
                    <div class="wysiwyg-editor">
                        <div class="editor-toolbar">
                            <span>File</span>
                            <span>Edit</span>
                            <span>View</span>
                            <span>Insert</span>
                            <span>Format</span>
                            <span>Tools</span>
                            <span>Table</span>
                            <span>Help</span>
                            <div class="toolbar-icons">
                                <i class="fas fa-undo"></i>
                                <i class="fas fa-redo"></i>
                                <i class="fas fa-expand-arrows-alt"></i>
                                <span class="para-text">Paragraph</span>
                                <i class="fas fa-ellipsis-h"></i>
                            </div>
                        </div>
                        <div class="editor-content-area"></div>
                    </div>
                </div>
            </div>
        `;
    }

    // 3. 4SA Method (Asset ID 18886) - Display Asset / Article
    if (
        asset.asset_type === "display_asset" &&
        asset.asset_content_type === "article"
    ) {
        const url = asset.asset_content.trim();
        return `
            <div class="method-4sa-section">
                <div class="accordion-item">
                    <div class="accordion-header gray-bg">
                        <i class="fas fa-chevron-up"></i>
                        <span>Introduction</span>
                    </div>
                    <div class="accordion-body">
                        <p>The 4SA Method , How to bring a idea into progress ?</p>
                        <a href="${url}" target="_blank" rel="noopener noreferrer" class="see-more">See More</a>
                    </div>
                </div>
                
                <div class="accordion-item">
                    <div class="accordion-header white-bg border-header">
                        <i class="fas fa-chevron-up"></i>
                        <span>Thread A</span>
                    </div>
                    <div class="accordion-body">
                        <p>How are you going to develop your stratergy ? Which method are you going to use to develop a stratergy ? What if the project is lengthy?</p>
                        <a href="${url}" target="_blank" rel="noopener noreferrer" class="see-more">See More</a>
                    </div>
                </div>

                 <div class="accordion-item">
                    <div class="accordion-header white-bg border-header">
                        <span class="example-title">Example 1</span>
                    </div>
                    <div class="accordion-body">
                        <p>You have a concept , How will you put into progress?</p>
                        <a href="${url}" target="_blank" rel="noopener noreferrer" class="see-more">See More</a>
                    </div>
                </div>
            </div>
        `;
    }

    // 4. Video
    if (asset.asset_content_type === "video") {
        const videoUrl = asset.asset_content.trim();
        return `
            <div class="video-container">
                <iframe src="${videoUrl}" allowfullscreen></iframe>
            </div>
        `;
    }

    return `<div class="unknown-asset"><p>Content not available</p></div>`;
}
