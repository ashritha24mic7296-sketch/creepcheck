async function analyze() {
  const chat = document.getElementById("chat").value.trim();
  const resultDiv = document.getElementById("result");

  if (!chat) {
    resultDiv.innerHTML = "Enter chat 💗";
    return;
  }

  resultDiv.innerHTML = "Analyzing... 💭";

  try {
    const res = await fetch("/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ chat })
    });

    const data = await res.json();

    resultDiv.innerHTML = `
      <h3>💗 Vibe: ${data.vibe}</h3>
      <p>${data.summary}</p>
    `;
  } catch (err) {
    console.error(err);
    resultDiv.innerHTML = `<p style="color:red;">Error 😭</p>`;
  }
}