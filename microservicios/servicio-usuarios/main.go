package main

import (
	"database/sql"
	"fmt"
	"log"

	"github.com/gin-gonic/gin"
	_ "github.com/lib/pq" // Driver de PostgreSQL
)

// Variable global para la base de datos
var db *sql.DB

func main() {
	var err error
	// 🔑 CONEXIÓN REAL A POSTGRES (Apunta directamente a tu base 'gestion_tickets')
	// Si la contraseña de la laptop del instituto no es 'postgres', cámbiala aquí abajo.
	dsn := "host=localhost port=5432 user=postgres password=postgres dbname=gestion_tickets sslmode=disable"
	db, err = sql.Open("postgres", dsn)
	if err != nil {
		log.Fatalf("Error al abrir la base de datos: %v", err)
	}

	// Verificar si la conexión es exitosa
	err = db.Ping()
	if err != nil {
		log.Fatalf("No se pudo conectar a la base de datos: %v", err)
	}
	fmt.Println("¡Conectado exitosamente a la base de datos 'gestion_tickets'!")

	r := gin.Default()

	// 🚀 Habilitamos los permisos CORS para conectar el frontend de React
	r.Use(CORSMiddleware())

	// 🚌 RUTAS REALES ACTIVADAS
	r.POST("/api/usuarios/registro", RegistrarUsuario)
	r.POST("/api/usuarios/login", LoginUsuario)

	r.Run(":3001")
}

// Estructura para recibir los datos exactos del formulario de React
type Usuario struct {
	Cedula    string `json:"cedula"`
	Nombres   string `json:"nombres"`
	Apellidos string `json:"apellidos"`
	Celular   string `json:"celular"`
	Correo    string `json:"correo"`
	Password  string `json:"password"`
	Rol       string `json:"rol"`
}

// 💾 CONTROLADOR REAL PARA REGISTRAR EN LA BASE DE DATOS
func RegistrarUsuario(c *gin.Context) {
	var nuevoUsuario Usuario

	// Leer los datos que vienen del formulario de React
	if err := c.ShouldBindJSON(&nuevoUsuario); err != nil {
		c.JSON(400, gin.H{"error": "Datos inválidos"})
		return
	}

	// Insertar el nuevo usuario directamente en la tabla 'usuarios' de gestion_tickets
	query := `INSERT INTO usuarios (cedula, nombres, apellidos, celular, correo, password, rol) 
	          VALUES ($1, $2, $3, $4, $5, $6, $7)`

	_, err := db.Exec(query, nuevoUsuario.Cedula, nuevoUsuario.Nombres, nuevoUsuario.Apellidos, nuevoUsuario.Celular, nuevoUsuario.Correo, nuevoUsuario.Password, nuevoUsuario.Rol)

	if err != nil {
		// Si la cédula o el correo ya existen, Postgres rebotará un error
		c.JSON(500, gin.H{"error": fmt.Sprintf("Error al guardar en la base de datos: %v", err)})
		return
	}

	// Respuesta exitosa real
	c.JSON(200, gin.H{
		"message": "Usuario registrado exitosamente en la base de datos",
	})
}

// 🔑 CONTROLADOR PARA LOGIN (Busca y valida en la base de datos)
func LoginUsuario(c *gin.Context) {
	var credenciales struct {
		Correo   string `json:"correo"`
		Password string `json:"password"`
	}

	if err := c.ShouldBindJSON(&credenciales); err != nil {
		c.JSON(400, gin.H{"error": "Datos inválidos"})
		return
	}

	var usuarioEncontrado Usuario
	query := `SELECT cedula, nombres, apellidos, rol FROM usuarios WHERE correo = $1 AND password = $2`

	err := db.QueryRow(query, credenciales.Correo, credenciales.Password).Scan(
		&usuarioEncontrado.Cedula,
		&usuarioEncontrado.Nombres,
		&usuarioEncontrado.Apellidos,
		&usuarioEncontrado.Rol,
	)

	if err != nil {
		c.JSON(401, gin.H{"error": "Correo o contraseña incorrectos"})
		return
	}

	c.JSON(200, gin.H{
		"message": "Login correcto",
		"usuario": usuarioEncontrado,
	})
}

// Middleware para habilitar CORS
func CORSMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(200)
			return
		}

		c.Next()
	}
}
