import { type APIRequestContext, expect } from '@playwright/test'

export type DraftShipment = {
  receiverName: string
}

export class ShipmentClient {
  static async createDraft(request: APIRequestContext, receiver: DraftShipment) {
    const response = await request.post('/api/shipments/draft', {
      data: {
        from: {
          name: 'Ahmad Khalil',
          phone: '0791234567',
          country: 'Jordan',
          city: 'Amman',
          street: 'King Abdullah II Street',
          postalCode: '11110',
        },
        to: {
          name: receiver.receiverName,
          phone: '0799876543',
          country: 'Jordan',
          city: 'Amman',
          street: 'Queen Rania Street',
          postalCode: '11118',
        },
        package: { weight: 2, length: 20, width: 15, height: 10 },
        service: {
          type: 'domestic_standard',
          shipmentType: 'Domestic',
          pickupMethod: 'home',
        },
        additional: {
          signature: true,
          liquid: false,
          insurance: false,
          packaging: false,
        },
        rates: { base: 0, total: 0 },
      },
    })

    await expect(response).toBeOK()
    return response.json()
  }
}
