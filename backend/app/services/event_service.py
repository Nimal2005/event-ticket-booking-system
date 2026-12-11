from datetime import datetime, timezone
from typing import List, Optional
from sqlalchemy.orm import Session
from ..models import Event
from ..schemas import EventCreate, EventUpdate


class EventError(Exception):
    def __init__(self, message: str, status_code: int = 400):
        super().__init__(message)
        self.message = message
        self.status_code = status_code


def _as_utc(dt: datetime) -> datetime:
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def _normalize_code(code: str) -> str:
    return code.strip().upper()


def create_event(db: Session, payload: EventCreate) -> Event:
    normalized_code = _normalize_code(payload.event_code)
    existing = db.query(Event).filter(Event.event_code == normalized_code).first()
    if existing:
        raise EventError(
            f"Event code '{normalized_code}' already exists.", status_code=409
        )

    event = Event(
        event_code=normalized_code,
        name=payload.name.strip(),
        venue=payload.venue.strip(),
        category=payload.category.strip().lower(),
        event_datetime=_as_utc(payload.event_datetime),
        ticket_price=float(payload.ticket_price),
        seats_available=int(payload.seats_available),
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


def list_upcoming_events(db: Session) -> List[Event]:
    now = datetime.now(timezone.utc)
    events = db.query(Event).order_by(Event.event_datetime.asc()).all()
    return [e for e in events if _as_utc(e.event_datetime) > now]


def search_events(
    db: Session,
    name: Optional[str] = None,
    venue: Optional[str] = None,
    category: Optional[str] = None,
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
) -> List[Event]:
    query = db.query(Event)

    if name:
        query = query.filter(Event.name.ilike(f"%{name.strip()}%"))
    if venue:
        query = query.filter(Event.venue.ilike(f"%{venue.strip()}%"))
    if category:
        query = query.filter(Event.category.ilike(f"%{category.strip()}%"))
    if min_price is not None:
        query = query.filter(Event.ticket_price >= min_price)
    if max_price is not None:
        query = query.filter(Event.ticket_price <= max_price)

    events = query.order_by(Event.event_datetime.asc()).all()

    start_utc = _as_utc(start_date) if start_date else None
    end_utc = _as_utc(end_date) if end_date else None

    filtered = []
    for ev in events:
        ev_dt = _as_utc(ev.event_datetime)
        if start_utc and ev_dt < start_utc:
            continue
        if end_utc and ev_dt > end_utc:
            continue
        filtered.append(ev)

    return filtered


def get_event_or_404(db: Session, event_id: int) -> Event:
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise EventError("Event not found.", status_code=404)
    return event


def update_event(db: Session, event_id: int, payload: EventUpdate) -> Event:
    event = get_event_or_404(db, event_id)
    updates = payload.model_dump(exclude_unset=True)

    if "event_code" in updates and updates["event_code"] is not None:
        new_code = _normalize_code(updates["event_code"])
        conflict = (
            db.query(Event)
            .filter(Event.event_code == new_code, Event.id != event_id)
            .first()
        )
        if conflict:
            raise EventError(
                f"Event code '{new_code}' already exists.", status_code=409
            )
        event.event_code = new_code

    if "name" in updates and updates["name"] is not None:
        event.name = updates["name"].strip()
    if "venue" in updates and updates["venue"] is not None:
        event.venue = updates["venue"].strip()
    if "category" in updates and updates["category"] is not None:
        event.category = updates["category"].strip().lower()
    if "event_datetime" in updates and updates["event_datetime"] is not None:
        event.event_datetime = _as_utc(updates["event_datetime"])
    if "ticket_price" in updates and updates["ticket_price"] is not None:
        event.ticket_price = float(updates["ticket_price"])
    if "seats_available" in updates and updates["seats_available"] is not None:
        event.seats_available = int(updates["seats_available"])

    db.commit()
    db.refresh(event)
    return event


def add_seats_to_event(db: Session, event_id: int, seats: int) -> Event:
    if not isinstance(seats, int) or isinstance(seats, bool) or seats < 1:
        raise EventError("Seats to add must be a whole number of at least 1.", status_code=400)

    event = get_event_or_404(db, event_id)
    event.seats_available += seats
    db.commit()
    db.refresh(event)
    return event


def delete_event(db: Session, event_id: int) -> None:
    event = get_event_or_404(db, event_id)
    db.delete(event)
    db.commit()
