CREATE TABLE `menus` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(120) NOT NULL,
    `category` VARCHAR(30) NOT NULL,
    `price` DECIMAL(10, 2) NOT NULL,
    `spicyLevel` INTEGER NOT NULL,
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `menus` (`id`, `name`, `category`, `price`, `spicyLevel`) VALUES
(1, 'Pad Thai', 'noodle', 100.00, 3),
(2, 'Fried Rice', 'rice', 80.00, 2),
(3, 'Green Curry', 'rice', 120.00, 4),
(4, 'Tom Yum Soup', 'soup', 90.00, 5),
(5, 'Mango Sticky Rice', 'dessert', 70.00, 0),
(6, 'Thai Iced Tea', 'drink', 50.00, 0),
(7, 'Som Tum', 'rice', 60.00, 4),
(8, 'Massaman Curry', 'rice', 110.00, 2),
(9, 'Pad See Ew', 'noodle', 90.00, 3),
(10, 'Thai Spring Rolls', 'noodle', 70.00, 1);
