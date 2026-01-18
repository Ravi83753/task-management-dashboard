import json
import random
from datetime import datetime, timedelta

def get_user_stats():
    """Generate user statistics data"""
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    
    # Calculate peak productivity day based on simulated data
    daily_completions = {day: random.randint(5, 25) for day in days}
    peak_day = max(daily_completions, key=daily_completions.get)
    
    # Priority distribution
    priority_distribution = {
        "high": random.randint(15, 30),
        "medium": random.randint(30, 50),
        "low": random.randint(20, 35)
    }
    
    # Average tasks per week (last 4 weeks)
    weekly_tasks = [random.randint(15, 40) for _ in range(4)]
    avg_tasks_per_week = round(sum(weekly_tasks) / len(weekly_tasks), 1)
    
    return {
        "peakProductivityDay": peak_day,
        "peakDayTasks": daily_completions[peak_day],
        "averageTasksPerWeek": avg_tasks_per_week,
        "priorityDistribution": priority_distribution,
        "totalTasksCompleted": sum(weekly_tasks),
        "currentStreak": random.randint(3, 14),
        "weeklyTrend": weekly_tasks
    }

if __name__ == "__main__":
    stats = get_user_stats()
    print(json.dumps(stats))
