let progressInterval = null;

async function upload() {
    const fileInput = document.getElementById("fileInput");
    const button = document.getElementById("uploadBtn");
    const status = document.getElementById("status");
    const progressContainer = document.getElementById("progressContainer");
    const progressBar = document.getElementById("progressBar");
    const downloads = document.getElementById("downloads");

    const file = fileInput.files[0];
    if (!file) {
        alert("Please select an audio file first.");
        return;
    }

    // UI reset
    downloads.innerHTML = "";
    status.textContent = "Uploading & processing...";
    button.disabled = true;
    button.textContent = "Processing...";
    progressContainer.style.display = "block";
    progressBar.style.width = "0%";
    progressBar.textContent = "0%";

    // Fake progress (AI has no real progress API)
    let progress = 0;
    progressInterval = setInterval(() => {
        if (progress < 90) {
            progress += Math.random() * 5;
            progress = Math.min(progress, 90);
            progressBar.style.width = `${Math.floor(progress)}%`;
            progressBar.textContent = `${Math.floor(progress)}%`;
        }
    }, 500);

    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await fetch("/process", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Processing failed");
        }

        const data = await response.json();

        // Finish progress
        clearInterval(progressInterval);
        progressBar.style.width = "100%";
        progressBar.textContent = "100%";

        status.textContent = "Processing complete!";
        button.disabled = false;
        button.textContent = "Upload & Process";

        data.stems.forEach(stem => {
            const a = document.createElement("a");
            a.href = `/download/${data.job_id}/${stem}`;
            a.textContent = `Download ${stem}`;
            a.style.display = "block";
            downloads.appendChild(a);
        });

    } catch (err) {
        clearInterval(progressInterval);
        status.textContent = "Error occurred";
        button.disabled = false;
        button.textContent = "Upload & Process";
        progressContainer.style.display = "none";
        console.error(err);
    }
}
