
module.exports = (sequelize, DataTypes) => {
    const Lesson = sequelize.define('Lesson', {
        IdLesson: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        IdCourse: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        IdTeacher: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        Topic: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        LessonDateTime: {
            type: DataTypes.DATE,
            allowNull: false
        },
        DurationMin: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1
            }
        },
        Place: {
            type: DataTypes.STRING(40),
            allowNull: true
        }
    }, {
        tableName: 'Lesson',
        timestamps: false
    });

    return Lesson;
};
