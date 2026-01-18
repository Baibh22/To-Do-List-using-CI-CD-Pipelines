// MongoDB initialization script
db = db.getSiblingDB('jira-task-manager');

// Create application user
db.createUser({
  user: 'taskuser',
  pwd: 'taskpass',
  roles: [
    {
      role: 'readWrite',
      db: 'jira-task-manager'
    }
  ]
});

// Create indexes for better performance
db.users.createIndex({ email: 1 }, { unique: true });
db.tasks.createIndex({ userId: 1 });
db.tasks.createIndex({ status: 1 });
db.tasks.createIndex({ createdAt: -1 });

print('Database initialized successfully');