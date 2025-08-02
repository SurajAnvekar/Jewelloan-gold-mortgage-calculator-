from datetime import date, datetime
from dateutil.relativedelta import relativedelta

TODAY = date.today()

def months_with_half(start: date, end: date = TODAY) -> float:
    rd = relativedelta(end, start)
    base_months = rd.years * 12 + rd.months
    days = rd.days

    if days >= 24:
        base_months += 1
    elif days >= 6:
        base_months += 0.5

    return max(1, base_months)

def custom_round(value: float) -> int:
    int_part = int(value)
    decimal = value - int_part
    if decimal > 0.5:
        return int_part + 1
    else:
        return int_part

def interest_due(principal: float, start_date_str: str, rate_percent: float) -> dict:
    start_date = datetime.strptime(start_date_str, "%d/%m/%Y").date()
    months = months_with_half(start_date)
    rate = rate_percent / 100
    raw_interest = principal * rate * months
    rounded_interest = custom_round(raw_interest)
    total = principal + rounded_interest

    return {
        "months": months,
        "b": rounded_interest,
        "total": round(total, 2),
        "amount": round(principal, 2)
    }
