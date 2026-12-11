from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..auth import get_current_user
from ..database import get_db
from ..models import User
from ..schemas import BookingCreateRequest, BookingOut
from ..services.booking_service import (
    BookingError,
    cancel_booking,
    create_booking,
    list_user_bookings,
)

router = APIRouter(prefix="/api", tags=["Bookings"])


@router.post("/events/{event_id}/book", response_model=BookingOut, status_code=201)
def book_event_tickets(
    event_id: int,
    payload: BookingCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        return create_booking(
            db=db, user=current_user, event_id=event_id, tickets=payload.tickets
        )
    except BookingError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message)


@router.get("/bookings/me", response_model=List[BookingOut])
def get_my_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return list_user_bookings(db=db, user_id=current_user.id)


@router.post("/bookings/{booking_id}/cancel", response_model=BookingOut)
def cancel_my_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        return cancel_booking(db=db, user=current_user, booking_id=booking_id)
    except BookingError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message)
