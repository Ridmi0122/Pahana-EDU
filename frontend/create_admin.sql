-- Create admin user and roles in pahanabillingdb database

USE pahanabillingdb;

-- 1. Create roles if they don't exist
INSERT IGNORE INTO roles (name) VALUES ('ROLE_ADMIN');
INSERT IGNORE INTO roles (name) VALUES ('ROLE_USER');

-- 2. Create admin user with BCrypt password for 'admin123'
INSERT INTO users (username, password, full_name, email, phone, created_at, updated_at) 
VALUES (
    'admin',
    '$2a$10$eImiTXuWVxfM37uY4JANjOEXEbFxTKxVHaXK5s4iD7yO2X9/4kkC.',
    'Administrator',
    'admin@example.com',
    '1234567890',
    NOW(),
    NOW()
);

-- 3. Assign admin role to the admin user
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u, roles r
WHERE u.username = 'admin' AND r.name = 'ROLE_ADMIN';

-- 4. Verify the admin user was created
SELECT 
    u.id,
    u.username,
    u.password,
    u.full_name,
    u.email,
    r.name as role_name
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
WHERE u.username = 'admin';
