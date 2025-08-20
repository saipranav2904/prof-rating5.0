function submitRating() {
  const professor = document.getElementById("professor").value;
  const course = document.getElementById("course").value;
  const teaching = document.getElementById("teaching").value;
  const grading = document.getElementById("grading").value;
  const review = document.getElementById("review").value;

  if (!professor || !course || !teaching || !grading) {
    alert("⚠️ Please fill all fields before submitting!");
    return;
  }

  const data = {
    professor,
    course,
    teaching,
    grading,
    review
  };

  // Replace with your Web App URL after deployment
  fetch("https://script.google.com/macros/s/AKfycbxdDb9PrIc5QXjJAg3ChNRpFp65vPt-EeG6U10_1NWGaYUNKQZecd5HkgPgC2w7wREhsg/exec", {
    method: "POST",
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(response => {
    alert("✅ Rating submitted successfully!");
    loadRatings();
  })
  .catch(err => console.error("Error:", err));
}

function loadRatings() {
  // Replace with your Web App URL after deployment
  fetch("https://script.google.com/macros/s/AKfycbxdDb9PrIc5QXjJAg3ChNRpFp65vPt-EeG6U10_1NWGaYUNKQZecd5HkgPgC2w7wREhsg/exec")
    .then(res => res.json())
    .then(data => {
      const resultsDiv = document.getElementById("results");
      resultsDiv.innerHTML = "";

      data.forEach(row => {
        const div = document.createElement("div");
        div.className = "review-card";
        div.innerHTML = `
          <strong>${row.professor}</strong> (${row.course})<br>
          📚 Teaching: ${row.teaching}/10 <br>
          📝 Grading: ${row.grading}/10 <br>
          💬 Review: ${row.review || "—"}
          <hr>
        `;
        resultsDiv.appendChild(div);
      });
    });
}

// Load reviews on page load
window.onload = loadRatings;
