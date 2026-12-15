importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js');

const firebaseConfig = {
    apiKey: "AIzaSyDjxfi0OYVE3n8DqHBarpaqpMd4YXF1AA4",
    authDomain: "notification-712a8.firebaseapp.com",
    projectId: "notification-712a8",
    storageBucket: "notification-712a8.firebasestorage.app",
    messagingSenderId: "921079633682",
    appId: "1:921079633682:web:0e5ed6a7309b0c62c3c5cb",
    measurementId: "G-W4B12EPLP2"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log('Received background message:', payload);

    const notificationTitle =
        payload.notification?.title || 'Background Notification';

    const notificationBody =
        payload.notification?.body || 'Background Body';

    self.registration.showNotification(notificationTitle, {
        body: notificationBody,
        icon: payload.notification?.icon || '/default-icon.png'
    });

    fetch('http://localhost:5000/store-notification', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            title: notificationTitle,
            body: notificationBody,
            type: 'background',
            source: 'Instagram'
        })
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error('Failed to store notification');
        }
        return response.json();
    })
    .then((data) => {
        console.log('Notification stored in MySQL:', data);
    })
    .catch((error) => {
        console.error('Error storing notification:', error);
    });
});
