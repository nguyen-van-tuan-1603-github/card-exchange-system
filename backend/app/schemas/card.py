from datetime import datetime

from pydantic import BaseModel, Field


class CardCreate(BaseModel):
    title: str = Field(min_length=2, max_length=120)
    owner_name: str = Field(min_length=2, max_length=80)
    exchange_point: int = Field(ge=0, le=100000)
    description: str = Field(default="", max_length=1000)


class CardResponse(BaseModel):
    id: int
    title: str
    owner_name: str
    exchange_point: int
    description: str
    created_at: datetime

    model_config = {"from_attributes": True}
