from datetime import datetime, timezone
from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String
from sqlalchemy.orm import relationship
from .database import Base


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default="user", nullable=False)  # "user" | "admin"

    bookings = relationship("Booking", back_populates="user")


class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    event_code = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, index=True, nullable=False)
    venue = Column(String, index=True, nullable=False)
    category = Column(String, index=True, nullable=False)
    event_datetime = Column(DateTime(timezone=True), nullable=False)
    ticket_price = Column(Float, nullable=False)
    seats_available = Column(Integer, nullable=False)

    bookings = relationship("Booking", back_populates="event", cascade="all, delete-orphan")


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    tickets = Column(Integer, nullable=False)
    total_price = Column(Float, nullable=False)
    booked_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)
    status = Column(String, default="confirmed", nullable=False)  # "confirmed" | "cancelled"

    user = relationship("User", back_populates="bookings")
    event = relationship("Event", back_populates="bookings")
