function analyzeResume() {
    const fileInput = document.getElementById("resumeInput");
    const loading = document.getElementById("loading");
    const output = document.getElementById("output");

    if (!fileInput.files.length) {
        alert("Please upload a resume (.txt file)");
        return;
    }

    const file = fileInput.files[0];

    if (!file.name.endsWith(".txt")) {
        alert("Only .txt files supported for demo");
        return;
    }

    loading.classList.remove("hidden");
    output.classList.add("hidden");

    const reader = new FileReader();

    reader.onload = function(e) {
        const text = e.target.result.toLowerCase();

        let score = 0;
        let feedback = [];
        let skills = [];

        // Section checks
        if (text.includes("education")) {
            score += 20;
        } else {
            feedback.push("Missing Education section");
        }

        if (text.includes("project")) {
            score += 20;
        } else {
            feedback.push("Add Projects section");
        }

        if (text.includes("skill")) {
            score += 20;
        } else {
            feedback.push("Add Skills section");
        }

        if (text.includes("experience")) {
            score += 10;
        } else {
            feedback.push("Consider adding Experience");
        }

        // Skill detection
        const techSkills = ["c++", "python", "javascript", "html", "css", "react"];

        techSkills.forEach(skill => {
            if (text.includes(skill)) {
                skills.push(skill);
                score += 5;
            }
        });

        // Cap score
        if (score > 100) score = 100;

        document.getElementById("score").innerText = "Score: " + score + "/100";
        document.getElementById("skills").innerText = "Detected Skills: " + (skills.length ? skills.join(", ") : "None");

        document.getElementById("feedback").innerText =
            feedback.length ? "Suggestions: " + feedback.join(", ") : "Great Resume!";

        loading.classList.add("hidden");
        output.classList.remove("hidden");
    };

    reader.readAsText(file);
}