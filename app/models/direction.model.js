
module.exports = (sequelize, DataTypes) => {
    const Direction = sequelize.define('Direction', {
        IdDirection: {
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
        tableName: 'Direction',
        timestamps: false
    });

    return Direction;
};
