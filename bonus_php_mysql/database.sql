-- =========================================================================
-- كود إنشاء قاعدة البيانات والجداول (DDL) + البيانات الأولية (DML)
-- متطابق 100% مع تقرير مادة قواعد البيانات (StudentManagementDB)
-- =========================================================================

CREATE DATABASE IF NOT EXISTS StudentManagementDB;
USE StudentManagementDB;

-- 1. جدول الأقسام (Department)
CREATE TABLE IF NOT EXISTS Department (
    DepartmentID INT AUTO_INCREMENT PRIMARY KEY,
    DepartmentName VARCHAR(100) NOT NULL,
    BuildingLocation VARCHAR(100) NOT NULL
);

-- 2. جدول أعضاء هيئة التدريس والهيئة المعاونة (Instructor)
CREATE TABLE IF NOT EXISTS Instructor (
    InstructorID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Phone VARCHAR(20),
    OfficeLocation VARCHAR(50),
    Specialization VARCHAR(100),
    DepartmentID INT,
    FOREIGN KEY (DepartmentID) REFERENCES Department(DepartmentID)
        ON DELETE SET NULL ON UPDATE CASCADE
);

-- 3. جدول الطلاب (Student)
CREATE TABLE IF NOT EXISTS Student (
    StudentID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Phone VARCHAR(20),
    Gender ENUM('Male', 'Female'),
    DateOfBirth DATE,
    EnrollmentDate DATE NOT NULL,
    DepartmentID INT,
    FOREIGN KEY (DepartmentID) REFERENCES Department(DepartmentID)
        ON DELETE SET NULL ON UPDATE CASCADE
);

-- 4. جدول المواد الدراسية (Course)
CREATE TABLE IF NOT EXISTS Course (
    CourseID INT AUTO_INCREMENT PRIMARY KEY,
    CourseCode VARCHAR(20) UNIQUE NOT NULL,
    Title VARCHAR(100) NOT NULL,
    CreditHours INT NOT NULL CHECK (CreditHours > 0),
    Description TEXT,
    InstructorID INT,
    FOREIGN KEY (InstructorID) REFERENCES Instructor(InstructorID)
        ON DELETE SET NULL ON UPDATE CASCADE
);

-- 5. جدول تسجيل الطلاب في المواد (Student_Course)
CREATE TABLE IF NOT EXISTS Student_Course (
    StudentID INT NOT NULL,
    CourseID INT NOT NULL,
    EnrollmentDate DATE NOT NULL,
    Status VARCHAR(20) DEFAULT 'Enrolled',
    PRIMARY KEY (StudentID, CourseID),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- 6. جدول الحضور والغياب (Attendance)
CREATE TABLE IF NOT EXISTS Attendance (
    AttendanceID INT AUTO_INCREMENT PRIMARY KEY,
    StudentID INT NOT NULL,
    CourseID INT NOT NULL,
    Date DATE NOT NULL,
    Status ENUM('Present', 'Absent', 'Excused') NOT NULL,
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- 7. جدول الدرجات (Grade) - المجموع يتحسب تلقائياً في الداتابيز
CREATE TABLE IF NOT EXISTS Grade (
    GradeID INT AUTO_INCREMENT PRIMARY KEY,
    StudentID INT NOT NULL,
    CourseID INT NOT NULL,
    MidtermScore DECIMAL(5,2) DEFAULT 0.00,
    PracticalScore DECIMAL(5,2) DEFAULT 0.00,
    FinalScore DECIMAL(5,2) DEFAULT 0.00,
    TotalGrade DECIMAL(5,2) GENERATED ALWAYS AS (MidtermScore + PracticalScore + FinalScore) STORED,
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- =========================================================================
-- إدخال البيانات الأولية (Seed Data) لتجهيز الداتابيز فوراً
-- =========================================================================
INSERT INTO Department (DepartmentName, BuildingLocation) VALUES
('Computer Science (CS)', 'Building A - Floor 2'),
('Information Systems (IS)', 'Building B - Floor 1'),
('Artificial Intelligence (AI)', 'Building C - Floor 3');

INSERT INTO Instructor (Name, Email, Phone, OfficeLocation, Specialization, DepartmentID) VALUES
('Dr. Marwa El-Anany', 'marwa.elanany@csi.edu.eg', '01011223344', 'Building A - Room 201', 'Web Technologies', 1),
('Eng. Menna Magdy', 'menna.magdy@csi.edu.eg', '01022334455', 'Building A - Lab 3', 'Web Technology TA', 1),
('Dr. Amira Raafat', 'amira.raafat@csi.edu.eg', '01033445566', 'Building B - Room 105', 'Database Systems', 1),
('Eng. Naglaa Saeed', 'naglaa.saeed@csi.edu.eg', '01044556677', 'Building B - Lab 1', 'Database Systems TA', 1);

INSERT INTO Student (StudentID, Name, Email, Phone, Gender, DateOfBirth, EnrollmentDate, DepartmentID) VALUES
(254081, 'George Salah Habib Hanna', 'george@csi.edu.eg', '01200000001', 'Male', '2007-01-25', '2025-10-01', 1),
(254096, 'Rofael Nabil Kamal Mikhail', 'rofael@csi.edu.eg', '01200000002', 'Male', '2006-11-15', '2025-10-01', 1),
(256266, 'Romany Ibrahim Aziz', 'romany@csi.edu.eg', '01200000003', 'Male', '2006-08-20', '2025-10-01', 1),
(245003, 'Abdelrahman El-Sayed Masoud', 'abdelrahman@csi.edu.eg', '01200000004', 'Male', '2006-05-10', '2025-10-01', 1);

INSERT INTO Course (CourseID, CourseCode, Title, CreditHours, Description, InstructorID) VALUES
(101, 'CS201', 'Web Technology', 3, 'Frontend & Backend web development using HTML5, CSS3, JS, and PHP.', 1),
(102, 'CS202', 'Web Technology (Lab & Section)', 1, 'Practical implementation of responsive web interfaces.', 2),
(103, 'CS203', 'Database Systems', 3, 'Relational database design, ERD modeling, and SQL.', 3),
(104, 'CS204', 'Database Systems (Lab & Section)', 1, 'Hands-on SQL queries using MySQL & phpMyAdmin.', 4);