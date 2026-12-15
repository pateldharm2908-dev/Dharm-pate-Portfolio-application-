const $ = (selector) => document.querySelector(selector);

function clock() {
  $("time").textContent = new Date().toLocaleTimeString("en-US", {
    timeZone: "America/Toronto",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

clock();
setInterval(clock, 10000);

for (const [title, list] of Object.entries({
  "Service management":
    "ServiceNow, Jira Service Management, Salesforce, Zendesk, Confluence, ITIL",
  "Application diagnostics":
    "SQL, REST APIs, JSON, HTTP status codes, FTP feeds, system log analysis",
  Infrastructure:
    "Windows, Linux, macOS, Active Directory, Microsoft 365, DNS, VPN",
  "Programming & scripting": "PowerShell, Python, JavaScript, React, HTML, CSS",
})) {
  $("#skills").insertAdjacentHTML(
    "beforeend",
    "<details><summary>" + title + "</summary><p>" + list + "</p></details>",
  );
}

const dialog = $("dialog");
const select = $("select");

for (const [name, description, question, data] of [
  [
    "SmartDesk AI",
    "IT service desk",
    "Choose an incoming ticket to preview its priority and routing.",
    {
      "Company-wide login outage":
        "P1 · Critical — Page the identity team immediately. Start an incident call and notify all staff.",
      "One user unable to print":
        "P3 · Normal — Route to desktop support and offer a nearby printer.",
      "New software request":
        "P4 · Planned — Send to the access approval queue.",
    },
  ],
  [
    "API Sentinel",
    "API health monitoring",
    "Inspect the latest response for an endpoint.",
    {
      "GET /orders": "200 OK · 86 ms — Healthy. No alert.",
      "GET /inventory":
        "503 Service Unavailable · 2,140 ms — Alert sent to the integration team in this simulation.",
      "GET /customers":
        "401 Unauthorized · 42 ms — Check the integration credentials.",
    },
  ],
  [
    "Success360",
    "Customer health dashboard",
    "Select an account to compare product adoption and support workload.",
    {
      "Cedar Studio":
        "Healthy · 94% of seats active, 0 open tickets. Schedule a quarterly review.",
      Northline:
        "At risk · 32% of seats active, 8 open tickets. Arrange a support call.",
      "Maple Works":
        "Watch · 62% of seats active, 2 open tickets. Offer onboarding for inactive users.",
    },
  ],
]) {
  const button = document.createElement("button");
  button.className = "project";
  button.innerHTML =
    name + "<small>" + description + "</small><i>↗</i>";
  $("#projects-list").append(button);
  button.onclick = () => {
    $("dialog h3").textContent = name;
    $("dialog p").textContent = question;
    select.replaceChildren(...Object.keys(data).map((key) => new Option(key, key)));
    select.onchange = () => {
      $("dialog p:last-child").textContent = data[select.value];
    };
    select.onchange();
    dialog.showModal();
  };
}
