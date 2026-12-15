
module.exports = (sequelize, DataTypes) => {
    const CourseMaterial = sequelize.define('CourseMaterial', {
        IdMaterial: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        IdCourse: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        Name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        MaterialType: {
            type: DataTypes.STRING(40),
            allowNull: false
        },
        Link: {
            type: DataTypes.STRING(256),
            allowNull: false
        },
        AddDate: {
            type: DataTypes.DATE,
            allowNull: false
        }
    }, {
        tableName: 'CourseMaterial',
        timestamps: false
    });

    return CourseMaterial;
};
