-- ================================================================
-- UNLOCK ADMIN ACCOUNT
-- ================================================================
-- Run this script to unlock the admin account that was locked
-- due to too many failed login attempts
-- ================================================================

USE AFFW;
GO

-- Reset the lock and failed login attempts for admin user
UPDATE Users 
SET 
    LockedUntil = NULL,
    FailedLoginAttempts = 0
WHERE Username = 'admin' OR Email = 'admin@warriorplus.com';
GO

PRINT '✓ Admin account unlocked successfully!';
PRINT 'You can now login with:';
PRINT '  Username: admin';
PRINT '  Password: Admin@123';
GO
