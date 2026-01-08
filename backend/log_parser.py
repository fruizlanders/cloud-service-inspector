from datetime import datetime, timezone


def parse_logs(raw_data):
    now = datetime.now(timezone.utc)
    parsed = []
    for entry in raw_data:
        ts_str = entry["timestamp"]
        if ts_str.endswith("Z"):
            ts_str = ts_str[:-1] + "+00:00"
        ts = datetime.fromisoformat(ts_str)
        age_seconds = (now - ts).total_seconds()
        parsed.append(
            {
                **entry,
                "timestamp_dt": ts,
                "age_seconds": age_seconds,
                "is_stuck": entry["status"] == "PENDING" and age_seconds > 3600,
            }
        )
    return parsed
