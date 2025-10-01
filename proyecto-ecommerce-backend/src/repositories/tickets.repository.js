import TicketModel from '../dao/models/ticket.model.js';

export default class TicketsRepository {
  constructor() {
    this.model = TicketModel;
  }

  async getAll() {
    return this.model.find().populate('purchaser').lean();
  }

  async getById(id) {
    return this.model.findById(id).populate('purchaser').lean();
  }

  async create(ticketData) {
    return this.model.create(ticketData);
  }

  async delete(id) {
    return this.model.findByIdAndDelete(id);
  }

  async getByCode(code) {
    return this.model.findOne({ code }).populate('purchaser').lean();
  }
}
