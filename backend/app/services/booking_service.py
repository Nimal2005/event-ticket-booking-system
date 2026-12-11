from datetime import datetime, timezone
from typing import List
from sqlalchemy.orm import Session, joinedload
from ..models import Booking, Event, User


class BookingError(Exception):
    def __init__(self, message: str, status_code: int = 400):
        super().__init__(message)
        self.message = message
        self.status_code = status_code


def _as_utc(dt: datetime) -> datetime:
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def create_booking(db: Session, user: User, event_id: int, tickets: int) -> Booking:
    if not isinstance(tickets, int) or isinstance(tickets, bool) or tickets < 1:
        raise BookingError("Ticket count must be a whole number of at least 1.", 400)

    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise BookingError("Event not found.", 404)

    now = datetime.now(timezone.utc)
    if _as_utc(event.event_datetime) <= now:
        raise BookingError("Past or already started events cannot be booked.", 400)

    if tickets > event.seats_available:
        raise BookingError(
            f"Only {event.seats_available} seats available; requested {tickets}.", 400
        )

    total_price = round(float(event.ticket_price) * tickets, 2)
    event.seats_available -= tickets

    booking = Booking(
        user_id=user.id,
        event_id=event.id,
        tickets=tickets,
        total_price=total_price,
        booked_at=now,
        status="confirmed",
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking


def list_user_bookings(db: Session, user_id: int) -> List[Booking]:
    return (
        db.query(Booking)
        .options(joinedload(Booking.event))
        .filter(Booking.user_id == user_id)
        .order_by(Booking.booked_at.desc())
        .all()
    )


def cancel_booking(db: Session, user: User, booking_id: int) -> Booking:
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise BookingError("Booking not found.", 404)

    if booking.user_id != user.id:
        raise BookingError("Only the user who made a booking can cancel it.", 403)

    if booking.status == "cancelled":
        raise BookingError("Booking is already cancelled and cannot be cancelled twice.", 400)

    event = db.query(Event).filter(Event.id == booking.event_id).first()
    now = datetime.now(timezone.utc)
    if event and _as_utc(event.event_datetime) <= now:
        raise BookingError("Cannot cancel a booking after the event has started.", 400)

    booking.status = "cancelled"
    if event:
        event.seats_available += booking.tickets

    db.commit()
    db.refresh(booking)
    return booking
