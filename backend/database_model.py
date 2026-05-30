from sqlalchemy import CHAR, String, Date, Column, Time, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship

Base = declarative_base()

class usermast(Base):
    __tablename__ = 'usermast'
    usercode = Column(CHAR(3), primary_key=True)
    username = Column(String(50))
    userID = Column(String(10))
    userpwd = Column(String(15))

class taskmast(Base):
    __tablename__= 'taskmast'
    taskID = Column(CHAR(6), primary_key = True)
    taskDate = Column(Date)
    taskDesc = Column(String(500))
    
    compDate = Column(Date)
    compTime = Column(Time)
    
    actcompDate  = Column(Date)
    actcompTime = Column(Time)
    
    usercode = Column(CHAR(3), ForeignKey('usermast.usercode'))
    taskstatus = Column(String(1))
    
