
module.exports = (sequelize, DataTypes) => {
    const Enrollment = sequelize.define('Enrollment', {
        IdEnrollment: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        IdStudent: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        IdCourse: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        IdStatus: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        EnrollDate: {
            type: DataTypes.DATE,
            allowNull: false
        },
        TotalPrice: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0
            }
        }
    }, {
        tableName: 'Enrollment',
        timestamps: false
    });

    return Enrollment;
};
