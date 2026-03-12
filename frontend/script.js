document.getElementById("analyzeBtn").addEventListener("click", async () => {
    const text = document.getElementById("textInput").value;

    if (!text.trim()) {
        alert("Please enter some text!");
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/api/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ text })
        });

        const data = await response.json();

        if (data.error) {
            document.getElementById("result").innerHTML = `<span style="color:red;">${data.error}</span>`;
        } else {
            document.getElementById("result").innerHTML = `
                Sentiment: <b>${data.sentiment}</b><br>
                Confidence: <b>${(data.confidence * 100).toFixed(2)}%</b>
            `;
        }
    } catch (err) {
        document.getElementById("result").innerHTML = `<span style="color:red;">Server error. Try again.</span>`;
    }
});
