"""
Appointment Scheduling and Queue Management Service
Simulates AppSync/GraphQL backend with Aurora PostgreSQL
"""

from typing import List, Dict, Optional, Any
from datetime import datetime, timedelta
from enum import Enum


class AppointmentStatus(str, Enum):
    CONFIRMED = "Confirmed"
    SCHEDULED = "Scheduled"
    UPCOMING = "Upcoming"
    CANCELLED = "Cancelled"


class AppointmentMode(str, Enum):
    IN_PERSON = "In-Person"
    VIDEO_CALL = "Video Call"
    TELEMEDICINE = "Telemedicine"


# Mock data simulating Aurora PostgreSQL database
MOCK_APPOINTMENTS: List[Dict[str, Any]] = [
    {
        "id": "1",
        "name": "Sarah Johnson",
        "date": "2025-11-06",
        "time": "09:00 AM",
        "duration": "30 min",
        "doctorName": "Dr. Rajesh Kumar",
        "status": AppointmentStatus.CONFIRMED,
        "mode": AppointmentMode.IN_PERSON,
        "reason": "Diabetes Management Review",
        "notes": "Patient needs prescription refill",
        "email": "sarah.j@email.com",
        "phone": "+1 555 123 4567"
    },
    {
        "id": "2",
        "name": "Michael Chen",
        "date": "2025-11-06",
        "time": "10:00 AM",
        "duration": "45 min",
        "doctorName": "Dr. Priya Sharma",
        "status": AppointmentStatus.SCHEDULED,
        "mode": AppointmentMode.VIDEO_CALL,
        "reason": "Consultation",
        "notes": "Annual Physical",
        "email": "m.chen@email.com",
        "phone": "+1 555 234 5678"
    },
    {
        "id": "3",
        "name": "Emily Rodriguez",
        "date": "2025-11-06",
        "time": "11:30 AM",
        "duration": "30 min",
        "doctorName": "Dr. Rajesh Kumar",
        "status": AppointmentStatus.CONFIRMED,
        "mode": AppointmentMode.VIDEO_CALL,
        "reason": "Cold and Flu Symptoms",
        "notes": "Symptoms started 3 days ago",
        "email": "emily.r@email.com",
        "phone": "+1 555 345 6789"
    },
    {
        "id": "4",
        "name": "James Wilson",
        "date": "2025-11-07",
        "time": "02:00 PM",
        "duration": "60 min",
        "doctorName": "Dr. Sarah Lee",
        "status": AppointmentStatus.UPCOMING,
        "mode": AppointmentMode.IN_PERSON,
        "reason": "Follow-up Consultation",
        "notes": "Post-surgery checkup",
        "email": "j.wilson@email.com",
        "phone": "+1 555 456 7890"
    },
    {
        "id": "5",
        "name": "Lisa Anderson",
        "date": "2025-11-05",
        "time": "03:30 PM",
        "duration": "30 min",
        "doctorName": "Dr. Rajesh Kumar",
        "status": AppointmentStatus.CANCELLED,
        "mode": AppointmentMode.IN_PERSON,
        "reason": "General Checkup",
        "notes": "Patient requested cancellation",
        "email": "l.anderson@email.com",
        "phone": "+1 555 567 8901"
    },
    {
        "id": "6",
        "name": "David Martinez",
        "date": "2025-11-08",
        "time": "09:30 AM",
        "duration": "45 min",
        "doctorName": "Dr. Priya Sharma",
        "status": AppointmentStatus.SCHEDULED,
        "mode": AppointmentMode.TELEMEDICINE,
        "reason": "Medication Review",
        "notes": "Blood pressure monitoring",
        "email": "d.martinez@email.com",
        "phone": "+1 555 678 9012"
    },
    {
        "id": "7",
        "name": "Jennifer Taylor",
        "date": "2025-11-06",
        "time": "01:00 PM",
        "duration": "30 min",
        "doctorName": "Dr. Sarah Lee",
        "status": AppointmentStatus.CONFIRMED,
        "mode": AppointmentMode.IN_PERSON,
        "reason": "Vaccination",
        "notes": "Annual flu shot",
        "email": "j.taylor@email.com",
        "phone": "+1 555 789 0123"
    },
    {
        "id": "8",
        "name": "Robert Brown",
        "date": "2025-11-09",
        "time": "10:30 AM",
        "duration": "60 min",
        "doctorName": "Dr. Rajesh Kumar",
        "status": AppointmentStatus.UPCOMING,
        "mode": AppointmentMode.VIDEO_CALL,
        "reason": "Mental Health Consultation",
        "notes": "First-time patient",
        "email": "r.brown@email.com",
        "phone": "+1 555 890 1234"
    },
    {
        "id": "9",
        "name": "Amanda White",
        "date": "2025-11-04",
        "time": "11:00 AM",
        "duration": "30 min",
        "doctorName": "Dr. Priya Sharma",
        "status": AppointmentStatus.CONFIRMED,
        "mode": AppointmentMode.IN_PERSON,
        "reason": "Skin Rash Examination",
        "notes": "Allergic reaction suspected",
        "email": "a.white@email.com",
        "phone": "+1 555 901 2345"
    },
    {
        "id": "10",
        "name": "Christopher Davis",
        "date": "2025-11-10",
        "time": "02:30 PM",
        "duration": "45 min",
        "doctorName": "Dr. Sarah Lee",
        "status": AppointmentStatus.SCHEDULED,
        "mode": AppointmentMode.IN_PERSON,
        "reason": "Physical Therapy Session",
        "notes": "Knee injury recovery",
        "email": "c.davis@email.com",
        "phone": "+1 555 012 3456"
    }
]


def get_appointments(
    date: Optional[str] = None,
    status: Optional[str] = None,
    doctor: Optional[str] = None
) -> List[Dict[str, Any]]:
    """
    Query function to fetch appointments with optional filters.
    
    This simulates a GraphQL query that would interact with Aurora PostgreSQL.
    In production, this would:
    1. Connect to Aurora via AppSync
    2. Execute a parameterized SQL query
    3. Return results with proper error handling
    
    Args:
        date: Filter by appointment date (format: YYYY-MM-DD)
        status: Filter by appointment status (Confirmed, Scheduled, Upcoming, Cancelled)
        doctor: Filter by doctor name
    
    Returns:
        List of appointment dictionaries matching the filters
    """
    filtered_appointments = MOCK_APPOINTMENTS.copy()
    
    # Filter by date if provided
    if date:
        filtered_appointments = [
            apt for apt in filtered_appointments
            if apt["date"] == date
        ]
    
    # Filter by status if provided
    if status:
        filtered_appointments = [
            apt for apt in filtered_appointments
            if apt["status"] == status
        ]
    
    # Filter by doctor if provided
    if doctor:
        filtered_appointments = [
            apt for apt in filtered_appointments
            if apt["doctorName"].lower() == doctor.lower()
        ]
    
    return filtered_appointments


def update_appointment_status(
    appointment_id: str,
    new_status: str
) -> Dict[str, Any]:
    """
    Mutation function to update appointment status.
    
    In production, this would:
    1. Trigger an AppSync mutation
    2. Execute a transactional UPDATE in Aurora PostgreSQL
    3. Publish a subscription event via AppSync for real-time updates
    4. Return the updated appointment data
    
    The AppSync subscription would look like:
    ```graphql
    subscription OnAppointmentStatusChanged($id: ID!) {
        onAppointmentStatusChanged(id: $id) {
            id
            status
            updatedAt
        }
    }
    ```
    
    Args:
        appointment_id: The ID of the appointment to update
        new_status: The new status value
    
    Returns:
        Updated appointment dictionary
    
    Raises:
        ValueError: If appointment not found or invalid status
    """
    # Validate status
    try:
        status_enum = AppointmentStatus(new_status)
    except ValueError:
        raise ValueError(f"Invalid status: {new_status}. Must be one of {[s.value for s in AppointmentStatus]}")
    
    # Find and update appointment
    for appointment in MOCK_APPOINTMENTS:
        if appointment["id"] == appointment_id:
            appointment["status"] = status_enum
            
            # In production, this would:
            # 1. Execute: UPDATE appointments SET status = ?, updated_at = NOW() WHERE id = ?
            # 2. Trigger AppSync subscription: publish('onAppointmentStatusChanged', appointment)
            # 3. Log the transaction in Aurora audit table
            
            return appointment
    
    raise ValueError(f"Appointment with id {appointment_id} not found")


def create_appointment(
    name: str,
    date: str,
    time: str,
    duration: str,
    doctor_name: str,
    mode: str,
    reason: str = "",
    notes: str = "",
    email: str = "",
    phone: str = ""
) -> Dict[str, Any]:
    """
    Mutation function to create a new appointment.
    
    In production, this would:
    1. Trigger an AppSync mutation
    2. Execute a transactional INSERT in Aurora PostgreSQL
    3. Publish a subscription event via AppSync for real-time updates
    4. Return the created appointment data
    
    Args:
        name: Patient name
        date: Appointment date (format: YYYY-MM-DD)
        time: Appointment time (e.g., "09:00 AM")
        duration: Duration (e.g., "30 min")
        doctor_name: Doctor's name
        mode: Appointment mode (In-Person, Video Call, Telemedicine)
        reason: Reason for appointment
        notes: Additional notes
        email: Patient email
        phone: Patient phone
    
    Returns:
        Created appointment dictionary
    
    Raises:
        ValueError: If invalid mode provided
    """
    # Validate mode
    try:
        mode_enum = AppointmentMode(mode)
    except ValueError:
        raise ValueError(f"Invalid mode: {mode}. Must be one of {[m.value for m in AppointmentMode]}")
    
    # Generate new ID
    max_id = max([int(apt["id"]) for apt in MOCK_APPOINTMENTS])
    new_id = str(max_id + 1)
    
    # Create new appointment
    new_appointment = {
        "id": new_id,
        "name": name,
        "date": date,
        "time": time,
        "duration": duration,
        "doctorName": doctor_name,
        "status": AppointmentStatus.SCHEDULED,  # Default status
        "mode": mode_enum,
        "reason": reason,
        "notes": notes,
        "email": email,
        "phone": phone
    }
    
    # In production, this would:
    # 1. Execute: INSERT INTO appointments (...) VALUES (...)
    # 2. Trigger AppSync subscription: publish('onAppointmentCreated', new_appointment)
    # 3. Send confirmation email/SMS to patient
    
    MOCK_APPOINTMENTS.append(new_appointment)
    
    return new_appointment


def get_appointment_by_id(appointment_id: str) -> Optional[Dict[str, Any]]:
    """
    Query function to fetch a single appointment by ID.
    
    Args:
        appointment_id: The ID of the appointment to retrieve
    
    Returns:
        Appointment dictionary or None if not found
    """
    for appointment in MOCK_APPOINTMENTS:
        if appointment["id"] == appointment_id:
            return appointment
    return None


def get_appointments_by_date_range(
    start_date: str,
    end_date: str
) -> List[Dict[str, Any]]:
    """
    Query function to fetch appointments within a date range.
    
    Args:
        start_date: Start date (format: YYYY-MM-DD)
        end_date: End date (format: YYYY-MM-DD)
    
    Returns:
        List of appointments within the date range
    """
    start = datetime.strptime(start_date, "%Y-%m-%d")
    end = datetime.strptime(end_date, "%Y-%m-%d")
    
    return [
        apt for apt in MOCK_APPOINTMENTS
        if start <= datetime.strptime(apt["date"], "%Y-%m-%d") <= end
    ]


def get_today_appointments() -> List[Dict[str, Any]]:
    """
    Helper function to get today's appointments.
    
    Returns:
        List of today's appointments
    """
    today = datetime.now().strftime("%Y-%m-%d")
    return get_appointments(date=today)


def get_upcoming_appointments() -> List[Dict[str, Any]]:
    """
    Helper function to get upcoming appointments (future dates).
    
    Returns:
        List of upcoming appointments
    """
    today = datetime.now()
    return [
        apt for apt in MOCK_APPOINTMENTS
        if datetime.strptime(apt["date"], "%Y-%m-%d") > today
    ]


def get_past_appointments() -> List[Dict[str, Any]]:
    """
    Helper function to get past appointments.
    
    Returns:
        List of past appointments
    """
    today = datetime.now()
    return [
        apt for apt in MOCK_APPOINTMENTS
        if datetime.strptime(apt["date"], "%Y-%m-%d") < today
    ]


# Example GraphQL Schema (for reference)
"""
type Appointment {
  id: ID!
  name: String!
  date: String!
  time: String!
  duration: String!
  doctorName: String!
  status: AppointmentStatus!
  mode: AppointmentMode!
  reason: String
  notes: String
  email: String
  phone: String
  createdAt: AWSDateTime!
  updatedAt: AWSDateTime!
}

enum AppointmentStatus {
  CONFIRMED
  SCHEDULED
  UPCOMING
  CANCELLED
}

enum AppointmentMode {
  IN_PERSON
  VIDEO_CALL
  TELEMEDICINE
}

type Query {
  getAppointments(
    date: String
    status: AppointmentStatus
    doctor: String
  ): [Appointment!]!
  
  getAppointmentById(id: ID!): Appointment
  
  getAppointmentsByDateRange(
    startDate: String!
    endDate: String!
  ): [Appointment!]!
}

type Mutation {
  updateAppointmentStatus(
    id: ID!
    status: AppointmentStatus!
  ): Appointment!
}

type Subscription {
  onAppointmentStatusChanged(id: ID!): Appointment
    @aws_subscribe(mutations: ["updateAppointmentStatus"])
}
"""