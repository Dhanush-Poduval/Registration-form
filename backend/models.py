from pydantic import BaseModel, EmailStr
from typing import List

class RegistrationData(BaseModel):
    name: str
    regNo: str
    department: str
    branch: str
    phone: str
    srmEmail: EmailStr
    personalEmail: EmailStr
    domain1:str
    domain2:str
