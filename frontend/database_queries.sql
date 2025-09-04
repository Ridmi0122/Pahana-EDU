-- SQL Queries to inspect all users and authentication data in pahana database

-- 1. View all users with their basic info
SELECT 
    id,
    username,
    password,
    full_name,
    email,
    phone,
    created_at
FROM users
ORDER BY id;

-- 2. View all users with their roles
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
ORDER BY u.id;

-- 3. View only admin users
SELECT 
    u.id,
    u.username,
    u.password,
    u.full_name,
    u.email,
    r.name as role_name
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
JOIN roles r ON ur.role_id = r.id
WHERE r.name IN ('ROLE_ADMIN', 'ADMIN')
ORDER BY u.id;

-- 4. View all available roles
SELECT * FROM roles;

-- 5. View all user-role assignments
SELECT 
    ur.user_id,
    ur.role_id,
    u.username,
    r.name as role_name
FROM user_roles ur
JOIN users u ON ur.user_id = u.id
JOIN roles r ON ur.role_id = r.id
ORDER BY u.username;

-- 6. Count users by role
SELECT 
    r.name as role_name,
    COUNT(ur.user_id) as user_count
FROM roles r
LEFT JOIN user_roles ur ON r.id = ur.role_id
GROUP BY r.id, r.name;

-- 7. Search for specific username (replace 'admin' with your username)
SELECT 
    u.*,
    r.name as role_name
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
WHERE u.username LIKE '%admin%'
ORDER BY u.id;

-- 8. View password hashes that start with $2a (BCrypt)
SELECT 
    username,
    password,
    CASE 
        WHEN password LIKE '$2a$%' THEN 'BCrypt Hash'
        WHEN password LIKE '$2b$%' THEN 'BCrypt Hash'
        ELSE 'Plain Text or Other'
    END as password_type
FROM users
ORDER BY username;
