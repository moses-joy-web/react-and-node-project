const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();

// ...existing code...

// Configure body-parser with a limit
app.use(bodyParser.json({ limit: '10mb' })); // Set the limit as per your requirement
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// Error handling middleware for PayloadTooLargeError
app.use((err, req, res, next) => {
    if (err.type === 'entity.too.large') {
        return res.status(413).send({ message: 'Image is too large', error: err });
    }
    next(err);
});

// ...existing code...

module.exports = app;
