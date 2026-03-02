const express = require("express");
const cors = require("cors");
require('dotenv').config();

const customerController = require('./routes/customerRoute')
const migrationController = require('./routes/migrationRoute')
const biRoute = require('./routes/biRoute')

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use('/api', migrationController)
app.use('/api', customerController)
app.use('/api', biRoute)




module.exports = app;
