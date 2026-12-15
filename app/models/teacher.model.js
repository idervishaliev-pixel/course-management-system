
module.exports = (sequelize, DataTypes) => {
    const Teacher = sequelize.define('Teacher', {
        IdTeacher: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        LastName: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        FirstName: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        MiddleName: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        Email: {
            type: DataTypes.STRING(40),
            allowNull: false,
            unique: true
        },
        Phone: {
            type: DataTypes.STRING(40),
            allowNull: true
        },
        Specialization: {
            type: DataTypes.STRING(50),
            allowNull: true
        }
    }, {
        tableName: 'Teacher',
        timestamps: false
    });

    return Teacher;
};
