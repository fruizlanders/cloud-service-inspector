def analyze_orders(logs):
    stuck_orders = [log for log in logs if log["is_stuck"]]
    failed_orders = [log for log in logs if log["status"] == "FAILED"]
    total = len(logs)
    healthy = total - len(stuck_orders) - len(failed_orders)
    health_score = round((healthy / total) * 100, 1) if total > 0 else 100
    return {
        "total_orders": total,
        "healthy_orders": healthy,
        "stuck_orders": stuck_orders,
        "failed_orders": failed_orders,
        "health_score": health_score,
    }
