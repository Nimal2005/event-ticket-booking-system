from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from ..auth import get_current_user, require_admin
from ..database import get_db
from ..models import User
from ..schemas import AddSeatsRequest, EventCreate, EventOut, EventUpdate
from ..services.event_service import (
    EventError,
    add_seats_to_event,
    create_event,
    delete_event,
    list_upcoming_events,
    search_events,
    update_event,
)

router = APIRouter(prefix="/api/events", tags=["Events"])


@router.post("", response_model=EventOut, status_code=201)
def create_new_event(
    payload: EventCreate,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    try:
        return create_event(db=db, payload=payload)
    except EventError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message)


@router.get("", response_model=List[EventOut])
def get_events(
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return list_upcoming_events(db=db)


@router.get("/search", response_model=List[EventOut])
def search_for_events(
    name: Optional[str] = Query(default=None),
    venue: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    start_date: Optional[datetime] = Query(default=None),
    end_date: Optional[datetime] = Query(default=None),
    min_price: Optional[float] = Query(default=None, ge=0),
    max_price: Optional[float] = Query(default=None, ge=0),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return search_events(
        db=db,
        name=name,
        venue=venue,
        category=category,
        start_date=start_date,
        end_date=end_date,
        min_price=min_price,
        max_price=max_price,
    )


@router.put("/{event_id}", response_model=EventOut)
def update_existing_event(
    event_id: int,
    payload: EventUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    try:
        return update_event(db=db, event_id=event_id, payload=payload)
    except EventError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message)


@router.delete("/{event_id}", status_code=204)
def delete_existing_event(
    event_id: int,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    try:
        delete_event(db=db, event_id=event_id)
    except EventError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message)


@router.post("/{event_id}/add-seats", response_model=EventOut)
def add_seats(
    event_id: int,
    payload: AddSeatsRequest,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    try:
        return add_seats_to_event(db=db, event_id=event_id, seats=payload.seats)
    except EventError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message)
