<?php
// =========================================================================
// ملف الـ API للتعامل مع الداتابيز (CRUD Operations عبر PHP & MySQL)
// =========================================================================
header("Content-Type: application/json; charset=UTF-8");
require_once "config.php";

$action = $_GET['action'] ?? '';

// 1. جلب كل الطلاب مع أسماء أقسامهم (INNER / LEFT JOIN)
if ($action === 'get_students') {
    $stmt = $pdo->query("
        SELECT s.*, d.DepartmentName 
        FROM Student s 
        LEFT JOIN Department d ON s.DepartmentID = d.DepartmentID
    ");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

// 2. إضافة طالب جديد باستخدام Prepared Statements لمنع ثغرة SQL Injection
elseif ($action === 'add_student' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $sql = "INSERT INTO Student (Name, Email, Phone, Gender, DateOfBirth, EnrollmentDate, DepartmentID) 
            VALUES (:name, :email, :phone, :gender, :dob, CURDATE(), :dept)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name'   => $data['Name'],
        ':email'  => $data['Email'],
        ':phone'  => $data['Phone'],
        ':gender' => $data['Gender'],
        ':dob'    => $data['DateOfBirth'],
        ':dept'   => $data['DepartmentID']
    ]);
    echo json_encode(["status" => "success", "message" => "Student added to MySQL successfully"]);
}

// 3. رصد وتحديث درجات الطالب (TotalGrade بيتحسب أوتوماتيك في MySQL)
elseif ($action === 'save_grade' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $sql = "INSERT INTO Grade (StudentID, CourseID, MidtermScore, PracticalScore, FinalScore)
            VALUES (:sid, :cid, :mid, :prac, :fin)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':sid'  => $data['StudentID'],
        ':cid'  => $data['CourseID'],
        ':mid'  => $data['MidtermScore'],
        ':prac' => $data['PracticalScore'],
        ':fin'  => $data['FinalScore']
    ]);
    echo json_encode(["status" => "success", "message" => "Grade saved to MySQL"]);
}
?>