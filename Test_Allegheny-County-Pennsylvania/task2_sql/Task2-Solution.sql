-- Task 2 SQL Solution
-- SQL Server / T-SQL

/* 1. Return all orders with:
      - Customer Name
      - Order Date
      - Total Order Amount
*/
SELECT
    o.OrderID,
    c.Name AS CustomerName,
    o.OrderDate,
    CAST(SUM(oi.Quantity * p.Price) AS DECIMAL(18, 2)) AS TotalOrderAmount
FROM dbo.Orders AS o
INNER JOIN dbo.Customers AS c
    ON c.CustomerID = o.CustomerID
INNER JOIN dbo.OrderItems AS oi
    ON oi.OrderID = o.OrderID
INNER JOIN dbo.Products AS p
    ON p.ProductID = oi.ProductID
GROUP BY
    o.OrderID,
    c.Name,
    o.OrderDate
ORDER BY
    o.OrderDate;


/* 2. Return each customer's total spending.
      LEFT JOIN keeps customers who have not ordered.
*/
SELECT
    c.CustomerID,
    c.Name AS CustomerName,
    CAST(COALESCE(SUM(oi.Quantity * p.Price), 0) AS DECIMAL(18, 2))
        AS TotalSpending
FROM dbo.Customers AS c
LEFT JOIN dbo.Orders AS o
    ON o.CustomerID = c.CustomerID
LEFT JOIN dbo.OrderItems AS oi
    ON oi.OrderID = o.OrderID
LEFT JOIN dbo.Products AS p
    ON p.ProductID = oi.ProductID
GROUP BY
    c.CustomerID,
    c.Name
ORDER BY
    TotalSpending DESC;


/* 3. Find customers who have never placed an order. */
SELECT
    c.CustomerID,
    c.Name AS CustomerName
FROM dbo.Customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.Orders AS o
    WHERE o.CustomerID = c.CustomerID
);


/* 4. Return the top-selling product by total revenue.
      TOP (1) WITH TIES returns all products tied for first place.
*/
SELECT TOP (1) WITH TIES
    p.ProductID,
    p.Name AS ProductName,
    SUM(oi.Quantity) AS TotalQuantitySold,
    CAST(SUM(oi.Quantity * p.Price) AS DECIMAL(18, 2)) AS TotalRevenue
FROM dbo.Products AS p
INNER JOIN dbo.OrderItems AS oi
    ON oi.ProductID = p.ProductID
GROUP BY
    p.ProductID,
    p.Name
ORDER BY
    TotalRevenue DESC;
