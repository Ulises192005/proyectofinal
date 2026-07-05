package config

import (
	"fmt"
	"log"
	"servicio-reservas/models" // 🔄 Apuntando al nombre de tu módulo local

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
	// Revisa el host, user, password y dbname según tu archivo docker-compose.yml o init.sql
	dsn := "host=localhost user=postgres password=postgres dbname=transyavirac port=5432 sslmode=disable"
	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})

	if err != nil {
		log.Fatal("❌ Error al conectar a la base de datos de Reservas:", err)
	}

	// Migración automática de la tabla de reservas
	err = database.AutoMigrate(&models.Reserva{})
	if err != nil {
		log.Println("❌ Error al realizar la migración:", err)
	}

	fmt.Println("🚀 Conexión exitosa a PostgreSQL (Microservicio Reservas)")
	DB = database
}
