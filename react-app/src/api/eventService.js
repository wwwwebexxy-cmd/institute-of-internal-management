import apiClient from './client';

export const eventService = {
  /**
   * Register a participant for an event
   * @param {Object} data - Participant data (first_name, email, phone, place, etc.)
   * @returns {Promise}
   */
  registerParticipant: (data) => {
    const payload = {
      event: import.meta.env.VITE_ILA_EVENT_ID || "019e1ade-bd49-7f65-8d1d-a4910573f3b8", // ILA event UUID
      tenant: import.meta.env.VITE_API_TENANT_ID || 9,
      ...data
    };
    return apiClient.post('/events/participants/', payload);
  },

  /**
   * Get event details (Example endpoint)
   * @param {string} eventId 
   * @returns {Promise}
   */
  getEventDetails: (eventId) => {
    return apiClient.get(`/events/${eventId}/`);
  }
};
