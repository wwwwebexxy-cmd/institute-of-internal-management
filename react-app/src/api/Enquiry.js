export const enquiryService = {
  /**
   * Submit contact enquiry
   * @param {Object} payload
   * @returns {Promise}
   */
  submitEnquiry: async (payload) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://staging-api.raihsuite.com/v1';
    const tenantId = import.meta.env.VITE_API_TENANT_ID || '6';

    const body = {
      ...payload,
      tenant: payload.tenant ?? tenantId
    };

    const response = await fetch(`${baseUrl}/crm/enquiries/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch (e) {
        errorData = await response.text().catch(() => '');
      }
      const error = new Error(`HTTP error ${response.status}`);
      error.response = { data: errorData };
      throw error;
    }

    let data;
    try {
      data = await response.json();
    } catch (e) {
      data = null;
    }
    return { data };
  }
};