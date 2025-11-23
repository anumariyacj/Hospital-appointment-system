import './book.css';
import { useParams } from 'react-router-dom';
import axios from '../../utilis/axios';
import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import dayjs from 'dayjs';

const Docbook = () => {
  const { id } = useParams();
  const [doc, setDoc] = useState({});
  const [appointmentDate, setAppointmentDate] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [patientName, setPatientName] = useState('');
  const [message, setMessage] = useState(false);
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

  const opdArray = doc.opd
    ? doc.opd
        .split(',')
        .map(d => d.trim().toLowerCase())
        .filter(day => dayMap.includes(day))
    : [];

  const getDoc = async () => {
    try {
      const response = await axios.get('/doctor/' + id);
      setDoc(response.data);
    } catch (error) {
      console.error('Failed to fetch doctor:', error);
    }
  };

  useEffect(() => {
    getDoc();
  }, [id]);

  const generateSlots = selectedDate => {
    const generated = [];
    let time = dayjs(selectedDate).hour(9).minute(0).second(0);

    for (let i = 1; i <= 50; i++) {
      generated.push({
        token: i,
        time: time.format('hh:mm A'),
      });
      time = time.add(10, 'minute');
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
          const response = await axios.get('/docappoinment/booked', {
            params: {
              doctorId: id,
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
  }, [appointmentDate, opdArray, id]);

  const handleSubmit = async e => {
    e.preventDefault();

    if (!user || !user._id) {
      alert('You must be logged in to book an appointment.');
      return;
    }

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
      await axios.post('/docappoinment', {
        doctorId: id,
        patientId: user._id,
        patientName,
        date: dayjs(appointmentDate).format('YYYY-MM-DD'),
        time: selectedSlot.time,
        tokenNo: selectedSlot.token,
      });

      setMessage(true);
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
    <div className="docbook-container">
      <h1>Book Your Appointment</h1>
      <p>
        <b>
          Doctor: {doc.fullname || 'Loading...'} ({doc.job || '-'})
        </b>
      </p>
      <p>
        <b>Speciality: {doc.area || '-'}</b>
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
            if (opdArray.length === 0) return true;
            const dayName = dayMap[date.getDay()];
            // Uncomment for debug: console.log(dayName, opdArray.includes(dayName));
            return opdArray.includes(dayName);
          }}
          minDate={new Date()}
          placeholderText="Select a working day"
          required
        />

        {appointmentDate && slots.length === 0 && (
          <p style={{ color: 'red' }}>
            This doctor does not work on the selected day.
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
                Your appointment with <b>{doc.fullname}</b> has been booked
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
                <br />
                📞 For any enquiries, feel free to reach out to us.
              </p>
              <button
                onClick={() => {
                  setMessage(false);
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

export default Docbook;
