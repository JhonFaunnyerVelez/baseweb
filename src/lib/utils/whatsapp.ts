export function generateWhatsAppLink(
  phoneNumber: string,
  message: string = '¡Hola! Me gustaría obtener más información sobre Yalakú Lodge.'
): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodedMessage}`;
}

export function generateReservationMessage(
  roomName?: string,
  dates?: { start: string; end: string },
  guests?: number
): string {
  let message = '¡Hola! Me gustaría hacer una reservación en Yalakú Lodge.';
  
  if (roomName) {
    message += `\n\nHabitación: ${roomName}`;
  }
  
  if (dates) {
    message += `\nFecha de entrada: ${dates.start}`;
    message += `\nFecha de salida: ${dates.end}`;
  }
  
  if (guests) {
    message += `\nNúmero de personas: ${guests}`;
  }
  
  return message;
}
