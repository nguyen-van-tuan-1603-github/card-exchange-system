from sqlalchemy.orm import Session

from app.crud.card import create_card, get_cards
from app.schemas.card import CardCreate


def list_cards(db: Session):
    return get_cards(db)


def add_card(db: Session, payload: CardCreate):
    return create_card(db, payload)
