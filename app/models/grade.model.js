
module.exports = (sequelize, DataTypes) => {
    const Grade = sequelize.define('Grade', {
        IdGrade: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        IdEnrollment: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        GradeDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        WorkType: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        Value: {
            type: DataTypes.DECIMAL(5, 2),
            allowNull: false,
            validate: {
                min: 0,
                max: 100
            }
        },
        Comment: {
            type: DataTypes.STRING(256),
            allowNull: true
        }
    }, {
        tableName: 'Grade',
        timestamps: false
    });

    return Grade;
};
