package routes

import (
	"servicio-usuarios/controllers"

	"github.com/gin-gonic/gin"
)

// ConfigurarRutas recibe el motor de Gin y define los endpoints del sistema
func ConfigurarRutas(r *gin.Engine) {
	
	// Creamos un grupo para que todas las rutas empiecen con /api
	api := r.Group("/api")
	{
		// Ruta POST para registrar: http://localhost:3001/api/register
		api.POST("/register", controllers.RegistrarUsuario)
	}
}