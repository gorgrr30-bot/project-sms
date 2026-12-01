/* =========================================================================
   ملف البرمجة الرئيسي لمشروع إدارة شؤون الطلاب (SMS)
   يحتوي على محاكاة كاملة لقاعدة البيانات (StudentManagementDB) بـ 7 جداول
   ========================================================================= */

// مفتاح التخزين في ذاكرة المتصفح (LocalStorage)
const DB_STORAGE_KEY = 'StudentManagementDB_v1';
const SESSION_KEY = 'SMS_CurrentUser';

// =========================================================================
// 1. البيانات الافتراضية الأولية (Seed Data) المطابقة للـ DDL بتاعك بالظبط
// =========================================================================
const initialDatabase = {
  // جدول الأقسام (Department Table)
  Department: [
    { DepartmentID: 1, DepartmentName: 'Computer Science (CS)', BuildingLocation: 'Building A - Floor 2' },
    { DepartmentID: 2, DepartmentName: 'Information Systems (IS)', BuildingLocation: 'Building B - Floor 1' },
    { DepartmentID: 3, DepartmentName: 'Artificial Intelligence (AI)', BuildingLocation: 'Building C - Floor 3' }
  ],

  // جدول الدكاترة والمعيدين (Instructor Table) - بأسماء الدكاترة والمعيدين المسؤولين
  Instructor: [
    {
      InstructorID: 1,
      Name: 'Dr. Marwa El-Anany',
      Email: 'marwa.elanany@csi.edu.eg',
      Phone: '01011223344',
      OfficeLocation: 'Building A - Room 201',
      Specialization: 'Web Technologies & Software Engineering',
      DepartmentID: 1
    },
    {
      InstructorID: 2,
      Name: 'Eng. Menna Magdy',
      Email: 'menna.magdy@csi.edu.eg',
      Phone: '01022334455',
      OfficeLocation: 'Building A - Lab 3',
      Specialization: 'Web Technology (Teaching Assistant)',
      DepartmentID: 1
    },
    {
      InstructorID: 3,
      Name: 'Dr. Amira Raafat',
      Email: 'amira.raafat@csi.edu.eg',
      Phone: '01033445566',
      OfficeLocation: 'Building B - Room 105',
      Specialization: 'Database Management Systems',
      DepartmentID: 1
    },
    {
      InstructorID: 4,
      Name: 'Eng. Naglaa Saeed',
      Email: 'naglaa.saeed@csi.edu.eg',
      Phone: '01044556677',
      OfficeLocation: 'Building B - Lab 1',
      Specialization: 'Database Systems (Teaching Assistant)',
      DepartmentID: 1
    }
  ],

  // جدول الطلاب (Student Table) - بأسماء فريق المشروع
  Student: [
    {
      StudentID: 254081,
      Name: 'George Salah Habib Hanna',
      Email: 'george@csi.edu.eg',
      Phone: '01200000001',
      Gender: 'Male',
      DateOfBirth: '2007-01-25',
      EnrollmentDate: '2025-10-01',
      DepartmentID: 1
    },
    {
      StudentID: 254096,
      Name: 'Rofael Nabil Kamal Mikhail',
      Email: 'rofael@csi.edu.eg',
      Phone: '01200000002',
      Gender: 'Male',
      DateOfBirth: '2006-11-15',
      EnrollmentDate: '2025-10-01',
      DepartmentID: 1
    },
    {
      StudentID: 256266,
      Name: 'Romany Ibrahim Aziz',
      Email: 'romany@csi.edu.eg',
      Phone: '01200000003',
      Gender: 'Male',
      DateOfBirth: '2006-08-20',
      EnrollmentDate: '2025-10-01',
      DepartmentID: 1
    },
    {
      StudentID: 245003,
      Name: 'Abdelrahman El-Sayed Masoud',
      Email: 'abdelrahman@csi.edu.eg',
      Phone: '01200000004',
      Gender: 'Male',
      DateOfBirth: '2006-05-10',
      EnrollmentDate: '2025-10-01',
      DepartmentID: 1
    }
  ],

  // جدول المواد الدراسية (Course Table) - مرتبط بالدكاترة والمعيدين عبر InstructorID
  Course: [
    {
      CourseID: 101,
      CourseCode: 'CS201',
      Title: 'Web Technology',
      CreditHours: 3,
      Description: 'Frontend & Backend web development using HTML5, CSS3, JavaScript, and PHP.',
      InstructorID: 1 // Dr. Marwa El-Anany
    },
    {
      CourseID: 102,
      CourseCode: 'CS202',
      Title: 'Web Technology (Lab & Section)',
      CreditHours: 1,
      Description: 'Practical implementation of responsive web interfaces and DOM manipulation.',
      InstructorID: 2 // Eng. Menna Magdy
    },
    {
      CourseID: 103,
      CourseCode: 'CS203',
      Title: 'Database Systems',
      CreditHours: 3,
      Description: 'Relational database design, ERD modeling, Normalization, and SQL DDL/DML.',
      InstructorID: 3 // Dr. Amira Raafat
    },
    {
      CourseID: 104,
      CourseCode: 'CS204',
      Title: 'Database Systems (Lab & Section)',
      CreditHours: 1,
      Description: 'Hands-on SQL queries and database administration using MySQL & phpMyAdmin.',
      InstructorID: 4 // Eng. Naglaa Saeed
    }
  ],

  // جدول تسجيل الطلاب في المواد (Student_Course Junction Table) - علاقة Many-to-Many
  Student_Course: [
    { StudentID: 254081, CourseID: 101, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 254081, CourseID: 102, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 254081, CourseID: 103, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 254081, CourseID: 104, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 254096, CourseID: 101, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 254096, CourseID: 103, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 256266, CourseID: 101, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 256266, CourseID: 103, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 245003, CourseID: 101, EnrollmentDate: '2026-09-15', Status: 'Enrolled' },
    { StudentID: 245003, CourseID: 103, EnrollmentDate: '2026-09-15', Status: 'Enrolled' }
  ],

  // جدول الحضور والغياب (Attendance Table)
  Attendance: [
    { AttendanceID: 1, StudentID: 254081, CourseID: 101, Date: '2026-11-24', Status: 'Present' },
    { AttendanceID: 2, StudentID: 254081, CourseID: 103, Date: '2026-11-25', Status: 'Present' },
    { AttendanceID: 3, StudentID: 254096, CourseID: 101, Date: '2026-11-24', Status: 'Present' },
    { AttendanceID: 4, StudentID: 256266, CourseID: 101, Date: '2026-11-24', Status: 'Excused' },
    { AttendanceID: 5, StudentID: 245003, CourseID: 101, Date: '2026-11-24', Status: 'Absent' }
  ],

  // جدول الدرجات (Grade Table) - TotalGrade بيتحسب تلقائياً زي الـ DDL
  Grade: [
    { GradeID: 1, StudentID: 254081, CourseID: 101, MidtermScore: 28, PracticalScore: 19, FinalScore: 46, TotalGrade: 93 },
    { GradeID: 2, StudentID: 254081, CourseID: 103, MidtermScore: 27, PracticalScore: 18, FinalScore: 45, TotalGrade: 90 },
    { GradeID: 3, StudentID: 254096, CourseID: 101, MidtermScore: 25, PracticalScore: 18, FinalScore: 42, TotalGrade: 85 },
    { GradeID: 4, StudentID: 256266, CourseID: 101, MidtermScore: 26, PracticalScore: 17, FinalScore: 43, TotalGrade: 86 },
    { GradeID: 5, StudentID: 245003, CourseID: 101, MidtermScore: 24, PracticalScore: 18, FinalScore: 40, TotalGrade: 82 }
  ]
};

// =========================================================================
// 2. دوال إدارة قاعدة البيانات (قراءة، حفظ، إعادة ضبط)
// =========================================================================

// دالة بتجيب الداتابيز من المتصفح، ولو مش موجودة بتحط البيانات الافتراضية
function getDB() {
  const data = localStorage.getItem(DB_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(initialDatabase));
    return JSON.parse(JSON.stringify(initialDatabase));
  }
  return JSON.parse(data);
}

// دالة لحفظ أي تعديل جديد في الداتابيز
function saveDB(db) {
  localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
}

// زرار إعادة ضبط البيانات لأصلها (مفيد جداً بعد التجربة في المناقشة)
function resetDatabase() {
  if (confirm('Are you sure you want to reset all data back to the default demo state?')) {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(initialDatabase));
    location.reload();
  }
}

// دالة مساعدة لإظهار رسائل النجاح أو الخطأ للمستخدم
function showAlert(elementId, message, type = 'success') {
  const alertBox = document.getElementById(elementId);
  if (!alertBox) return;
  alertBox.textContent = message;
  alertBox.className = `alert alert-${type}`;
  alertBox.style.display = 'block';
  setTimeout(() => {
    alertBox.style.display = 'none';
  }, 3500);
}

// =========================================================================
// 3. تشغيل الصفحة الرئيسية (index.html)
// =========================================================================
function initHomePage() {
  // نتأكد إننا في الصفحة الرئيسية عن طريق وجود عنصر الإحصائيات
  const statStudents = document.getElementById('stat-students');
  if (!statStudents) return;

  const db = getDB();

  // تحديث أرقام الإحصائيات الحية من الجداول
  document.getElementById('stat-students').textContent = db.Student.length;
  document.getElementById('stat-instructors').textContent = db.Instructor.length;
  document.getElementById('stat-courses').textContent = db.Course.length;
  document.getElementById('stat-departments').textContent = db.Department.length;

  // عرض الأقسام الأكاديمية من جدول Department
  const deptContainer = document.getElementById('home-departments-list');
  deptContainer.innerHTML = db.Department.map(dept => `
    <div class="card">
      <h3>${dept.DepartmentName}</h3>
      <p><strong>Location:</strong> ${dept.BuildingLocation}</p>
      <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 5px;">
        Department ID: #${dept.DepartmentID}
      </p>
    </div>
  `).join('');

  // عرض المواد الدراسية مع ربط اسم الدكتور (Join بين Course و Instructor)
  const coursesTbody = document.getElementById('home-courses-tbody');
  coursesTbody.innerHTML = db.Course.map(crs => {
    const instructor = db.Instructor.find(i => i.InstructorID === crs.InstructorID);
    return `
      <tr>
        <td><strong>${crs.CourseCode}</strong></td>
        <td>${crs.Title}</td>
        <td>${crs.CreditHours} hrs</td>
        <td>${instructor ? instructor.Name : 'Not Assigned'}</td>
        <td>${crs.Description}</td>
      </tr>
    `;
  }).join('');
}

// =========================================================================
// 4. نظام تسجيل الدخول والخروج (login.html & RBAC)
// =========================================================================
function initLoginPage() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const role = document.getElementById('login-role').value;
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const db = getDB();

    // التحقق حسب الصلاحية (Role-Based Access Control)
    if (role === 'Admin') {
      if (email === 'admin@csi.edu.eg') {
        localStorage.setItem(SESSION_KEY, JSON.stringify({
          role: 'Admin',
          name: 'System Administrator',
          email: 'admin@csi.edu.eg',
          id: 0
        }));
        window.location.href = 'dashboard.html';
      } else {
        showAlert('login-alert', 'Invalid Admin email! Try: admin@csi.edu.eg', 'danger');
      }
    } else if (role === 'Instructor') {
      const inst = db.Instructor.find(i => i.Email.toLowerCase() === email);
      if (inst) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({
          role: 'Instructor',
          name: inst.Name,
          email: inst.Email,
          id: inst.InstructorID
        }));
        window.location.href = 'dashboard.html';
      } else {
        showAlert('login-alert', 'Instructor email not found in database!', 'danger');
      }
    } else if (role === 'Student') {
      const stu = db.Student.find(s => s.Email.toLowerCase() === email);
      if (stu) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({
          role: 'Student',
          name: stu.Name,
          email: stu.Email,
          id: stu.StudentID
        }));
        window.location.href = 'dashboard.html';
      } else {
        showAlert('login-alert', 'Student email not found in database!', 'danger');
      }
    }
  });
}

// دالة الدخول السريع لتسهيل العرض في المناقشة بضغطة واحدة
function quickLogin(role) {
  document.getElementById('login-role').value = role;
  if (role === 'Admin') {
    document.getElementById('login-email').value = 'admin@csi.edu.eg';
  } else if (role === 'Instructor') {
    document.getElementById('login-email').value = 'marwa.elanany@csi.edu.eg';
  } else if (role === 'Student') {
    document.getElementById('login-email').value = 'george@csi.edu.eg';
  }
  document.getElementById('login-form').dispatchEvent(new Event('submit'));
}

// دالة تسجيل الخروج
function logout() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = 'login.html';
}

// =========================================================================
// 5. تشغيل لوحة التحكم (dashboard.html) وتوجيه كل مستخدم لشاشته
// =========================================================================
function initDashboardPage() {
  const welcomeName = document.getElementById('welcome-user-name');
  if (!welcomeName) return;

  // التأكد إن المستخدم عامل Login، ولو لأ يرجعه لصفحة الدخول
  const currentUser = JSON.parse(localStorage.getItem(SESSION_KEY));
  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  // عرض بيانات المستخدم في الهيدر
  welcomeName.textContent = `Welcome, ${currentUser.name}`;
  document.getElementById('welcome-user-details').textContent = `Email: ${currentUser.email} | ID: ${currentUser.id || 'ADMIN-01'}`;
  document.getElementById('user-role-badge').textContent = currentUser.role;

  // إظهار القسم الخاص بصلاحية المستخدم فقط
  if (currentUser.role === 'Admin') {
    document.getElementById('admin-section').style.display = 'block';
    document.getElementById('reset-db-btn').style.display = 'inline-block';
    initAdminWorkspace();
  } else if (currentUser.role === 'Instructor') {
    document.getElementById('instructor-section').style.display = 'block';
    initInstructorWorkspace(currentUser.id);
  } else if (currentUser.role === 'Student') {
    document.getElementById('student-section').style.display = 'block';
    initStudentWorkspace(currentUser.id);
  }
}

// دالة التنقل بين التبويبات في لوحة الأدمن
function switchTab(tabId, btnElement) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  btnElement.classList.add('active');
}

// =========================================================================
// 6. وظائف الأدمن (Admin CRUD Operations: FR-01, FR-02, FR-03)
// =========================================================================
function initAdminWorkspace() {
  renderAdminDropdowns();
  renderAdminTables();

  // 1. إضافة أو تعديل طالب (Student Table)
  document.getElementById('student-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const db = getDB();
    const editId = document.getElementById('edit-student-id').value;

    const studentData = {
      Name: document.getElementById('stu-name').value.trim(),
      Email: document.getElementById('stu-email').value.trim(),
      Phone: document.getElementById('stu-phone').value.trim(),
      Gender: document.getElementById('stu-gender').value,
      DateOfBirth: document.getElementById('stu-dob').value,
      DepartmentID: parseInt(document.getElementById('stu-dept').value)
    };

    if (editId) {
      // تعديل طالب موجود
      const index = db.Student.findIndex(s => s.StudentID === parseInt(editId));
      if (index !== -1) {
        db.Student[index] = { ...db.Student[index], ...studentData };
        showAlert('dashboard-alert', 'Student record updated successfully!');
      }
      document.getElementById('edit-student-id').value = '';
      document.getElementById('stu-submit-btn').textContent = 'Save Student';
    } else {
      // إضافة طالب جديد (Auto Increment ID)
      const newId = db.Student.length > 0 ? Math.max(...db.Student.map(s => s.StudentID)) + 1 : 254001;
      const today = new Date().toISOString().split('T')[0];
      db.Student.push({
        StudentID: newId,
        EnrollmentDate: today,
        ...studentData
      });
      showAlert('dashboard-alert', `New student added with ID: ${newId}`);
    }

    saveDB(db);
    this.reset();
    renderAdminDropdowns();
    renderAdminTables();
  });

  // 2. إضافة دكتور/معيد جديد (Instructor Table)
  document.getElementById('instructor-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const db = getDB();
    const newId = db.Instructor.length > 0 ? Math.max(...db.Instructor.map(i => i.InstructorID)) + 1 : 1;

    db.Instructor.push({
      InstructorID: newId,
      Name: document.getElementById('inst-name').value.trim(),
      Email: document.getElementById('inst-email').value.trim(),
      Phone: '01000000000',
      Specialization: document.getElementById('inst-spec').value.trim(),
      OfficeLocation: document.getElementById('inst-office').value.trim(),
      DepartmentID: parseInt(document.getElementById('inst-dept').value)
    });

    saveDB(db);
    this.reset();
    renderAdminDropdowns();
    renderAdminTables();
    showAlert('dashboard-alert', 'Instructor added successfully!');
  });

  // 3. إضافة مادة دراسية وتعيين دكتور لها (Course Table)
  document.getElementById('course-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const db = getDB();
    const newId = db.Course.length > 0 ? Math.max(...db.Course.map(c => c.CourseID)) + 1 : 101;

    db.Course.push({
      CourseID: newId,
      CourseCode: document.getElementById('crs-code').value.trim().toUpperCase(),
      Title: document.getElementById('crs-title').value.trim(),
      CreditHours: parseInt(document.getElementById('crs-hours').value),
      InstructorID: parseInt(document.getElementById('crs-instructor').value),
      Description: document.getElementById('crs-desc').value.trim()
    });

    saveDB(db);
    this.reset();
    renderAdminDropdowns();
    renderAdminTables();
    showAlert('dashboard-alert', 'Course created and assigned to instructor!');
  });

  // 4. تسجيل طالب في مادة (Student_Course Junction Table)
  document.getElementById('enroll-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const db = getDB();
    const studentId = parseInt(document.getElementById('enr-student').value);
    const courseId = parseInt(document.getElementById('enr-course').value);

    // منع تكرار تسجيل نفس الطالب في نفس المادة (Composite Primary Key Constraint)
    const exists = db.Student_Course.some(sc => sc.StudentID === studentId && sc.CourseID === courseId);
    if (exists) {
      alert('Primary Key Constraint: This student is already enrolled in this course!');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    db.Student_Course.push({
      StudentID: studentId,
      CourseID: courseId,
      EnrollmentDate: today,
      Status: 'Enrolled'
    });

    saveDB(db);
    renderAdminTables();
    showAlert('dashboard-alert', 'Student enrolled in course successfully!');
  });
}

// تعبئة القوائم المنسدلة (Foreign Keys) في نماذج الأدمن
function renderAdminDropdowns() {
  const db = getDB();

  const deptOptions = db.Department.map(d => `<option value="${d.DepartmentID}">${d.DepartmentName}</option>`).join('');
  document.getElementById('stu-dept').innerHTML = deptOptions;
  document.getElementById('inst-dept').innerHTML = deptOptions;

  document.getElementById('crs-instructor').innerHTML = db.Instructor.map(i =>
    `<option value="${i.InstructorID}">${i.Name}</option>`
  ).join('');

  document.getElementById('enr-student').innerHTML = db.Student.map(s =>
    `<option value="${s.StudentID}">${s.StudentID} - ${s.Name}</option>`
  ).join('');

  document.getElementById('enr-course').innerHTML = db.Course.map(c =>
    `<option value="${c.CourseID}">${c.CourseCode} - ${c.Title}</option>`
  ).join('');
}

// رسم الجداول الأربعة في لوحة الأدمن
function renderAdminTables() {
  const db = getDB();

  // جدول الطلاب
  document.getElementById('admin-students-tbody').innerHTML = db.Student.map(s => {
    const dept = db.Department.find(d => d.DepartmentID === s.DepartmentID);
    return `
      <tr>
        <td>${s.StudentID}</td>
        <td><strong>${s.Name}</strong></td>
        <td>${s.Email}</td>
        <td>${s.Phone}</td>
        <td>${s.Gender}</td>
        <td>${dept ? dept.DepartmentName : 'N/A'}</td>
        <td>${s.EnrollmentDate}</td>
        <td>
          <button class="btn btn-outline btn-sm" onclick="editStudent(${s.StudentID})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteStudent(${s.StudentID})">Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  // جدول الدكاترة
  document.getElementById('admin-instructors-tbody').innerHTML = db.Instructor.map(i => {
    const dept = db.Department.find(d => d.DepartmentID === i.DepartmentID);
    return `
      <tr>
        <td>${i.InstructorID}</td>
        <td><strong>${i.Name}</strong></td>
        <td>${i.Email}</td>
        <td>${i.Specialization}</td>
        <td>${i.OfficeLocation}</td>
        <td>${dept ? dept.DepartmentName : 'N/A'}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteInstructor(${i.InstructorID})">Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  // جدول المواد
  document.getElementById('admin-courses-tbody').innerHTML = db.Course.map(c => {
    const inst = db.Instructor.find(i => i.InstructorID === c.InstructorID);
    return `
      <tr>
        <td>${c.CourseID}</td>
        <td><strong>${c.CourseCode}</strong></td>
        <td>${c.Title}</td>
        <td>${c.CreditHours}</td>
        <td>${inst ? inst.Name : 'Unassigned'}</td>
        <td>${c.Description}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteCourse(${c.CourseID})">Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  // جدول التسجيلات (Student_Course)
  document.getElementById('admin-enrollments-tbody').innerHTML = db.Student_Course.map(sc => {
    const stu = db.Student.find(s => s.StudentID === sc.StudentID);
    const crs = db.Course.find(c => c.CourseID === sc.CourseID);
    return `
      <tr>
        <td>${stu ? `${stu.StudentID} - ${stu.Name}` : sc.StudentID}</td>
        <td>${crs ? `${crs.CourseCode} - ${crs.Title}` : sc.CourseID}</td>
        <td>${sc.EnrollmentDate}</td>
        <td><span class="badge badge-present">${sc.Status}</span></td>
      </tr>
    `;
  }).join('');
}

// تحميل بيانات طالب في الفورم لتعديلها
function editStudent(studentId) {
  const db = getDB();
  const stu = db.Student.find(s => s.StudentID === studentId);
  if (!stu) return;

  document.getElementById('edit-student-id').value = stu.StudentID;
  document.getElementById('stu-name').value = stu.Name;
  document.getElementById('stu-email').value = stu.Email;
  document.getElementById('stu-phone').value = stu.Phone;
  document.getElementById('stu-gender').value = stu.Gender;
  document.getElementById('stu-dob').value = stu.DateOfBirth;
  document.getElementById('stu-dept').value = stu.DepartmentID;
  document.getElementById('stu-submit-btn').textContent = 'Update Student';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// حذف طالب (مع تطبيق ON DELETE CASCADE على الدرجات والحضور والتسجيلات زي الـ DDL)
function deleteStudent(studentId) {
  if (!confirm('Delete this student? (Cascade will also remove their grades and attendance)')) return;
  const db = getDB();
  db.Student = db.Student.filter(s => s.StudentID !== studentId);
  db.Student_Course = db.Student_Course.filter(sc => sc.StudentID !== studentId);
  db.Attendance = db.Attendance.filter(a => a.StudentID !== studentId);
  db.Grade = db.Grade.filter(g => g.StudentID !== studentId);
  saveDB(db);
  renderAdminDropdowns();
  renderAdminTables();
  showAlert('dashboard-alert', 'Student and related records deleted (ON DELETE CASCADE).', 'danger');
}

function deleteInstructor(instructorId) {
  if (!confirm('Delete this instructor?')) return;
  const db = getDB();
  db.Instructor = db.Instructor.filter(i => i.InstructorID !== instructorId);
  // تطبيق ON DELETE SET NULL في جدول المواد زي الـ DDL
  db.Course.forEach(c => {
    if (c.InstructorID === instructorId) c.InstructorID = null;
  });
  saveDB(db);
  renderAdminDropdowns();
  renderAdminTables();
  showAlert('dashboard-alert', 'Instructor deleted (Course FK set to NULL).', 'danger');
}

function deleteCourse(courseId) {
  if (!confirm('Delete this course?')) return;
  const db = getDB();
  db.Course = db.Course.filter(c => c.CourseID !== courseId);
  db.Student_Course = db.Student_Course.filter(sc => sc.CourseID !== courseId);
  db.Attendance = db.Attendance.filter(a => a.CourseID !== courseId);
  db.Grade = db.Grade.filter(g => g.CourseID !== courseId);
  saveDB(db);
  renderAdminDropdowns();
  renderAdminTables();
  showAlert('dashboard-alert', 'Course deleted.', 'danger');
}

// =========================================================================
// 7. وظائف الدكتور / المعيد (Instructor Workspace: FR-04, FR-05)
// =========================================================================
function initInstructorWorkspace(instructorId) {
  const db = getDB();
  // ضبط تاريخ اليوم تلقائياً في حقل الغياب
  document.getElementById('inst-att-date').value = new Date().toISOString().split('T')[0];

  // جلب المواد اللي بيدرسها الدكتور/المعيد ده فقط
  const myCourses = db.Course.filter(c => c.InstructorID === instructorId);
  const selectEl = document.getElementById('inst-course-select');

  if (myCourses.length === 0) {
    selectEl.innerHTML = '<option value="">No courses assigned to you yet</option>';
    return;
  }

  selectEl.innerHTML = myCourses.map(c =>
    `<option value="${c.CourseID}">${c.CourseCode} - ${c.Title}</option>`
  ).join('');

  renderInstructorCourseData();
}

// عرض طلاب المادة المختارة لرصد حضورهم ودرجاتهم
function renderInstructorCourseData() {
  const db = getDB();
  const courseId = parseInt(document.getElementById('inst-course-select').value);
  const tbody = document.getElementById('instructor-students-tbody');
  if (!courseId) {
    tbody.innerHTML = '';
    return;
  }

  // جلب الطلاب المسجلين في المادة دي من جدول Student_Course
  const enrollments = db.Student_Course.filter(sc => sc.CourseID === courseId);

  if (enrollments.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">No students enrolled in this course.</td></tr>';
    return;
  }

  tbody.innerHTML = enrollments.map(enr => {
    const stu = db.Student.find(s => s.StudentID === enr.StudentID);
    const grade = db.Grade.find(g => g.StudentID === enr.StudentID && g.CourseID === courseId) || {
      MidtermScore: 0,
      PracticalScore: 0,
      FinalScore: 0,
      TotalGrade: 0
    };

    return `
      <tr>
        <td>${stu.StudentID}</td>
        <td><strong>${stu.Name}</strong></td>
        <td>
          <select id="att-${stu.StudentID}" class="form-control" style="padding: 5px;">
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Excused">Excused</option>
          </select>
        </td>
        <td><input type="number" id="mid-${stu.StudentID}" class="form-control" style="width: 70px; padding: 5px;" min="0" max="30" value="${grade.MidtermScore}"></td>
        <td><input type="number" id="prac-${stu.StudentID}" class="form-control" style="width: 70px; padding: 5px;" min="0" max="20" value="${grade.PracticalScore}"></td>
        <td><input type="number" id="fin-${stu.StudentID}" class="form-control" style="width: 70px; padding: 5px;" min="0" max="50" value="${grade.FinalScore}"></td>
        <td><strong id="tot-${stu.StudentID}">${grade.TotalGrade}</strong> / 100</td>
        <td>
          <button class="btn btn-success btn-sm" onclick="saveStudentRecord(${stu.StudentID}, ${courseId})">Save</button>
        </td>
      </tr>
    `;
  }).join('');
}

// حفظ الغياب والدرجات لطالب محدد
function saveStudentRecord(studentId, courseId) {
  const db = getDB();
  const attDate = document.getElementById('inst-att-date').value;
  const attStatus = document.getElementById(`att-${studentId}`).value;

  const mid = parseFloat(document.getElementById(`mid-${studentId}`).value) || 0;
  const prac = parseFloat(document.getElementById(`prac-${studentId}`).value) || 0;
  const fin = parseFloat(document.getElementById(`fin-${studentId}`).value) || 0;
  // حساب المجموع تلقائياً (Generated Column Simulation)
  const total = mid + prac + fin;

  // 1. تسجيل أو تحديث الحضور في جدول Attendance
  const existingAttIndex = db.Attendance.findIndex(
    a => a.StudentID === studentId && a.CourseID === courseId && a.Date === attDate
  );
  if (existingAttIndex !== -1) {
    db.Attendance[existingAttIndex].Status = attStatus;
  } else {
    const newAttId = db.Attendance.length > 0 ? Math.max(...db.Attendance.map(a => a.AttendanceID)) + 1 : 1;
    db.Attendance.push({
      AttendanceID: newAttId,
      StudentID: studentId,
      CourseID: courseId,
      Date: attDate,
      Status: attStatus
    });
  }

  // 2. تسجيل أو تحديث الدرجات في جدول Grade
  const existingGradeIndex = db.Grade.findIndex(
    g => g.StudentID === studentId && g.CourseID === courseId
  );
  if (existingGradeIndex !== -1) {
    db.Grade[existingGradeIndex].MidtermScore = mid;
    db.Grade[existingGradeIndex].PracticalScore = prac;
    db.Grade[existingGradeIndex].FinalScore = fin;
    db.Grade[existingGradeIndex].TotalGrade = total;
  } else {
    const newGradeId = db.Grade.length > 0 ? Math.max(...db.Grade.map(g => g.GradeID)) + 1 : 1;
    db.Grade.push({
      GradeID: newGradeId,
      StudentID: studentId,
      CourseID: courseId,
      MidtermScore: mid,
      PracticalScore: prac,
      FinalScore: fin,
      TotalGrade: total
    });
  }

  saveDB(db);
  document.getElementById(`tot-${studentId}`).textContent = total;
  showAlert('dashboard-alert', `Attendance & Grades saved for Student #${studentId} (Total: ${total}/100)`);
}

// =========================================================================
// 8. وظائف الطالب (Student Workspace: FR-06, FR-07)
// =========================================================================
function initStudentWorkspace(studentId) {
  const db = getDB();

  // 1. جلب المواد المسجل فيها الطالب
  const myEnrollments = db.Student_Course.filter(sc => sc.StudentID === studentId);
  document.getElementById('stu-enrolled-count').textContent = myEnrollments.length;

  // 2. عرض درجات الطالب وحساب المتوسط العام
  let totalSum = 0;
  let gradedCoursesCount = 0;

  const gradesTbody = document.getElementById('student-grades-tbody');
  gradesTbody.innerHTML = myEnrollments.map(enr => {
    const crs = db.Course.find(c => c.CourseID === enr.CourseID);
    const grade = db.Grade.find(g => g.StudentID === studentId && g.CourseID === enr.CourseID);

    if (grade) {
      totalSum += grade.TotalGrade;
      gradedCoursesCount++;
    }

    return `
      <tr>
        <td><strong>${crs.CourseCode}</strong></td>
        <td>${crs.Title}</td>
        <td>${crs.CreditHours} hrs</td>
        <td>${grade ? grade.MidtermScore : '-'} / 30</td>
        <td>${grade ? grade.PracticalScore : '-'} / 20</td>
        <td>${grade ? grade.FinalScore : '-'} / 50</td>
        <td><strong>${grade ? grade.TotalGrade + ' / 100' : 'Pending'}</strong></td>
      </tr>
    `;
  }).join('');

  const avg = gradedCoursesCount > 0 ? (totalSum / gradedCoursesCount).toFixed(1) : 0;
  document.getElementById('stu-avg-grade').textContent = `${avg}%`;

  // 3. عرض سجل حضور وغياب الطالب وحساب نسبة الحضور
  const myAttendance = db.Attendance.filter(a => a.StudentID === studentId);
  const presentCount = myAttendance.filter(a => a.Status === 'Present').length;
  const attRate = myAttendance.length > 0 ? Math.round((presentCount / myAttendance.length) * 100) : 100;
  document.getElementById('stu-att-rate').textContent = `${attRate}%`;

  const attTbody = document.getElementById('student-attendance-tbody');
  if (myAttendance.length === 0) {
    attTbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No attendance records logged yet.</td></tr>';
  } else {
    attTbody.innerHTML = myAttendance.map(att => {
      const crs = db.Course.find(c => c.CourseID === att.CourseID);
      const badgeClass = att.Status === 'Present' ? 'badge-present' : (att.Status === 'Absent' ? 'badge-absent' : 'badge-excused');
      return `
        <tr>
          <td>${att.Date}</td>
          <td><strong>${crs ? crs.CourseCode : att.CourseID}</strong></td>
          <td>${crs ? crs.Title : 'Course'}</td>
          <td><span class="badge ${badgeClass}">${att.Status}</span></td>
        </tr>
      `;
    }).join('');
  }
}

// =========================================================================
// 9. نقطة البداية عند تحميل أي صفحة (Auto-Initialize)
// =========================================================================
document.addEventListener('DOMContentLoaded', function () {
  initHomePage();
  initLoginPage();
  initDashboardPage();
});