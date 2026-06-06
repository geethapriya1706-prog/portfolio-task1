document.addEventListener("DOMContentLoaded", () => {

    fetch("http://localhost:3000/projects")
        .then(response => response.json())
        .then(data => {

            const container = document.getElementById("projects-container");

            data.forEach(project => {

                const div = document.createElement("div");
                div.classList.add("project");

                div.innerHTML = `
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                `;

                container.appendChild(div);
            });

        })
        .catch(error => {
            console.log("Error:", error);
        });

});