# 💰 Gold Mortgage Calculator

A stylish and efficient web app to calculate interest on gold mortgage items with precision, elegance, and ease.

---

## 🌟 Features

- 📅 Supports multiple gold item entries with mortgage date and amount  
- 📈 Calculates interest based on monthly rate with partial-month rounding  
- 📊 Displays item-wise and portfolio-level summaries  
- 💎 Elegant UI with gold-themed design and animated visuals  
- 🔁 Easily expandable with entry addition and real-time calculation  
- 🖼️ Custom golden logo with Sun, Peacock feather, and 'S' emblem  

---

## 🧮 Interest Calculation Logic

- Interest = `Principal × Rate × Months`
- Months are counted with half-month rounding:
  - 6–23 days → 0.5 month  
  - 24+ days → 1 full month  
- Minimum duration is always at least 1 month

---

## 📂 Project Structure

gold-mortgage-calculator/
│
├── app.py # Flask backend app
├── utils.py # Interest calculation logic
│
├── templates/
│ └── form.html # Main frontend HTML form
│
├── static/
│ ├── style.css # Styling and design
│ ├── scripts.js # Frontend behavior and logic
│ └── logo.png # Custom golden logo
│
└── README.md # Project documentation (this file)


🛡️ Security Note
This version is frontend-only. No history or sensitive data is stored on the backend.

✨ Credit
Made with ❤️ by Suraj A.
Design direction inspired by elegant gold-finance UIs.
