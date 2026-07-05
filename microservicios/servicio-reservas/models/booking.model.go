package models

import (
	"time"
)

type Reserva struct {
	ID         uint      `gorm:"primaryKey;autoIncrement" json:"id"`
	ViajeID    uint      `gorm:"not null" json:"viaje_id"`    // ID de la ruta o viaje
	PasajeroID string    `gorm:"not null" json:"pasajero_id"` // Cédula del pasajero
	Asiento    int       `gorm:"not null" json:"asiento"`
	Estado     string    `gorm:"type:varchar(20);default:'Reservado'" json:"estado"` // Reservado, Cancelado
	CreatedAt  time.Time `json:"created_at"`
}
