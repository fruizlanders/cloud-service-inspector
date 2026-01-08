import json
import sys

from log_parser import parse_logs
from recommender import generate_recommendations
from state_engine import analyze_orders


def main(log_file_path):
    with open(log_file_path, "r") as f:
        raw_logs = json.load(f)
    parsed = parse_logs(raw_logs)
    analysis = analyze_orders(parsed)
    recs = generate_recommendations(analysis)
    result = {
        "summary": analysis,
        "recommendations": recs,
        "preview": [
            {"order_id": l["order_id"], "status": l["status"]} for l in parsed[:5]
        ],
    }
    print(json.dumps(result))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Missing log file path"}))
        sys.exit(1)
    main(sys.argv[1])
