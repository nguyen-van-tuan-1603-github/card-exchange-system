from sqlalchemy import desc, select
from sqlalchemy.orm import Session

from app.models.card import Card
from app.schemas.card import CardCreate


def get_cards(db: Session) -> list[Card]:
    query = select(Card).order_by(desc(Card.created_at))
    return list(db.scalars(query).all())


def create_card(db: Session, payload: CardCreate) -> Card:
    card = Card(**payload.model_dump())
    db.add(card)
    db.commit()
    db.refresh(card)
    return card
