const express = require('express');
const emproute = require('./routes/employee.route');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/employees', emproute);

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});