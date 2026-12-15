
module.exports = (sequelize, DataTypes) => {
    const Payment = sequelize.define('Payment', {
        IdPayment: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        IdEnrollment: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        Amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0.01
            }
        },
        PayDate: {
            type: DataTypes.DATE,
            allowNull: false
        },
        PayMethod: {
            type: DataTypes.STRING(40),
            allowNull: false
        },
        Status: {
            type: DataTypes.STRING(50),
            allowNull: false
        }
    }, {
        tableName: 'Payment',
        timestamps: false
    });

    return Payment;
};
