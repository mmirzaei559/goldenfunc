import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required.'],
        trim: true,
        minlength: [3, 'Name must be larger than 3 characters'],
        maxlength: [100, 'Name must be lesser than 100 characters'],
    },

    email: {
        type: String,
        required: [true, 'Email is required.'],
        match: [/^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/i, 'Invalid email address'],
    },
    phone: {
        type: String || Number,
        required: [true, 'Phone Number is required.'],
        minlength: [8, 'Phone Number must be larger than 8 characters'],
        maxlength: [20, 'Phone Number must be lesser than 20 characters'],
    },

    message: {
        type: String,
        required: [true, 'Message is required.'],
        minlength: [3, 'Message must be larger than 3 characters'],
        maxlength: [200, 'Message must be lesser than 200 characters'],
    },
    planSelected: {
        type: String,
    },
    languages: {
        type: String,
    },
    timeZone: {
        type: String,
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

export default Contact;
