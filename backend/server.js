const express = require('express');
const db = require('./db/db');
const cors = require('cors');
const dotenv = require('dotenv');
const doctorRoute = require('./routes/doctor-routes');
const serviceRoute = require('./routes/service-routes');
const docappoinment = require('./routes/docappo-routes');
const admin = require('./routes/admin-routes');
const patient = require('./routes/patient-routes');
const serappoinment = require('./routes/serappo-routes');

const app = express();
dotenv.config({ path: './.env' });
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

app.use(doctorRoute);
app.use(serviceRoute);
app.use(docappoinment);
app.use(admin);
app.use(patient);
app.use(serappoinment);

app.listen(8000, () => {
  console.log('app is running');
});
