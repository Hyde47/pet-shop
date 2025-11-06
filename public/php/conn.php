<?php
    $server = "localhost";
    $username = "root";
    $password = "";
    $database = "db_pet_shop";

    try {
        $pdo = new PDO("mysql:host=$server;dbname=$database", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        echo "Connected successfully.";

        $sql = 
        "SELECT  t_animal.*, t_species.`name` AS species
        FROM t_animal
        INNER JOIN t_breed_species
        ON t_animal.breed_id = t_breed_species.breed_id
        INNER JOIN t_species
        ON t_breed_species.species_id = t_species.species_id;";

        $stmt = $pdo->prepare($sql);
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

        foreach ($results as $row) {
            $sex = $row['sex'] === 'f' ? 'Female' : 'male';
            echo  
                "ID: " . htmlspecialchars($row['animal_id']) . 
                " | Name: " . htmlspecialchars($row['name']) .
                " | Species: " . htmlspecialchars($row['species']) .
                " | Sex: " . htmlspecialchars($sex) . "<br>";
    }


    } catch (PDOException $e) {
        echo "Failed connectiong to the database: " . $e->getMessage();
    }