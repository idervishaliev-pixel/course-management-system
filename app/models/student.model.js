
module.exports = (sequelize, DataTypes) => {
    const Student = sequelize.define('Student', {
        IdStudent: {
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
        RegDate: {
            type: DataTypes.DATE,
            allowNull: false
        }
    }, {
        tableName: 'Student',
        timestamps: false
    });

    return Student;
};
