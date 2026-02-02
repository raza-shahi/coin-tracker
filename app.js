const URL =
  " https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

const tbody = document.querySelector(".table-body");
const searchBar = document.getElementById("search_bar");
const percentageBtn = document.getElementById("percentage");
const mktCapBtn = document.getElementById("mkt_cap");

let coinData = [];

async function getCoinData() {
  try {
    let res = await fetch(URL);
    coinData = await res.json();
    appendData(coinData);
  } catch (err) {
    console.log("Error:", err);
  }
}

function appendData(data) {
  tbody.innerHTML = "";
  data.forEach((coin) => {
    let tr = document.createElement("tr");
    tr.innerHTML = `
            <td><img src="${coin.image}" alt="Coin Image" width="40"></td>
            <td>${coin.name}</td>
            <td>${coin.symbol.toUpperCase()}</td>
            <td>$${coin.current_price.toLocaleString()}</td>
            <td>$${coin.market_cap.toLocaleString()}</td>
            <td>${coin.price_change_percentage_24h.toFixed(2)}%</td>
        `;
    tbody.appendChild(tr);
  });
}

searchBar.addEventListener("input", () => {
  const value = searchBar.value.toLowerCase();
  const searchedData = coinData.filter((coin) =>
    coin.name.toLowerCase().includes(value),
  );
  appendData(searchedData);
});

percentageBtn.addEventListener("click", () => {
  const sortedDataP = [...coinData].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h,
  );
  appendData(sortedDataP);
});

mktCapBtn.addEventListener("click", () => {
  const sortedDataMkt = [...coinData].sort(
    (a, b) => b.market_cap - a.market_cap,
  );
  appendData(sortedDataMkt);
});

getCoinData();
