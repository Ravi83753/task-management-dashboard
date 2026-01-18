from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class TaskSchema(BaseModel):
    title: str
    description: Optional[str] = None
    priority: str = Field(..., pattern="^(low|medium|high)$")
    status: str = Field(..., pattern="^(todo|in-progress|completed)$")
    dueDate: Optional[datetime] = None

class UserStats(BaseModel):
    totalTasks: int
    completionRate: float
    priorityDistribution: dict
    statusDistribution: dict
    productivityScore: int
    netProgress: float

class ProductivityPoint(BaseModel):
    date: str
    completed: int
