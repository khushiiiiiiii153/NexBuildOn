function showProfile() {
    document.getElementById("home").style.display = "none";
    document.getElementById("profile").style.display = "block";
    window.scrollTo(0, 0);
}

function generatePlan() {

    let name = document.getElementById("name").value;
    let branch = document.getElementById("branch").value;
    let year = document.getElementById("year").value;
    let skills = document.getElementById("skills").value;
    let goal = document.getElementById("goal").value;

    if (!name || !branch || !year || !skills || !goal) {
        alert("Please complete your profile first!");
        return;
    }

    document.getElementById("studentName").innerText = name;
    document.getElementById("careerGoal").innerText = goal;

    let skillText = skills.toLowerCase();

    if (skillText.includes("python")) {
        document.getElementById("strongSkill").innerText = "Python";
    } else {
        document.getElementById("strongSkill").innerText = skills.split(",")[0];
    }

    if (goal === "AI/ML Engineer") {
        document.getElementById("skillGap").innerText = "ML + NLP";
        document.getElementById("readiness").innerText = "58%";
    } 
    else if (goal === "Web Developer") {
        document.getElementById("skillGap").innerText = "React + APIs";
        document.getElementById("readiness").innerText = "65%";
    } 
    else {
        document.getElementById("skillGap").innerText = "DSA + React";
        document.getElementById("readiness").innerText = "62%";
    }

    document.getElementById("profile").style.display = "none";
    document.getElementById("dashboard").style.display = "block";

    window.scrollTo(0, 0);
}

function completeTask() {

    document.getElementById("nextStep").innerText =
        "Great! Task completed. Your next action is: Practice 5 SQL questions.";

    alert("Task completed! 🎉");
}

function applyOpportunity() {
    alert("Opportunity details opened! 🚀");
}

function askAI() {

    let input = document.getElementById("userQuestion");
    let question = input.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user");

    let answer = getAIResponse(question);

    setTimeout(function () {
        addMessage(answer, "ai");
    }, 500);

    input.value = "";
}


function addMessage(text, type) {

    let chatBox = document.getElementById("chatBox");

    let message = document.createElement("div");

    message.className =
        type === "user" ? "user-message" : "ai-message";

    message.innerText = text;

    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;
}


function getAIResponse(question) {

    question = question.toLowerCase();

    if (question.includes("skill") ||
        question.includes("gap")) {

        return "🔍 Your main skill gaps are DSA, React and Git. Start with DSA because it is important for Software Developer roles.";
    }

    if (question.includes("learn") ||
        question.includes("next")) {

        return "🎯 Your next best action is to complete 5 DSA problems and then start a React mini-project.";
    }

    if (question.includes("internship") ||
        question.includes("ready")) {

        return "💼 Your current Career Readiness is 62%. Improve DSA and React, then update your ATS-friendly resume before applying.";
    }

    if (question.includes("resume") ||
        question.includes("ats")) {

        return "📄 Your next step should be creating an ATS-friendly one-page resume and targeting a score above 80.";
    }

    return "🤖 Based on your profile, focus on DSA, React and project development. I recommend following your 90-Day Career Roadmap.";
}


function quickQuestion(type) {

    let question = "";

    if (type === "skill") {
        question = "What is my skill gap?";
    }

    if (type === "roadmap") {
        question = "What should I learn next?";
    }

    if (type === "internship") {
        question = "Am I internship ready?";
    }

    document.getElementById("userQuestion").value = question;

    askAI();
}

function analyzeResume() {

    let name = document.getElementById("resumeName").value;
    let skills = document.getElementById("resumeSkills").value;
    let summary = document.getElementById("resumeSummary").value;
    let projects = document.getElementById("resumeProjects").value;

    if (!name || !skills || !summary || !projects) {
        alert("Please complete all resume details!");
        return;
    }

    let score = 50;

    if (skills.length > 20) score += 10;
    if (summary.length > 50) score += 10;
    if (projects.length > 50) score += 15;
    if (projects.toLowerCase().includes("github")) score += 5;
    if (projects.toLowerCase().includes("project")) score += 5;

    if (score > 95) score = 95;

    document.querySelector(".ats-score").innerText =
        score + "/100";

    document.querySelector(".ats-result p").innerText =
        score >= 80
        ? "Excellent! Your resume is ATS-ready. 🚀"
        : "Improve your skills, projects and keywords to increase your ATS score.";
}