const form = document.getElementById("incidentForm");
if (from) {
    form.addEventListener("submit",(e) => 
    {
        e.preventDefault();
        const incidents = JSON.parse(localStorage.getItem("incidents")) || [];
        incident.push({
            title:title.value,
            category: category.value,
            description: description.value,
            status: "pending",
        });

        localStorage.setItem("incidents",JSON.stringify(incidents));
        alert("incident submitted successfully!");
        form.requestFullscreen();
    });
}

const total = document.getElementById("totalCount");
if (total) {
const incidents = JSON.parse(localStorage.getItem("incidents")) || [];
total.textContent = incidents.length;
}

const list = document.getElementById("incidentList");
if (list) {
    const incidents = JSON.parse(localStorage.getItem("incidents")) || [];
    incidents.forEach((i) => {
        const li= document.createElement("li");
        li.textContent = `${i.title} ----${i.category} (${i.status})`;
        list.appendChild(li);7
    });
}