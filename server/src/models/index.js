const { sequelize } = require('../config/db');
const User = require('./User');
const Project = require('./Project');

// Define Associations
User.hasMany(Project, {
    foreignKey: 'ownerId',
    as: 'projects',
    onDelete: 'CASCADE',
});

Project.belongsTo(User, {
    foreignKey: 'ownerId',
    as: 'owner',
});

module.exports = {
    sequelize,
    User,
    Project,
};
