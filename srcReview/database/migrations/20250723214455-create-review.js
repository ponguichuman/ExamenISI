module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Reviews', {
      id: {
        // TO-DO: It lacks the properties of this field
        allowNull: false, 
        autoIncrement:true,
        primaryKey: true,
        type: Sequelize.INTEGER
      }, 
      stars: {
        allowNull:false, 
        type: Sequelize.INTEGER
      }, 
      body: {
        allowNull: false, 
        type: Sequelize.TEXT
      }, 
      restarurantId: {
        allowNull: false, 
        type: Sequelize.INTEGER,
        references: {
          model: 'Restaurants', 
          key:'id'
        },
        onUpdate: 'CASCADE', 
        onDelete: 'CASCADE', 
      },
      customerId: {
        allowNull: false, 
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      }, 
      createdAt: {
        allowNull: false, 
        type: Sequelize.DATE,
        defaultValue: new Date()
      }, 
      updatedAt: {
        allowNull: false, 
        type: Sequelize.DATE,
        defaultValue: new Date()
      }
    })
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Reviews')
  }
}