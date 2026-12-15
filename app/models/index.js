
const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME || 'courses_db',
    process.env.DB_USER || 'courses_user',
    process.env.DB_PASSWORD || 'Courses2026!',
    {
        host: process.env.DB_HOST || 'localhost',
port: Number(process.env.DB_PORT || 5433),
        dialect: 'postgres',
        logging: false
    }
);

const Direction = require('./direction.model')(sequelize, DataTypes);
const Teacher = require('./teacher.model')(sequelize, DataTypes);
const Course = require('./course.model')(sequelize, DataTypes);
const Student = require('./student.model')(sequelize, DataTypes);
const EnrollmentStatus = require('./enrollment-status.model')(sequelize, DataTypes);
const Enrollment = require('./enrollment.model')(sequelize, DataTypes);
const Lesson = require('./lesson.model')(sequelize, DataTypes);
const Attendance = require('./attendance.model')(sequelize, DataTypes);
const Payment = require('./payment.model')(sequelize, DataTypes);
const Grade = require('./grade.model')(sequelize, DataTypes);
const CourseMaterial = require('./course-material.model')(sequelize, DataTypes);

// Направления и курсы
Direction.hasMany(Course, { foreignKey: 'IdDirection' });
Course.belongsTo(Direction, { foreignKey: 'IdDirection' });

// Преподаватели и курсы
Teacher.hasMany(Course, { foreignKey: 'IdTeacher' });
Course.belongsTo(Teacher, { foreignKey: 'IdTeacher' });

// Преподаватели и занятия
Teacher.hasMany(Lesson, { foreignKey: 'IdTeacher' });
Lesson.belongsTo(Teacher, { foreignKey: 'IdTeacher' });

// Курсы и занятия
Course.hasMany(Lesson, { foreignKey: 'IdCourse' });
Lesson.belongsTo(Course, { foreignKey: 'IdCourse' });

// Слушатели и записи
Student.hasMany(Enrollment, { foreignKey: 'IdStudent' });
Enrollment.belongsTo(Student, { foreignKey: 'IdStudent' });

// Курсы и записи
Course.hasMany(Enrollment, { foreignKey: 'IdCourse' });
Enrollment.belongsTo(Course, { foreignKey: 'IdCourse' });

// Статусы и записи
EnrollmentStatus.hasMany(Enrollment, { foreignKey: 'IdStatus' });
Enrollment.belongsTo(EnrollmentStatus, { foreignKey: 'IdStatus' });

// Занятия и посещаемость
Lesson.hasMany(Attendance, { foreignKey: 'IdLesson' });
Attendance.belongsTo(Lesson, { foreignKey: 'IdLesson' });

// Записи и посещаемость
Enrollment.hasMany(Attendance, { foreignKey: 'IdEnrollment' });
Attendance.belongsTo(Enrollment, { foreignKey: 'IdEnrollment' });

// Записи и оплаты
Enrollment.hasMany(Payment, { foreignKey: 'IdEnrollment' });
Payment.belongsTo(Enrollment, { foreignKey: 'IdEnrollment' });

// Записи и оценки
Enrollment.hasMany(Grade, { foreignKey: 'IdEnrollment' });
Grade.belongsTo(Enrollment, { foreignKey: 'IdEnrollment' });

// Курсы и материалы
Course.hasMany(CourseMaterial, { foreignKey: 'IdCourse' });
CourseMaterial.belongsTo(Course, { foreignKey: 'IdCourse' });

module.exports = {
    sequelize,
    Direction,
    Teacher,
    Course,
    Student,
    EnrollmentStatus,
    Enrollment,
    Lesson,
    Attendance,
    Payment,
    Grade,
    CourseMaterial
};
