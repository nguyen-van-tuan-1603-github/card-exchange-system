from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.card import CardCreate, CardResponse
from app.services.card_service import add_card, list_cards

router = APIRouter(prefix="/cards", tags=["Cards"])


@router.get("", response_model=list[CardResponse])
def get_all_cards(db: Session = Depends(get_db)):
    return list_cards(db)


@router.post("", response_model=CardResponse, status_code=status.HTTP_201_CREATED)
def create_new_card(payload: CardCreate, db: Session = Depends(get_db)):
    return add_card(db, payload)
