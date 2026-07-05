package db

import (
	"database/sql"
	"fmt"
	"log"

	_ "github.com/lib/pq" // Driver oficial de PostgreSQL para Go
)

// DB es la variable global que usaremos en los controladores para hacer consultas
var DB *sql.DB

// ConectarDB inicializa y verifica la conexión a PostgreSQL
func ConectarDB() {
	// Datos exactos de tu contenedor de Docker
	host := "localhost"
	port := 5432
	user := "postgres"
	password := "1234"
	dbname := "postgres"

	// Formamos la cadena de conexión (DSN)
	dsn := fmt.Sprintf("host=%s port=%d user=%s password=%s dbname=%s sslmode=disable",
		host, port, user, password, dbname)

	var err error
	// Abrimos el canal de comunicación
	DB, err = sql.Open("postgres", dsn)
	if err != nil {
		log.Fatalf("❌ Error al abrir la base de datos: %v", err)
	}

	// Forzamos un 'Ping' para verificar que la base de datos realmente responda
	err = DB.Ping()
	if err != nil {
		log.Fatalf("❌ No se pudo conectar a la base de datos (Ping fallido): %v", err)
	}

	fmt.Println("🚀 --- Conexión exitosa a PostgreSQL (gestion_tickets) desde Golang ---")
}
