import apiClient from './client';

export const crmService = {
  /**
   * Get captcha for enquiry form
   * @returns {Promise}
   */
  getCaptcha: () => {
    return apiClient.get(`/crm/enquiries/captcha/?_=${Date.now()}`);
  },

  /**
   * Submit an enquiry
   * @param {Object} payload 
   * @returns {Promise}
   */
  submitEnquiry: (payload) => {
    return apiClient.post('/crm/enquiries/', payload);
  }
};
