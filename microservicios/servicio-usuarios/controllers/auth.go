package controllers

import (
	"net/http"
	"servicio-usuarios/db"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

// UsuarioEstructura define qué datos esperamos recibir del formulario de React
type UsuarioEstructura struct {
	Nombre   string `json:"nombre" binding:"required"`
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
	Rol      string `json:"rol" binding:"required"` // Ej: 'pasajero', 'conductor'
}

// RegistrarUsuario procesa el formulario e inserta los datos en PostgreSQL
func RegistrarUsuario(c *gin.Context) {
	var input UsuarioEstructura

	// 1. Validar que el frontend mande los datos correctos y completos
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Todos los campos son obligatorios y el correo debe ser válido"})
		return
	}

	// 2. Encriptar la contraseña (nunca se guarda en texto plano)
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(input.Password), bcrypt.DefaultCost)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error interno al procesar la seguridad"})
		return
	}

	// 3. Insertar el registro en tu base de datos gestion_tickets
	query := `INSERT INTO usuarios (nombre, email, password, rol) VALUES ($1, $2, $3, $4)`
	_, err = db.DB.Exec(query, input.Nombre, input.Email, hashedPassword, input.Rol)
	
	if err != nil {
		// Por si intentan registrar un correo que ya existe
		c.JSON(http.StatusConflict, gin.H{"error": "Este correo electrónico ya se encuentra registrado"})
		return
	}

	// 4. Responderle al frontend que la operación fue un éxito
	c.JSON(http.StatusCreated, gin.H{"message": "¡Usuario registrado exitosamente con Golang!"})
}