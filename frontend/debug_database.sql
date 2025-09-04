-- Debug queries to check database structure and data

-- 1. Check if you're in the right database
SELECT DATABASE();

-- 2. Show all tables in current database
SHOW TABLES;

-- 3. Check if users table exists and its structure
DESCRIBE users;

-- 4. Check if roles table exists
DESCRIBE roles;

-- 5. Check if user_roles table exists
DESCRIBE user_roles;

-- 6. Count total records in each table
SELECT 'users' as table_name, COUNT(*) as record_count FROM users
UNION ALL
SELECT 'roles' as table_name, COUNT(*) as record_count FROM roles
UNION ALL
SELECT 'user_roles' as table_name, COUNT(*) as record_count FROM user_roles;

-- 7. Show first 5 records from users table (if any exist)
SELECT * FROM users LIMIT 5;

-- 8. Show all roles
SELECT * FROM roles;

-- 9. Show all user-role mappings
SELECT * FROM user_roles;

-- 10. Check if tables are empty
SELECT 
    TABLE_NAME,
    TABLE_ROWS
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = 'pahana'
AND TABLE_NAME IN ('users', 'roles', 'user_roles');
