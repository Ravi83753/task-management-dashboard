import json
import random
from datetime import datetime, timedelta

def get_productivity_analysis():
    """Generate 30-day productivity analysis data"""
    today = datetime.now()
    
    # Generate 30 days of completion data
    completion_trends = []
    for i in range(30):
        date = today - timedelta(days=29-i)
        completed = random.randint(2, 12)
        created = random.randint(3, 15)
        completion_trends.append({
            "date": date.strftime("%b %d"),
            "day": date.strftime("%a"),
            "completed": completed,
            "created": created,
            "netProgress": completed - created
        })
    
    # Calculate summary metrics
    total_completed = sum(d["completed"] for d in completion_trends)
    total_created = sum(d["created"] for d in completion_trends)
    
    # Productivity score (0-100)
    productivity_score = min(100, round((total_completed / max(total_created, 1)) * 100))
    
    # Focus time analysis (hours)
    focus_hours = [random.uniform(2, 8) for _ in range(7)]
    avg_focus_time = round(sum(focus_hours) / len(focus_hours), 1)
    
    return {
        "completionTrends": completion_trends,
        "totalCompleted": total_completed,
        "totalCreated": total_created,
        "productivityScore": productivity_score,
        "averageFocusTime": avg_focus_time,
        "completionRate": round((total_completed / max(total_created, 1)) * 100, 1),
        "mostProductiveHour": f"{random.randint(9, 14)}:00",
        "focusHoursThisWeek": focus_hours
    }

if __name__ == "__main__":
    analysis = get_productivity_analysis()
    print(json.dumps(analysis))
