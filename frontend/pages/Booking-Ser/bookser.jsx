import './bookser.css';
import { useParams } from 'react-router-dom';
import axios from '../../utilis/axios';
import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import dayjs from 'dayjs';

const Serbook = () => {
  const { id } = useParams();
  const [ser, setser] = useState({});
  const [appointmentDate, setAppointmentDate] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [patientName, setPatientName] = useState('');
  const [message, setmessage] = useState(false);
  const [takenTokens, setTakenTokens] = useState([]);
  const [confirmedSlot, setConfirmedSlot] = useState(null);

  const dayMap = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];

  const user = JSON.parse(localStorage.getItem('user'));

  const opdArray = ser.opd
    ? ser.opd.split(',').map(d => d.trim().toLowerCase())
    : [];

  const getSer = async () => {
    try {
      const response = await axios.get('/service/' + id);
      setser(response.data);
    } catch (error) {
      console.error('Failed to fetch service:', error);
    }
  };

  useEffect(() => {
    getSer();
  }, [id]);

  const generateSlots = selectedDate => {
    const generated = [];
    let time = dayjs(selectedDate).hour(9).minute(0); // Start at 9:00 AM

    for (let i = 1; i <= 50; i++) {
      generated.push({
        token: i,
        time: time.format('hh:mm A'),
      });
      time = time.add(10, 'minute'); // Each slot is 10 minutes
    }

    return generated;
  };

  useEffect(() => {
    const fetchTakenTokens = async () => {
      if (appointmentDate) {
        const dayName = dayMap[appointmentDate.getDay()];
        if (!opdArray.includes(dayName)) {
          setSlots([]);
          setTakenTokens([]);
          // setSelectedSlot(null);
          return;
        }

        try {
          const response = await axios.get('/serappoinment/booked', {
            params: {
              serviceId: id,
              date: dayjs(appointmentDate).format('YYYY-MM-DD'),
            },
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          });

          const booked = response.data.map(app => app.tokenNo);
          setTakenTokens(booked);
          setSlots(generateSlots(appointmentDate));
          // setSelectedSlot(null);
        } catch (error) {
          console.error('Failed to fetch taken tokens:', error);
        }
      }
    };

    fetchTakenTokens();
  }, [appointmentDate]);

  const handleSubmit = async e => {
    e.preventDefault();

    if (!patientName || !appointmentDate || !selectedSlot) {
      alert('Please fill all required fields and select a valid slot.');
      return;
    }

    const dayName = dayMap[appointmentDate.getDay()];
    if (!opdArray.includes(dayName)) {
      alert('This doctor is not available on the selected day.');
      return;
    }

    try {
      await axios.post('/serappoinment', {
        serviceId: id,
        patientId: user._id,
        patientName,
        date: dayjs(appointmentDate).format('YYYY-MM-DD'),
        time: selectedSlot.time,
        tokenNo: selectedSlot.token,
      });

      setmessage(true);
      setPatientName('');
      setAppointmentDate(null);
      setSlots([]);
      setSelectedSlot(null);
      setConfirmedSlot(selectedSlot);
    } catch (err) {
      console.error(err);
      alert('Failed to book appointment');
    }
  };

  return (
    <div className="serbook-container">
      <h1>Book Your Appointment</h1>
      <p>
        <b>Service:</b> {ser.name}
      </p>

      {opdArray.length > 0 && (
        <div className="working-days">
          <b>Available Days:</b>{' '}
          {opdArray.map((day, index) => (
            <span key={index} className="day-badge">
              {day.charAt(0).toUpperCase() + day.slice(1)}
            </span>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="booking-form">
        <label>Your Name:</label>
        <input
          type="text"
          value={patientName}
          onChange={e => setPatientName(e.target.value)}
          placeholder="Enter your name"
          required
        />

        <label>Select Date:</label>
        <DatePicker
          selected={appointmentDate}
          onChange={date => setAppointmentDate(date)}
          filterDate={date => {
            const dayName = dayMap[date.getDay()];
            if (opdArray.length === 0) return true;
            return opdArray.includes(dayName);
          }}
          minDate={new Date()}
          placeholderText="Select a date"
          required
        />

        {appointmentDate && !slots.length && (
          <p style={{ color: 'red', marginTop: '10px' }}>
            ❌ No slots available on this date.
          </p>
        )}

        <div className="slot-container">
          {slots.map(slot => {
            const isTaken = takenTokens.includes(slot.token);
            const isSelected = selectedSlot?.token === slot.token;

            return (
              <div
                key={slot.token}
                className={`slot-card ${
                  isTaken ? 'disabled' : isSelected ? 'selected' : ''
                }`}
                onClick={() => {
                  if (!isTaken) setSelectedSlot(slot);
                }}
                style={{
                  cursor: isTaken ? 'not-allowed' : 'pointer',
                  opacity: isTaken ? 0.5 : 1,
                  pointerEvents: isTaken ? 'none' : 'auto',
                }}
              >
                <p>Token No: {slot.token}</p>
                <p>Time: {slot.time}</p>
                {isTaken && <span style={{ color: 'red' }}>Taken</span>}
              </div>
            );
          })}
        </div>

        <button type="submit">Book Appointment</button>

        {message && confirmedSlot && (
          <div className="confirmation-modal">
            <div className="confirmation-box">
              <h3>Appointment Confirmed ✅</h3>
              <p>
                Your appointment for <b>{ser.name}</b> has been booked
                successfully.
              </p>
              <p>
                <b>Token No:</b> {confirmedSlot.token}
              </p>
              <p>
                <b>Time:</b> {confirmedSlot.time}
              </p>
              <p>
                ✅ Please arrive <b>5 minutes before</b> your scheduled time.
                <br />✅ Please bring <b>Prescription 🧾</b> with you.
                <br />
                📞 For any enquiries, feel free to reach out to us.
              </p>
              <button
                onClick={() => {
                  setmessage(false);
                  setConfirmedSlot(null);
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default Serbook;
