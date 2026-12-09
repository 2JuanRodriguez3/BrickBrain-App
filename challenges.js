/* =========================================
   BRICKBRAIN
   Adaptive Challenges
========================================= */


/* =========================================
   DIFFICULTIES
========================================= */

const difficulties = [
    "Beginner",
    "Easy",
    "Intermediate",
    "Advanced",
    "Expert"
];


/* =========================================
   BUILD TYPES
========================================= */

const buildTypes = [
    "Vehicle",
    "Building",
    "Creature",
    "Robot"
];


/* =========================================
   CHALLENGE LIBRARY
========================================= */

const challengeLibrary = {

    Beginner: {
        Vehicle: [
            "Build a small four-wheeled vehicle.",
            "Build a simple race car.",
            "Build a tiny delivery truck."
        ],

        Building: [
            "Build a small LEGO house.",
            "Build a simple shop with an entrance.",
            "Build a small shelter."
        ],

        Creature: [
            "Build a small animal using basic bricks.",
            "Build a simple LEGO bird.",
            "Build a tiny creature with four legs."
        ],

        Robot: [
            "Build a small standing robot.",
            "Build a simple helper robot.",
            "Build a tiny robot with two arms."
        ]
    },


    Easy: {
        Vehicle: [
            "Build a vehicle with working wheels and space for a driver.",
            "Build a compact off-road vehicle.",
            "Build a small emergency vehicle with recognizable details."
        ],

        Building: [
            "Build a house with at least two rooms.",
            "Build a small store with a detailed front entrance.",
            "Build a tower with at least two different sections."
        ],

        Creature: [
            "Build an animal with movable legs or wings.",
            "Build a fantasy creature using at least three colors.",
            "Build a creature with a recognizable head and body."
        ],

        Robot: [
            "Build a robot with movable arms.",
            "Build a service robot with a specific purpose.",
            "Build a robot with a detailed head and body."
        ]
    },


    Intermediate: {
        Vehicle: [
            "Build an off-road vehicle with suspension-inspired details and storage.",
            "Build a futuristic vehicle with a detailed cockpit.",
            "Build a utility vehicle designed for a specific job."
        ],

        Building: [
            "Build a two-story structure with an interior.",
            "Build a detailed workshop with multiple functional areas.",
            "Build a compact headquarters with at least three rooms."
        ],

        Creature: [
            "Build an articulated creature with movable limbs.",
            "Build a fantasy creature with wings and a detailed head.",
            "Build an animal with realistic proportions and multiple points of articulation."
        ],

        Robot: [
            "Build an articulated robot with movable arms and legs.",
            "Build a robot designed to complete a specific task.",
            "Build a mechanical robot with visible technical details."
        ]
    },


    Advanced: {
        Vehicle: [
            "Build a detailed vehicle with steering-inspired mechanics and a functional feature.",
            "Build a futuristic exploration vehicle with multiple moving components.",
            "Build a specialized rescue vehicle with storage and mechanical features."
        ],

        Building: [
            "Build a multi-level structure with detailed interior spaces and a functional feature.",
            "Build a modular building that can separate into multiple sections.",
            "Build a detailed headquarters with multiple floors and specialized rooms."
        ],

        Creature: [
            "Build a highly articulated creature with a stable pose and detailed anatomy.",
            "Build a large fantasy creature with movable wings, legs, and jaw.",
            "Build a mechanical creature combining organic and robotic design."
        ],

        Robot: [
            "Build a highly articulated robot with multiple functional joints.",
            "Build a transforming robot with at least two recognizable configurations.",
            "Build a detailed utility robot with a mechanical function."
        ]
    },


    Expert: {
        Vehicle: [
            "Build a complex vehicle with multiple functional mechanisms and realistic proportions.",
            "Build a transforming vehicle with two distinct configurations.",
            "Build an advanced exploration vehicle with steering, storage, and articulated components."
        ],

        Building: [
            "Build a large modular structure with multiple floors, detailed interiors, and removable sections.",
            "Build a complex facility with interconnected rooms and at least two functional mechanisms.",
            "Build an advanced architectural model featuring multiple structural techniques."
        ],

        Creature: [
            "Build a complex articulated creature with realistic proportions and multiple mechanical features.",
            "Build a large fantasy creature capable of holding several dynamic poses.",
            "Build a detailed biomechanical creature with interconnected moving components."
        ],

        Robot: [
            "Build a complex articulated robot with advanced joint movement and functional mechanisms.",
            "Build a transforming robot with multiple configurations and stable articulation.",
            "Build an advanced mechanical robot featuring interconnected moving systems."
        ]
    }

};


/* =========================================
   DEFAULT DATA
========================================= */

const defaultData = {

    recommendedDifficulty: "Beginner",

    completed: 0,

    streak: 0,

    quickGenerated: 0,

    customGenerated: 0,

    feedback: {
        tooEasy: 0,
        justRight: 0,
        tooHard: 0
    },

    history: []

};


/* =========================================
   LOAD SAVED DATA
========================================= */

function loadData() {

    const savedData =
        localStorage.getItem("brickbrainChallengeData");

    if (!savedData) {

        return structuredClone(defaultData);

    }

    try {

        const parsed = JSON.parse(savedData);

        return {
            ...structuredClone(defaultData),
            ...parsed,

            feedback: {
                ...defaultData.feedback,
                ...(parsed.feedback || {})
            },

            history: Array.isArray(parsed.history)
                ? parsed.history
                : []
        };

    } catch (error) {

        console.error(
            "BrickBrain could not load saved challenge data.",
            error
        );

        return structuredClone(defaultData);

    }

}


let data = loadData();


/* =========================================
   CURRENT CHALLENGE
========================================= */

let currentChallenge = null;


/* =========================================
   ELEMENTS
========================================= */

const challengeContent =
    document.getElementById("challengeContent");

const recommendationBadge =
    document.getElementById("recommendationBadge");

const recommendedDifficulty =
    document.getElementById("recommendedDifficulty");

const recommendationDescription =
    document.getElementById("recommendationDescription");

const recommendationStatus =
    document.getElementById("recommendationStatus");


const completedCount =
    document.getElementById("completedCount");

const streakCount =
    document.getElementById("streakCount");

const quickCount =
    document.getElementById("quickCount");

const customCount =
    document.getElementById("customCount");


const tooEasyCount =
    document.getElementById("tooEasyCount");

const justRightCount =
    document.getElementById("justRightCount");

const tooHardCount =
    document.getElementById("tooHardCount");


const tooEasyBar =
    document.getElementById("tooEasyBar");

const justRightBar =
    document.getElementById("justRightBar");

const tooHardBar =
    document.getElementById("tooHardBar");


const challengeHistory =
    document.getElementById("challengeHistory");


/* =========================================
   SAVE DATA
========================================= */

function saveData() {

    localStorage.setItem(
        "brickbrainChallengeData",
        JSON.stringify(data)
    );

}


/* =========================================
   RANDOM HELPER
========================================= */

function randomItem(array) {

    return array[
        Math.floor(Math.random() * array.length)
    ];

}


/* =========================================
   UPDATE INTERFACE
========================================= */

function updateInterface() {

    /* Recommendation */

    recommendationBadge.textContent =
        `${data.recommendedDifficulty} Recommended`;

    recommendedDifficulty.textContent =
        data.recommendedDifficulty;


    if (data.completed === 0) {

        recommendationDescription.textContent =
            "Complete challenges and rate their difficulty to help BrickBrain learn your building experience.";

        recommendationStatus.textContent =
            "Ready to learn from your builds";

    } else {

        recommendationDescription.textContent =
            `BrickBrain recommends ${data.recommendedDifficulty} based on your challenge feedback.`;

        recommendationStatus.textContent =
            `Updated from ${data.completed} completed challenge${data.completed === 1 ? "" : "s"}`;

    }


    /* Stats */

    completedCount.textContent =
        data.completed;

    streakCount.textContent =
        data.streak;

    quickCount.textContent =
        data.quickGenerated;

    customCount.textContent =
        data.customGenerated;


    /* Feedback */

    tooEasyCount.textContent =
        data.feedback.tooEasy;

    justRightCount.textContent =
        data.feedback.justRight;

    tooHardCount.textContent =
        data.feedback.tooHard;


    updateFeedbackBars();

    renderHistory();

}


/* =========================================
   FEEDBACK BARS
========================================= */

function updateFeedbackBars() {

    const totalFeedback =
        data.feedback.tooEasy +
        data.feedback.justRight +
        data.feedback.tooHard;


    if (totalFeedback === 0) {

        tooEasyBar.style.width = "0%";
        justRightBar.style.width = "0%";
        tooHardBar.style.width = "0%";

        return;

    }


    tooEasyBar.style.width =
        `${(data.feedback.tooEasy / totalFeedback) * 100}%`;

    justRightBar.style.width =
        `${(data.feedback.justRight / totalFeedback) * 100}%`;

    tooHardBar.style.width =
        `${(data.feedback.tooHard / totalFeedback) * 100}%`;

}


/* =========================================
   HOME SCREEN
========================================= */

function showHome() {

    currentChallenge = null;

    challengeContent.innerHTML = `

        <div class="challenge-icon">

            <i class="fa-solid fa-brain"></i>

        </div>


        <h2>
            Ready for your next build?
        </h2>


        <p>
            Let BrickBrain create a challenge using your
            recommended difficulty, or customize the
            experience yourself.
        </p>


        <div class="challenge-choice-buttons">

            <button
                class="primary-button"
                id="quickGenerate"
            >

                <i class="fa-solid fa-bolt"></i>

                Quick Generate

            </button>


            <button
                class="customize-button"
                id="customizeChallenge"
            >

                <i class="fa-solid fa-sliders"></i>

                Customize Challenge

            </button>

        </div>

    `;


    document
        .getElementById("quickGenerate")
        .addEventListener(
            "click",
            quickGenerate
        );


    document
        .getElementById("customizeChallenge")
        .addEventListener(
            "click",
            showCustomization
        );

}


/* =========================================
   QUICK GENERATE
========================================= */

function getPreferences() {
    try { return JSON.parse(localStorage.getItem('brickbrainPreferences') || '{}') || {}; }
    catch { return {}; }
}
function preferredDifficulty() {
    const value = getPreferences().difficulty;
    return difficulties.includes(value) ? value : data.recommendedDifficulty;
}
function quickGenerate() {

    const difficulty = preferredDifficulty();

    const availableTypes = inventoryAvailableTypes();
    const choices = availableTypes.length ? availableTypes : buildTypes;
    const preferred = getPreferences().buildType;
    const type = choices.includes(preferred) ? preferred : randomItem(choices);

    createChallenge(
        difficulty,
        type,
        "quick"
    );

}


/* =========================================
   CUSTOMIZATION SCREEN
========================================= */

function showCustomization() {

    challengeContent.innerHTML = `

        <div class="customization-header">

            <h2>
                Customize Your Challenge
            </h2>

            <p>
                Choose the experience you want.
                BrickBrain's recommendation is optional.
            </p>

        </div>


        <div class="customization-grid">


            <div class="customization-field">

                <label for="difficultySelect">
                    Difficulty
                </label>


                <select id="difficultySelect">

                    ${difficulties.map(
                        difficulty => `

                            <option
                                value="${difficulty}"
                                ${
                                    difficulty ===
                                    preferredDifficulty()
                                        ? "selected"
                                        : ""
                                }
                            >

                                ${difficulty}

                                ${
                                    difficulty ===
                                    data.recommendedDifficulty
                                        ? " (Recommended)"
                                        : ""
                                }

                            </option>

                        `
                    ).join("")}

                </select>

            </div>


            <div class="customization-field">

                <label for="typeSelect">
                    Build Type
                </label>


                <select id="typeSelect">

                    <option value="Vehicle">
                        Vehicle
                    </option>

                    <option value="Building">
                        Building
                    </option>

                    <option value="Creature">
                        Creature
                    </option>

                    <option value="Robot">
                        Robot
                    </option>

                </select>

            </div>

        </div>


        <div class="recommendation-box">

            <i class="fa-solid fa-brain"></i>

            <div>

                <strong>
                    BrickBrain Recommendation
                </strong>

                <span>
                    ${data.recommendedDifficulty}
                </span>

            </div>

        </div>


        <div class="customization-actions">

            <button
                class="back-button"
                id="backHome"
            >

                <i class="fa-solid fa-arrow-left"></i>

                Back

            </button>


            <button
                class="primary-button"
                id="generateCustom"
            >

                <i class="fa-solid fa-wand-magic-sparkles"></i>

                Generate Challenge

            </button>

        </div>

    `;


    const preferredType = getPreferences().buildType;
    if (buildTypes.includes(preferredType)) document.getElementById("typeSelect").value = preferredType;

    document
        .getElementById("backHome")
        .addEventListener(
            "click",
            showHome
        );


    document
        .getElementById("generateCustom")
        .addEventListener(
            "click",
            generateCustomChallenge
        );

}


/* =========================================
   GENERATE CUSTOM
========================================= */

function generateCustomChallenge() {

    const difficulty =
        document.getElementById(
            "difficultySelect"
        ).value;

    const type =
        document.getElementById(
            "typeSelect"
        ).value;


    createChallenge(
        difficulty,
        type,
        "custom"
    );

}


/* =========================================
   CREATE CHALLENGE
========================================= */

function createChallenge(
    difficulty,
    type,
    generationMode
) {

    const options =
        challengeLibrary[difficulty][type];

    const challengeText =
        randomItem(options);


    currentChallenge = {

        difficulty: difficulty,

        type: type,

        challenge: challengeText,

        mode: generationMode,

        started: false

    };


    showGeneratedChallenge();

}


/* =========================================
   SHOW GENERATED CHALLENGE
========================================= */

function showGeneratedChallenge() {

    challengeContent.innerHTML = `

        <div class="challenge-icon">

            <i class="fa-solid fa-cubes"></i>

        </div>


        <div class="generated-label">

            ${currentChallenge.difficulty}
            •
            ${currentChallenge.type}

        </div>


        <h2>
            ${currentChallenge.challenge}
        </h2>


        <p>
            ${
                currentChallenge.mode === "quick"
                    ? `Generated using ${currentChallenge.difficulty} difficulty and your preferences.`
                    : "Generated using your custom challenge settings."
            }
        </p>


        <p class="inventory-guidance" id="inventoryGuidance">${inventoryGuidance(currentChallenge.type)}</p>

        <div class="generated-actions">

            <button
                class="back-button"
                id="newChallenge"
            >

                <i class="fa-solid fa-rotate"></i>

                New Challenge

            </button>


            <button
                class="primary-button"
                id="startChallenge"
            >

                <i class="fa-solid fa-play"></i>

                Start Challenge

            </button>

        </div>

    `;


    document
        .getElementById("newChallenge")
        .addEventListener(
            "click",
            showHome
        );


    document
        .getElementById("startChallenge")
        .addEventListener(
            "click",
            startChallenge
        );

}


/* =========================================
   START CHALLENGE
========================================= */

function startChallenge() {

    if (!currentChallenge) {
        return;
    }


    currentChallenge.started = true;


    challengeContent.innerHTML = `

        <div class="
            challenge-icon
            active-challenge-icon
        ">

            <i class="fa-solid fa-hammer"></i>

        </div>


        <div class="generated-label">

            CHALLENGE IN PROGRESS

        </div>


        <h2>
            ${currentChallenge.challenge}
        </h2>


        <p>

            ${currentChallenge.difficulty}
            •
            ${currentChallenge.type}

            <br><br>

            Build at your own pace.
            When you're finished, return here
            and complete the challenge.

        </p>


        <button
            class="primary-button"
            id="finishChallenge"
        >

            <i class="fa-solid fa-flag-checkered"></i>

            Finish Challenge

        </button>

    `;


    document
        .getElementById("finishChallenge")
        .addEventListener(
            "click",
            finishChallenge
        );

}


/* =========================================
   FINISH CHALLENGE
========================================= */

function finishChallenge() {

    if (!currentChallenge) {
        return;
    }


    challengeContent.innerHTML = `

        <div class="challenge-icon">

            <i class="fa-solid fa-message"></i>

        </div>


        <h2>
            How did that challenge feel?
        </h2>


        <p>
            Your feedback helps BrickBrain recommend
            the difficulty of your future challenges.
        </p>


        <div class="difficulty-feedback">

            <div class="feedback-buttons">


                <button
                    class="feedback-button"
                    data-feedback="tooEasy"
                >

                    <i class="fa-solid fa-arrow-down"></i>

                    Too Easy

                </button>


                <button
                    class="feedback-button"
                    data-feedback="justRight"
                >

                    <i class="fa-solid fa-check"></i>

                    Just Right

                </button>


                <button
                    class="feedback-button"
                    data-feedback="tooHard"
                >

                    <i class="fa-solid fa-arrow-up"></i>

                    Too Hard

                </button>


            </div>

        </div>

    `;


    document
        .querySelectorAll(
            ".feedback-button"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    submitFeedback(
                        button.dataset.feedback
                    );

                }
            );

        });

}


/* =========================================
   SUBMIT FEEDBACK
========================================= */

function submitFeedback(feedback) {

    if (!currentChallenge) {
        return;
    }


    /* Store old recommendation */

    const previousRecommendation =
        data.recommendedDifficulty;


    /* Update feedback count */

    data.feedback[feedback]++;


    /* Update completion stats */

    data.completed++;

    data.streak++;


    if (currentChallenge.mode === "quick") {

        data.quickGenerated++;

    } else {

        data.customGenerated++;

    }


    /* Adapt recommendation */

    updateRecommendation(
        feedback,
        currentChallenge.difficulty
    );


    /* Save history */

    const historyEntry = {

        challenge:
            currentChallenge.challenge,

        difficulty:
            currentChallenge.difficulty,

        type:
            currentChallenge.type,

        mode:
            currentChallenge.mode,

        feedback:
            feedback,

        previousRecommendation:
            previousRecommendation,

        newRecommendation:
            data.recommendedDifficulty,

        date:
            new Date().toLocaleDateString()

    };


    data.history.unshift(
        historyEntry
    );

    // Save completed builds independently of the recent history limit.
    let creations;
    try {
        creations = JSON.parse(localStorage.getItem("brickbrainCreations") || "[]");
    } catch {
        creations = [];
    }
    if (!Array.isArray(creations)) creations = [];
    creations.unshift({...historyEntry});
    localStorage.setItem("brickbrainCreations", JSON.stringify(creations));



    /* Keep only latest 10 */

    data.history =
        data.history.slice(0, 10);


    saveData();

    updateInterface();

    showCompletion(
        feedback,
        previousRecommendation
    );

}


/* =========================================
   ADAPTIVE RECOMMENDATION
========================================= */

function updateRecommendation(
    feedback,
    challengeDifficulty
) {

    const challengeIndex =
        difficulties.indexOf(
            challengeDifficulty
        );


    let newIndex =
        challengeIndex;


    /*
        Too Easy:
        Recommend one difficulty above
        the challenge the user completed.
    */

    if (feedback === "tooEasy") {

        newIndex =
            Math.min(
                challengeIndex + 1,
                difficulties.length - 1
            );

    }


    /*
        Too Hard:
        Recommend one difficulty below
        the challenge the user completed.
    */

    else if (feedback === "tooHard") {

        newIndex =
            Math.max(
                challengeIndex - 1,
                0
            );

    }


    /*
        Just Right:
        Keep recommending the difficulty
        the user just completed.
    */

    else if (feedback === "justRight") {

        newIndex =
            challengeIndex;

    }


    data.recommendedDifficulty =
        difficulties[newIndex];

}


/* =========================================
   COMPLETION SCREEN
========================================= */

function showCompletion(
    feedback,
    previousRecommendation
) {

    const feedbackText = {

        tooEasy:
            "Too Easy",

        justRight:
            "Just Right",

        tooHard:
            "Too Hard"

    };


    const recommendationChanged =
        previousRecommendation !==
        data.recommendedDifficulty;


    challengeContent.innerHTML = `

        <div class="
            challenge-icon
            active-challenge-icon
        ">

            <i class="fa-solid fa-check"></i>

        </div>


        <div class="generated-label">

            CHALLENGE COMPLETE

        </div>


        <h2>
            Nice build!
        </h2>


        <p>

            You rated this challenge

            <strong>
                ${feedbackText[feedback]}
            </strong>.

            <br><br>

            ${
                recommendationChanged
                    ? `BrickBrain adjusted your recommended difficulty from <strong>${previousRecommendation}</strong> to <strong>${data.recommendedDifficulty}</strong>.`
                    : `BrickBrain recommends staying at <strong>${data.recommendedDifficulty}</strong> for your next challenge.`
            }

        </p>


        <button
            class="primary-button"
            id="nextChallenge"
        >

            <i class="fa-solid fa-arrow-right"></i>

            Next Challenge

        </button>

    `;


    document
        .getElementById("nextChallenge")
        .addEventListener(
            "click",
            showHome
        );

}


/* =========================================
   HISTORY
========================================= */

function renderHistory() {

    if (data.history.length === 0) {

        challengeHistory.innerHTML = `

            <div class="challenge-history-empty">

                <i class="fa-solid fa-cubes-stacked"></i>

                <h4>
                    No challenges completed yet
                </h4>

                <p>
                    Complete your first BrickBrain
                    challenge and your build history
                    will appear here.
                </p>

            </div>

        `;

        return;

    }


    const feedbackLabels = {

        tooEasy:
            "Too Easy",

        justRight:
            "Just Right",

        tooHard:
            "Too Hard"

    };


    challengeHistory.innerHTML =
        data.history.map(entry => `

            <div class="challenge-history-item">

                <div class="challenge-history-main">

                    <div class="challenge-history-icon">

                        <i class="fa-solid fa-cubes"></i>

                    </div>


                    <div class="challenge-history-info">

                        <h4>
                            ${entry.challenge}
                        </h4>

                        <p>

                            ${entry.difficulty}
                            •
                            ${entry.type}
                            •
                            ${entry.date}

                        </p>

                    </div>

                </div>


                <div class="challenge-result">

                    ${feedbackLabels[entry.feedback]}

                </div>

            </div>

        `).join("");

}


/* =========================================
   INITIALIZE BRICKBRAIN
========================================= */

function initializeBrickBrain() {

    updateInterface();

    showHome();

}


/* =========================================
   START
========================================= */

initializeBrickBrain();
/* Inventory integration: category-based suggestions, not exact part verification. */
function inventoryAvailableTypes(){
 const inv=window.BrickBrainInventory;if(!inv)return [];
 const counts=inv.byCategory();if(inv.total()===0)return [];
 const types=[];
 if(counts.Wheels>=4 && counts.Bricks+counts.Plates>=8)types.push('Vehicle');
 if(counts.Bricks+counts.Plates>=12)types.push('Building','Creature','Robot');
 return types;
}

function inventoryGuidance(type){
 const inv=window.BrickBrainInventory;if(!inv)return 'Inventory not loaded.';
 const counts=inv.byCategory();if(inv.total()===0)return 'Your inventory is empty. Add pieces in My Inventory to receive inventory-aware suggestions.';
 const supported=inventoryAvailableTypes().includes(type);
 return supported ? `Inventory suggestion: Your ${inv.total()} saved pieces include categories that may support this ${type.toLowerCase()} build. Check individual parts before building.` : `Inventory note: This ${type.toLowerCase()} challenge may need pieces not represented in your saved inventory. You can still try it or add more pieces.`;
}
