# Instagram Notifications System

A notification management application developed using Python, Flask, JavaScript, MySQL, and Firebase Cloud Messaging (FCM).

This project simulates Instagram-style notifications, sends push notifications through Firebase, handles background notifications, and stores notification details in MySQL.

## Project Structure

This repository contains the following components.

### 1. Notification Sender

- Generates random Instagram-style notification messages.
- Uses Python and Firebase Admin SDK.
- Sends push notifications using Firebase Cloud Messaging.

### 2. Background Notification Handler

- Uses a JavaScript service worker.
- Handles background notifications using Firebase Messaging.
- Displays browser notifications.
- Sends notification details to the Flask backend.

### 3. Flask Backend

- Creates a REST API using Flask.
- Accepts notification details through HTTP POST requests.
- Validates incoming notification data.
- Stores notification details in MySQL.

## Technologies Used

- Python
- Flask
- MySQL
- Firebase Cloud Messaging (FCM)
- Firebase Admin SDK
- JavaScript
- Firebase JavaScript SDK

## Project Files

- `app_n.py` – Flask backend and notification API.
- `send_notification.py` – Generates and sends sample notifications.
- `firebase-messaging-sw.js` – Handles background notifications.
- `requirements.txt` – Python dependencies.
- `.gitignore` – Excludes sensitive and unnecessary files.

## Python Dependencies

Install the required packages using:

```bash
pip install -r requirements.txt
```

## Database Configuration

Create a MySQL database named `notifications_db`.

Configure your database credentials in a local `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=notifications_db
FCM_TOKEN=your_firebase_registration_token
```

Configure Firebase credentials locally using `service_key.json`.

Do not upload `.env` or `service_key.json` to GitHub.

## Running the Application

Run the Flask Backend:

```bash
python app_n.py
```

Run the Notification Sender:

```bash
python send_notification.py
```

The Flask backend receives notification details through the `/store-notification` API endpoint and stores them in MySQL.

## Author

Developed as a Python internship project.