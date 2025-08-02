from flask import Flask, render_template, request, jsonify
from utils import interest_due

app = Flask(__name__)

@app.route("/", methods=["GET"])
def calculator():
    return render_template("form.html")

@app.route("/multi", methods=["POST"])
def multi_calculator():
    data = request.get_json()
    rate = float(data["rate"])
    results = []

    for entry in data["entries"]:
        start_date = entry["start_date"]
        amount = float(entry["amount"])
        result = interest_due(amount, start_date, rate)
        results.append({
            "start_date": start_date,
            "amount": round(amount, 2),
            "months": result["months"],
            "b": result["b"],
            "total": result["total"]
        })

    return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)
