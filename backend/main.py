from fastapi import FastAPI, Depends, HTTPException, status
from database import SessionLocal, engine
from database_model import Base, usermast as userDB, taskmast as taskDB
from models import userCreate, taskCreate, taskUpdate
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import or_
import uuid
from authsample import create_access_token, verify_token 
app = FastAPI()
Base.metadata.create_all(bind = engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.post("/register/")
def register(user: userCreate, db: Session = Depends(get_db)):
    existing_user = db.query(userDB).filter(
        or_(
            userDB.usercode == user.usercode,
            userDB.userID == user.userID
        )
    ).first()
    if existing_user:
        raise HTTPException(status_code=400, detail = "User Code already registered")
    
    new_user = userDB(
        usercode = user.usercode,
        username = user.username,
        userID = user.userID,
        userpwd = user.userpwd
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {"message": "user registered successfully",
            "userCode": new_user.usercode}
@app.post("/login/")
def login(user:userCreate, db:Session = Depends(get_db)):
    db_user = db.query(userDB).filter(userDB.userID == user.userID, userDB.userpwd == user.userpwd).first()
    if not db_user:
        raise HTTPException(status_code =  401, detail="Invalid Creditionals")
    access_token = create_access_token({"sub" : db_user.usercode})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/tasks/")
def create_task(task: taskCreate, usercode: str = Depends(verify_token), db:Session = Depends(get_db)):
    db_task = taskDB(
        taskID = str(uuid.uuid4())[:6],
        taskDesc = task.taskDesc,
        taskDate = task.taskDate,
        compDate = task.compDate,
        compTime = task.compTime,
        usercode = usercode
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task
@app.get("/task/{task_id}")
def get_task(task_id:str, usercode: str = Depends(verify_token),db : Session = Depends(get_db)):
    task = db.query(taskDB).filter(taskDB.taskID == task_id, 
                                    taskDB.usercode == usercode).first()
    if not task:
        raise HTTPException(status_code = 404, detail= "Task Not Found")
    return task

@app.put("/tasks/{task_id}")
def update_task(task_id: str, task : taskUpdate,  usercode: str = Depends(verify_token), db:Session = Depends(get_db)):
    db_task = db.query(taskDB).filter(
        taskDB.taskID == task_id,
        taskDB.usercode == usercode
    ).first()
    if not db_task:
        raise HTTPException(status_code = 404, detail = "task not found")
    db_task.taskDesc = task.taskDesc
    db_task.taskDate = task.taskDate
    db_task.compDate = task.compDate
    db_task.compTime = task.compTime
    
    db.commit()
    db.refresh(db_task)
    return db_task

@app.delete("/tasks/{task_id}")
def delete_task(task_id:str, usercode:str = Depends(verify_token), db:Session = Depends(get_db)):
    db_task = db.query(taskDB).filter(
        taskDB.taskID == task_id,
        taskDB.usercode == usercode
    ).first()
    if not db_task:
        raise HTTPException(status_code = 404, detail = "Task not Found")
    db.delete(db_task)
    db.commit()
    return {"message": "task Deleted"}    
