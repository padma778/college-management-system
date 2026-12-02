

from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

def get_db():
    conn = sqlite3.connect("college.db")
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            course TEXT NOT NULL
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS teachers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            subject TEXT NOT NULL
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS courses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            duration TEXT NOT NULL,
            fees REAL NOT NULL
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS attendance (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_name TEXT NOT NULL,
            date TEXT NOT NULL,
            status TEXT NOT NULL
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS fees (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_name TEXT NOT NULL,
            course TEXT NOT NULL,
            total_fees REAL NOT NULL,
            paid_fees REAL NOT NULL,
            remaining_fees REAL NOT NULL
        )
    """)

    conn.commit()
    conn.close()


@app.route("/")
def home():
    return jsonify({"message": "College Management System Backend Running"})


# DASHBOARD
@app.route("/api/dashboard", methods=["GET"])
def dashboard():
    conn = get_db()

    students = conn.execute("SELECT COUNT(*) FROM students").fetchone()[0]
    teachers = conn.execute("SELECT COUNT(*) FROM teachers").fetchone()[0]
    courses = conn.execute("SELECT COUNT(*) FROM courses").fetchone()[0]
    attendance = conn.execute("SELECT COUNT(*) FROM attendance").fetchone()[0]
    fees = conn.execute("SELECT COUNT(*) FROM fees").fetchone()[0]

    conn.close()

    return jsonify({
        "students": students,
        "teachers": teachers,
        "courses": courses,
        "attendance": attendance,
        "fees": fees
    })


# STUDENTS
@app.route("/api/students", methods=["POST"])
def add_student():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    course = data.get("course", "").strip()

    if not name or not email or not course:
        return jsonify({"error": "All fields are required"}), 400

    conn = get_db()

    try:
        conn.execute(
            "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
            (name, email, course)
        )
        conn.commit()
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({"error": "Email already exists"}), 400

    conn.close()
    return jsonify({"message": "Student added successfully!"}), 201


@app.route("/api/students", methods=["GET"])
def get_students():
    conn = get_db()
    rows = conn.execute("SELECT * FROM students ORDER BY id DESC").fetchall()
    conn.close()
    return jsonify([dict(row) for row in rows])


# TEACHERS
@app.route("/api/teachers", methods=["POST"])
def add_teacher():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    subject = data.get("subject", "").strip()

    if not name or not subject:
        return jsonify({"error": "All fields are required"}), 400

    conn = get_db()
    conn.execute(
        "INSERT INTO teachers (name, subject) VALUES (?, ?)",
        (name, subject)
    )
    conn.commit()
    conn.close()

    return jsonify({"message": "Teacher added successfully!"}), 201


@app.route("/api/teachers", methods=["GET"])
def get_teachers():
    conn = get_db()
    rows = conn.execute("SELECT * FROM teachers ORDER BY id DESC").fetchall()
    conn.close()
    return jsonify([dict(row) for row in rows])


# COURSES
@app.route("/api/courses", methods=["POST"])
def add_course():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    duration = data.get("duration", "").strip()

    try:
        fees = float(data.get("fees"))
    except (TypeError, ValueError):
        return jsonify({"error": "Enter valid course fees"}), 400

    if not name or not duration or fees < 0:
        return jsonify({"error": "Enter valid course details"}), 400

    conn = get_db()
    conn.execute(
        "INSERT INTO courses (name, duration, fees) VALUES (?, ?, ?)",
        (name, duration, fees)
    )
    conn.commit()
    conn.close()

    return jsonify({"message": "Course added successfully!"}), 201


@app.route("/api/courses", methods=["GET"])
def get_courses():
    conn = get_db()
    rows = conn.execute("SELECT * FROM courses ORDER BY id DESC").fetchall()
    conn.close()
    return jsonify([dict(row) for row in rows])


# ATTENDANCE
@app.route("/api/attendance", methods=["POST"])
def add_attendance():
    data = request.get_json(silent=True) or {}

    student_name = data.get("student_name", "").strip()
    date = data.get("date", "").strip()
    status = data.get("status", "").strip()

    if not student_name or not date or not status:
        return jsonify({"error": "All fields are required"}), 400

    conn = get_db()
    conn.execute(
        "INSERT INTO attendance (student_name, date, status) VALUES (?, ?, ?)",
        (student_name, date, status)
    )
    conn.commit()
    conn.close()

    return jsonify({"message": "Attendance saved successfully!"}), 201


@app.route("/api/attendance", methods=["GET"])
def get_attendance():
    conn = get_db()
    rows = conn.execute("SELECT * FROM attendance ORDER BY id DESC").fetchall()
    conn.close()
    return jsonify([dict(row) for row in rows])


# FEES
@app.route("/api/fees", methods=["POST"])
def add_fees():
    data = request.get_json(silent=True) or {}

    student_name = data.get("student_name", "").strip()
    course = data.get("course", "").strip()

    try:
        total_fees = float(data.get("total_fees"))
        paid_fees = float(data.get("paid_fees"))
    except (TypeError, ValueError):
        return jsonify({"error": "Enter valid fees"}), 400

    if not student_name or not course:
        return jsonify({"error": "All fields are required"}), 400

    if total_fees <= 0 or paid_fees < 0 or paid_fees > total_fees:
        return jsonify({"error": "Please enter valid fee amounts"}), 400

    remaining_fees = total_fees - paid_fees

    conn = get_db()
    conn.execute(
        """INSERT INTO fees
        (student_name, course, total_fees, paid_fees, remaining_fees)
        VALUES (?, ?, ?, ?, ?)""",
        (student_name, course, total_fees, paid_fees, remaining_fees)
    )
    conn.commit()
    conn.close()

    return jsonify({"message": "Fees saved successfully!"}), 201


@app.route("/api/fees", methods=["GET"])
def get_fees():
    conn = get_db()
    rows = conn.execute("SELECT * FROM fees ORDER BY id DESC").fetchall()
    conn.close()
    return jsonify([dict(row) for row in rows])


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
