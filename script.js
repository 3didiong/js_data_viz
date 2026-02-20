function productFunc(...args) {
  let res = 1;

  args.forEach((arg) => {
    res *= arg;
  });

  return res;
}

console.log(productFunc(1, 2, 3, 4));

function productFunc2(...args) {
  return args.reduce((acc, arg) => {
    acc *= arg;
    return acc;
  }, 1);
}

console.log(productFunc2(1, 2, 3, 4));

const visor = tfvis.visor();

document.getElementById("show-visor").onclick = () => visor.open();
document.getElementById("hide-visor").onclick = () => visor.close();

function makeTable(data) {
  const tbody = document.querySelector("#userTable tbody");

  // Clear existing rows (optional)
  tbody.innerHTML = "";

  // Generate table rows
  data.forEach((d) => {
    const tr = document.createElement("tr");

    const idTd = document.createElement("td");
    idTd.textContent = d.id;
    tr.appendChild(idTd);

    const nameTd = document.createElement("td");
    nameTd.textContent = d.name;
    tr.appendChild(nameTd);

    const latTd = document.createElement("td");
    latTd.textContent = parseFloat(d.lat);
    tr.appendChild(latTd);

    const lonTd = document.createElement("td");
    lonTd.textContent = parseFloat(d.lon);
    tr.appendChild(lonTd);

    tbody.appendChild(tr);
  });
}

let users = [];
async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  return await response.json();
}

const transformData = (users) => {
  return users.map((user) => {
    return {
      id: user.id,
      name: user.name,
      lat: parseFloat(user.address.geo.lat),
      lon: parseFloat(user.address.geo.lng),
    };
  });
};

async function renderLineGraphWithVisor(data, { name } = {}) {
  const values = data.map((d) => ({
    x: d.id,
    y: d.value,
  }));

  const surface = {
    name: name ?? "Line Graph",
    tab: "Line Graph",
  };

  tfvis.render.linechart(
    surface,
    { values },
    {
      xLabel: "User ID",
      yLabel: "Latitude",
      height: 400,
    },
  );
}

function renderBarChartWithVisor(data, { name } = {}) {
  const surface = { name: name ?? "Bar Chart", tab: "Bar Chart" };

  const chartD = data.map((d) => ({
    index: d.id.toString(),
    value: d.value,
  }));

  tfvis.render.barchart(surface, chartD, {
    xLabel: "User ID",
    yLabel: "Latitude",
    height: 500,
  });
}

(async function main() {
  users = await getUsers();
  const d = transformData(users);

  makeTable(d);

  renderLineGraphWithVisor(
    d.map((d) => ({ id: d.id, value: d.lat })),
    { name: "UserId v Latitude Line Graph" },
  );
  renderLineGraphWithVisor(
    d.map((d) => ({ id: d.id, value: d.lon })),
    { name: "UserId v Longitude Line Graph" },
  );

  renderBarChartWithVisor(
    d.map((d) => ({ id: d.id, value: d.lat })),
    { name: "UserId v Latitude Bar Chart" },
  );
  renderBarChartWithVisor(
    d.map((d) => ({ id: d.id, value: d.lon })),
    { name: "UserId v Longitude Bar Chart" },
  );
})();
