<?php
// =========================================================================
// ملف الاتصال بقاعدة البيانات (MySQL Connection using PDO)
// =========================================================================

$host = "localhost";
$dbname = "StudentManagementDB";
$username = "root"; // الاسم الافتراضي في XAMPP
$password = "";     // الباسورد الافتراضي في XAMPP بيكون فاضي

try {
    // إنشاء اتصال آمن باستخدام PDO
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    // تفعيل وضع إظهار الأخطاء عشان نكتشف أي مشكلة في الاستعلامات
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database Connection Failed: " . $e->getMessage());
}
?>