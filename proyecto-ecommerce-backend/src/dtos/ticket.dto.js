// src/dtos/ticket.dto.js
export default class TicketDTO {
  constructor(ticket) {
    this.id = ticket._id;
    this.code = ticket.code;
    this.purchase_datetime = ticket.purchase_datetime;
    this.amount = ticket.amount;
    this.purchaser = ticket.purchaser; // podés incluir solo email o id
    // Nunca incluimos datos sensibles
  }
}
