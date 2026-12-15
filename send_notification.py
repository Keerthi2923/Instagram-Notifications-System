import os
import random
from pathlib import Path
from dotenv import load_dotenv
import firebase_admin
from firebase_admin import credentials, messaging

load_dotenv(Path(__file__).resolve().parent / ".env")

service_key_path = Path(__file__).resolve().parent / "service_key.json"

cred = credentials.Certificate(str(service_key_path))
firebase_admin.initialize_app(cred)


def get_random_instagram_notification():
    notifications = [
        "user1 liked your photo",
        "user2 sent you a friend request",
        "user3 started a live video",
        "user4 commented on your post",
        "user5 tagged you in a photo",
        "user6 shared your post",
        "user7 followed you",
        "user8 sent you a message",
    ]
    return random.choice(notifications)


def send_notification(token, title, body):
    try:
        message = messaging.Message(
            notification=messaging.Notification(
                title=title,
                body=body,
            ),
            token=token,
        )

        response = messaging.send(message)
        print("Successfully sent message:", response)
        return response

    except Exception as e:
        print("Error sending message:", e)
        return None


if __name__ == "__main__":
    fcm_token = os.getenv("FCM_TOKEN")

    if not fcm_token:
        raise ValueError("FCM_TOKEN is missing from .env")

    notification_body = get_random_instagram_notification()
    notification_title = "Instagram Notification"

    send_notification(fcm_token, notification_title, notification_body)
