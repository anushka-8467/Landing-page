# my-sensia-flask-backend/app.py

from flask import Flask, request, jsonify
from flask_cors import CORS
import firebase_admin
from firebase_admin import credentials, firestore, auth
import os
import uuid # For generating anonymous user IDs if needed

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# --- Firebase Initialization ---
# Check if Firebase app is already initialized
if not firebase_admin._apps:
    try:
        # Load Firebase credentials from a JSON file.
        # IMPORTANT: This path 'serviceAccountKey.json' assumes the file is
        # directly in the 'my-sensia-flask-backend' directory.
        cred = credentials.Certificate("serviceAccountKey.json")
        firebase_admin.initialize_app(cred)
        print("Firebase Admin SDK initialized successfully.")
    except Exception as e:
        print(f"Error initializing Firebase Admin SDK: {e}")
        print("Please ensure 'serviceAccountKey.json' exists and is correctly configured.")
        # If Firebase initialization fails, subsequent Firestore operations will also fail.
        # We'll set db to None and handle it in routes.
        # For production, you might want to sys.exit(1) here if Firebase is critical.
        # import sys
        # sys.exit(1) # Uncomment to force exit if Firebase fails to initialize

# Ensure db is only initialized if Firebase app is initialized
if firebase_admin._apps:
    db = firestore.client()
else:
    db = None # Firestore client won't be available if app initialization failed
    print("Firestore client not initialized due to Firebase app initialization failure.")


# --- Routes ---

@app.route('/')
def home():
    return "Flask backend is running!"

@app.route('/submit-form', methods=['POST'])
def submit_form():
    # Check if db is initialized before attempting to use it
    if not db:
        return jsonify({'message': 'Backend database not available. Firebase initialization failed.'}), 500
    try:
        data = request.get_json()
        email = data.get('email')

        if not email:
            return jsonify({'message': 'Email is required'}), 400

        emails_ref = db.collection('demo_requests')
        emails_ref.add({'email': email, 'timestamp': firestore.SERVER_TIMESTAMP})

        return jsonify({'message': f'Demo request for {email} received!'}), 200
    except Exception as e:
        print(f"Error submitting form: {e}")
        return jsonify({'message': 'Internal server error'}), 500

@app.route('/signup', methods=['POST'])
def signup():
    # Check if db is initialized before attempting to use it
    if not db:
        return jsonify({'message': 'Backend database not available. Firebase initialization failed.'}), 500
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({'message': 'Email and password are required'}), 400

        user = auth.create_user(email=email, password=password)

        users_ref = db.collection('users')
        users_ref.document(user.uid).set({
            'email': email,
            'createdAt': firestore.SERVER_TIMESTAMP
        })

        return jsonify({'message': f'User {user.email} created successfully!'}), 201
    except firebase_admin.auth.EmailAlreadyExistsError:
        return jsonify({'message': 'Email already exists.'}), 409
    except Exception as e:
        print(f"Error signing up user: {e}")
        return jsonify({'message': 'Internal server error'}), 500

@app.route('/login', methods=['POST'])
def login():
    # Check if db is initialized before attempting to use it
    if not db:
        return jsonify({'message': 'Backend database not available. Firebase initialization failed.'}), 500
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({'message': 'Email and password are required'}), 400

        try:
            user = auth.get_user_by_email(email)
            return jsonify({'message': f'User {user.email} logged in successfully!', 'uid': user.uid}), 200
        except auth.UserNotFoundError:
            return jsonify({'message': 'Invalid credentials.'}), 401

    except Exception as e:
        print(f"Error logging in user: {e}")
        return jsonify({'message': 'Internal server error'}), 500

@app.route('/subscribe', methods=['POST'])
def subscribe():
    # Check if db is initialized before attempting to use it
    if not db:
        return jsonify({'message': 'Backend database not available. Firebase initialization failed.'}), 500
    try:
        data = request.get_json()
        plan = data.get('plan')
        price = data.get('price')

        if not plan:
            return jsonify({'message': 'Plan type is required'}), 400

        print(f"Subscription request received: Plan '{plan}', Price: ${price}")

        subscriptions_ref = db.collection('subscriptions')
        subscriptions_ref.add({
            'plan': plan,
            'price': price,
            'timestamp': firestore.SERVER_TIMESTAMP,
            'status': 'pending_payment'
        })

        return jsonify({'message': f'Subscription for {plan} plan initiated!', 'status': 'success', 'paymentUrl': '/mock-payment-page'}), 200
    except Exception as e:
        print(f"Error processing subscription: {e}")
        return jsonify({'message': 'Internal server error processing subscription'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
