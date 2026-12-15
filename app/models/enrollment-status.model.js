
module.exports = (sequelize, DataTypes) => {
    const EnrollmentStatus = sequelize.define('EnrollmentStatus', {
        IdStatus: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        Name: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true
        },
        Description: {
            type: DataTypes.STRING(256),
            allowNull: true
        }
    }, {
        tableName: 'EnrollmentStatus',
        timestamps: false
    });

    return EnrollmentStatus;
};
