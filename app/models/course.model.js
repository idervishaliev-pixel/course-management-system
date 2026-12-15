
module.exports = (sequelize, DataTypes) => {
    const Course = sequelize.define('Course', {
        IdCourse: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        Name: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true
        },
        IdDirection: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        IdTeacher: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        Description: {
            type: DataTypes.STRING(256),
            allowNull: true
        },
        DurationHours: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1
            }
        },
        Price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0
            }
        },
        StartDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        EndDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        IsActive: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        }
    }, {
        tableName: 'Course',
        timestamps: false
    });

    return Course;
};
