    const CURRENCIES = ["USD","EUR","GBP","INR","JPY","AUD","CAD","CNY","AED","SGD"];
    const FALLBACK = { USD:1, EUR:0.92, GBP:0.79, INR:83.2, JPY:151.5, AUD:1.52, CAD:1.36, CNY:7.2, AED:3.67, SGD:1.34 };
    const API = "https://open.er-api.com/v6/latest/USD";

    const el = {
      amount: document.getElementById("amount"),
      from: document.getElementById("from"),
      to: document.getElementById("to"),
      out: document.getElementById("out"),
      rate: document.getElementById("rate"),
      pretty: document.getElementById("pretty"),
      swap: document.getElementById("swap"),
      convert: document.getElementById("convert"),
    };

    let rates = null;
    let isLive = false;

    CURRENCIES.forEach(c => {
      el.from.add(new Option(c, c));
      el.to.add(new Option(c, c));
    });
    el.from.value = "USD";
    el.to.value = "INR";

    async function loadRates() {
      el.rate.innerHTML = `<span class="loading">Fetching live rates...</span>`;
      try {
        const res = await fetch(API);
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        rates = data.rates;
        isLive = true;
      } catch {
        rates = FALLBACK;
        isLive = false;
      }
      calculate();
    }

    function calculate() {
      const amount = parseFloat(el.amount.value);
      if (!rates || isNaN(amount) || amount < 0) {
        el.out.value = "—";
        el.pretty.textContent = "";
        return;
      }
      // Convert via USD as base
      const rate = rates[el.to.value] / rates[el.from.value];
      const result = amount * rate;
      el.out.value = result.toLocaleString(undefined, { maximumFractionDigits: 4 });
      el.pretty.textContent = `${amount.toLocaleString()} ${el.from.value} = ${result.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${el.to.value}`;
      el.rate.textContent = `1 ${el.from.value} = ${rate.toFixed(4)} ${el.to.value}` + (isLive ? "" : " (offline rates)");
      el.pretty.style.animation = "none"; void el.pretty.offsetWidth; el.pretty.style.animation = "";
    }

    el.amount.addEventListener("input", calculate);
    el.from.addEventListener("change", calculate);
    el.to.addEventListener("change", calculate);
    el.convert.addEventListener("click", loadRates);

    el.swap.addEventListener("click", () => {
      el.swap.classList.remove("spin"); void el.swap.offsetWidth; el.swap.classList.add("spin");
      [el.from.value, el.to.value] = [el.to.value, el.from.value];
      calculate();
    });

    document.getElementById("chips").addEventListener("click", e => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      const [f, t] = chip.dataset.p.split(":");
      el.from.value = f; el.to.value = t;
      calculate();
    });

    loadRates();
  
