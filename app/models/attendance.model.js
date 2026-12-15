
module.exports = (sequelize, DataTypes) => {
    const Attendance = sequelize.define('Attendance', {
        IdLesson: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            references: {
                model: 'Lesson',
                key: 'IdLesson'
            }
        },
        IdEnrollment: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            references: {
                model: 'Enrollment',
                key: 'IdEnrollment'
            }
        },
        IsPresent: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        },
        Comment: {
            type: DataTypes.STRING(256),
            allowNull: true
        }
    }, {
        tableName: 'Attendance',
        timestamps: false
    });

    return Attendance;
};
