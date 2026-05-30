from datetime import datetime, timedelta
from jose import JWTError, jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional
from dotenv import load_dotenv
import os

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY", "change-me")#change-me is default value, change it in .env file for production
ALGORITHM = os.getenv("ALGORITHM", "HS256")#HS256 is default value, change it in .env file for production
security = HTTPBearer()

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(hours=24)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(credentials:HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        userCode: Optional[str] = payload.get("sub")
        if userCode is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        return userCode
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")