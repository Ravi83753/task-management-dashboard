from fastapi import FastAPI, HTTPException, Request
from pymongo import MongoClient
from dotenv import load_dotenv
import os
from bson import ObjectId
from typing import List
from schemas import UserStats, ProductivityPoint

load_dotenv()

app = FastAPI()

mongo_uri = os.getenv("MONGO_URI")
client = MongoClient(mongo_uri)
db = client["quicktask"]
tasks_collection = db["tasks"]

@app.get("/")
def read_root():
    return {"message": "QuickTask Analytics Service"}

@app.get("/user-stats", response_model=UserStats)
def get_user_stats(user_id: str):
    try:
        if not user_id:
             raise HTTPException(status_code=400, detail="User ID is required")
        
        user_oid = ObjectId(user_id)
        
        # Aggregation for total tasks and completion rates
        pipeline = [
            {"$match": {"user": user_oid}},
            {
                "$group": {
                    "_id": None,
                    "totalTasks": {"$sum": 1},
                    "completedTasks": {
                        "$sum": {
                            "$cond": [{"$eq": ["$status", "completed"]}, 1, 0]
                        }
                    },
                    "byPriority": {
                        "$push": "$priority"
                    },
                     "byStatus": {
                        "$push": "$status"
                    },
                    "highPriorityCompleted": {
                        "$sum": {
                             "$cond": [
                                 {"$and": [{"$eq": ["$status", "completed"]}, {"$eq": ["$priority", "high"]}]}, 
                                 1, 
                                 0
                             ]
                        }
                    },
                    "mediumPriorityCompleted": {
                        "$sum": {
                             "$cond": [
                                 {"$and": [{"$eq": ["$status", "completed"]}, {"$eq": ["$priority", "medium"]}]}, 
                                 1, 
                                 0
                             ]
                        }
                    },
                     "lowPriorityCompleted": {
                        "$sum": {
                             "$cond": [
                                 {"$and": [{"$eq": ["$status", "completed"]}, {"$eq": ["$priority", "low"]}]}, 
                                 1, 
                                 0
                             ]
                        }
                    }
                }
            }
        ]
        
        results = list(tasks_collection.aggregate(pipeline))
        
        if not results:
            return {
                "totalTasks": 0,
                "completionRate": 0,
                "priorityDistribution": {},
                "statusDistribution": {},
                "productivityScore": 0,
                "netProgress": 0
            }
            
        stats = results[0]
        total = stats["totalTasks"]
        completed = stats["completedTasks"]
        completion_rate = (completed / total * 100) if total > 0 else 0
        
        # Calculate distributions
        priorities = stats["byPriority"]
        priority_dist = {p: priorities.count(p) for p in set(priorities)}
        
        statuses = stats["byStatus"]
        status_dist = {s: statuses.count(s) for s in set(statuses)}
        
        # Calculate Productivity Score (Weighted)
        # High: 10 pts, Medium: 5 pts, Low: 2 pts
        prod_score = (stats["highPriorityCompleted"] * 10) + \
                     (stats["mediumPriorityCompleted"] * 5) + \
                     (stats["lowPriorityCompleted"] * 2)

        return {
            "totalTasks": total,
            "completionRate": round(completion_rate, 2),
            "priorityDistribution": priority_dist,
            "statusDistribution": status_dist,
            "productivityScore": prod_score,
            "netProgress": round(completion_rate, 2) # Net Progress mapped to completion rate as per plan
        }

    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/productivity-analysis", response_model=List[ProductivityPoint])
def get_productivity_analysis(user_id: str):
    try:
        if not user_id:
            raise HTTPException(status_code=400, detail="User ID is required")
            
        user_oid = ObjectId(user_id)
        
        # Aggregation: Tasks completed per day
        pipeline = [
            {
                "$match": {
                    "user": user_oid,
                    "status": "completed"
                }
            },
            {
                "$group": {
                    "_id": {
                        "$dateToString": {"format": "%Y-%m-%d", "date": "$updatedAt"}
                    },
                    "count": {"$sum": 1}
                }
            },
            {"$sort": {"_id": 1}}
        ]
        
        results = list(tasks_collection.aggregate(pipeline))
        formatted_results = [{"date": r["_id"], "completed": r["count"]} for r in results]
        
        return formatted_results
        
    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
