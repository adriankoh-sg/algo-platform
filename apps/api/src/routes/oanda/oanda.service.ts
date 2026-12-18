/**
 * Services own application/domain behavior and external integrations:
 *  - Calls OANDA
 *  - Validates or transforms broker responses
 *  - Implements account/pricing/trading rules
 *  - Coordinates repositories or external services
 *  - Does not read Elysia set, params, or query objects
 */

export const OandaService = {
  async listAccounts() {
    const apiUrl = process.env.OANDA_API_URL;
    const apiKey = process.env.OANDA_API_KEY;

    if (!apiUrl || !apiKey) {
      throw new Error('OANDA configuration is missing');
    }

    const response = await fetch(`${apiUrl}/v3/accounts`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Accept-Datetime-Format': 'RFC3339',
      },
    });

    if (!response.ok) {
      throw new Error(`OANDA returned ${response.status}`);
    }

    return response.json();
  },
};
