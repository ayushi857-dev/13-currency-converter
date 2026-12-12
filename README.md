# 💱 Currency Converter

A glassy currency converter with live exchange rates, a swap button with spin animation and quick-pair chips.

![Currency Converter screenshot](screenshot.png)

## ✨ Features
- Live rates from the free `open.er-api.com` API
- Offline fallback rates if the API is unreachable (clearly labelled)
- Swap currencies with a rotating button
- Quick pairs: USD→INR, EUR→USD, GBP→INR, JPY→USD
- Live recalculation as you type
- Supports 10 major currencies

## 🛠 Tech Stack
- HTML5, CSS3 (glassmorphism, keyframes)
- Vanilla JavaScript (`fetch`, `Intl`/`toLocaleString`)

## 🚀 How to Run
Open `index.html` in your browser. An internet connection is needed for live rates.

## 🔌 API
Rates come from `https://open.er-api.com/v6/latest/USD`. Conversion uses USD as the base:
`result = amount × rates[to] / rates[from]`

## 📂 Structure
```
13-currency-converter/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Calling a public REST API and handling failures
- Converting between currencies with a common base
- Graceful fallback when the network fails
