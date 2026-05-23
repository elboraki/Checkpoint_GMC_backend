const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

const workingHoursMiddleware = (req, res, next) => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        return next();
    }

    return res.status(503).render('unavailable', {
        title: 'Unavailable',
        currentTime: now.toLocaleString(),
    });
};

app.use(workingHoursMiddleware);

app.get('/', (req, res) => {
    res.render('home', { title: 'Home', active: 'home' });
});

app.get('/services', (req, res) => {
    res.render('services', { title: 'Our Services', active: 'services' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us', active: 'contact' });
});

app.use((req, res) => {
    res.status(404).render('home', { title: 'Home', active: 'home' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
