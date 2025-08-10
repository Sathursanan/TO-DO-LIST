let tasks = JSON.parse(localStorage.getItem("enter") || "[]");

        function show() {
            document.getElementById("list").innerHTML = "";
            tasks.forEach((t, i) => {
                document.getElementById("list").innerHTML +=
                    `<li>${t} <button onclick="del(${i})">❌</button></li>`;
            });
        }

        function input() {
            let t = document.getElementById("enter").value;
            if (t === "") return;
            tasks.push(t);
            localStorage.setItem("enter", JSON.stringify(tasks));
            document.getElementById("enter").value = "";
            show();
        }

        function del(i) {
            tasks.splice(i, 1);
            localStorage.setItem("enter", JSON.stringify(tasks));
            show();
        }

        show();