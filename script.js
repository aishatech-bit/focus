const form = document.getElementById("student-survey");
const progressBar = document.getElementById("progress-bar");
const progressLabel = document.getElementById("progress-label");
const progressCount = document.getElementById("progress-count");
const message = document.getElementById("form-message");
const submitButton = document.getElementById("submit-btn");
const successOverlay = document.getElementById("success-overlay");

const requiredNames = [
  "class_level", "school_type", "school_state", "device_access",
  "daily_device_time", "device_distraction", "concentration_difficulty",
  "focus_duration", "study_timetable", "recall_difficulty",
  "creative_enjoyment", "learning_preference", "biggest_challenge"
];

function updateProgress() {
  let answered = 0;
  requiredNames.forEach(name => {
    const field = form.elements.namedItem(name);
    if (!field) return;
    if (field instanceof RadioNodeList) {
      if (field.value) answered++;
    } else if (field.value) answered++;
  });
  const percentage = Math.round((answered / requiredNames.length) * 100);
  progressBar.style.width = `${percentage}%`;
  progressCount.textContent = `${percentage}% complete`;
  progressLabel.textContent = percentage === 100 ? "Ready to submit" : "Your progress";
}
form.addEventListener("change", updateProgress);
updateProgress();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";

  if (!form.reportValidity()) {
    message.textContent = "Please complete the required questions and consent checkbox.";
    return;
  }

  const endpoint = form.getAttribute("action");
  if (endpoint.includes("REPLACE_WITH_YOUR_FORM_ID")) {
    message.textContent = "The survey is not connected yet. Follow the Formspree setup in README.md and replace the form ID.";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Submitting…";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: new FormData(form),
      headers: { "Accept": "application/json" }
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok) {
      form.reset();
      updateProgress();
      successOverlay.hidden = false;
    } else {
      const detail = result.errors?.map(item => item.message).join(" ") || "Please try again later.";
      message.textContent = `We couldn't submit your response. ${detail}`;
    }
  } catch (error) {
    message.textContent = "A network error occurred. Check your connection and try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Submit my answers <span>→</span>';
  }
});

document.getElementById("close-success").addEventListener("click", () => {
  successOverlay.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
});
successOverlay.addEventListener("click", (event) => {
  if (event.target === successOverlay) successOverlay.hidden = true;
});