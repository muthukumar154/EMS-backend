-- CreateTable
CREATE TABLE `Employee` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `emp_id` VARCHAR(191) NOT NULL,
    `department` VARCHAR(191) NOT NULL,
    `designation` VARCHAR(191) NULL,
    `project` VARCHAR(191) NULL,
    `type` ENUM('OFFICE', 'HOME_FROM_HOME') NOT NULL DEFAULT 'OFFICE',
    `status` ENUM('TEMPORARY', 'PERMANENT', 'INTERN') NOT NULL DEFAULT 'TEMPORARY',
    `profileImg` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Employee_emp_id_key`(`emp_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
