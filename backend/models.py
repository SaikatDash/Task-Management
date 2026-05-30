from pydantic import BaseModel
from datetime import date, time

class userCreate(BaseModel):
    usercode : str
    username : str
    userID : str
    userpwd : str
class taskmast(BaseModel):
    taskID : str
    taskDate : date
    taskDesc : str
    TaskTime : time
    
    compDate : date
    compTime : time
    
    actcompDate : date
    actcompTime : time
    
    usercode : str
    taskstatus : str

class taskCreate(BaseModel):
    taskDate : date
    taskDesc : str
    compDate : date
    compTime : time

class taskUpdate(BaseModel):
    taskDate : date
    taskDesc : str
    compDate : date
    compTime : time
