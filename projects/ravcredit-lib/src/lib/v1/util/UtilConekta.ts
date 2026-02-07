import {
  eOrderType,
  oClient,
  oClientBase,
  oConektaNewOrder, oConektaNewOrderAntifraudInfo, oConektaNewOrderCharge,
  oConektaNewOrderCustomerInfo, oConektaNewOrderLineItem,
  oConektaNewOrderPymMethod, oConektaOrderCreate, oConektaOrderSpei,
  oContract
} from 'ravcredit-core';

export class FactoryConekta {
  public static createOrder(
    client: oClientBase,
    contract: oContract,
    dateTime?: number
  ): oConektaNewOrder {

    if (client.conekta_id == undefined) return {
      data: {
        charges: [],
        currency: "",
        customer_info: {customer_id: ""},
        line_items: []
      },
      id: ""
    }

    const customer_info: oConektaNewOrderCustomerInfo = {
      customer_id: client.conekta_id
    }
    const week = ((3600 * 24) * 30) * 1000
    let next = new Date().getTime() + week
    next = Math.floor(next / 1000)

    const method: oConektaNewOrderPymMethod = {
      type: "cash",
      expires_at: next,
    }
    const charge: oConektaNewOrderCharge = {
      amount: contract.financial.weeklyPayment * 100,
      payment_method: method
    }
    const charges = [charge]

    const antifraud_info: oConektaNewOrderAntifraudInfo = {
      newKey: "Key"
    }

    const lineItem: oConektaNewOrderLineItem = {
      antifraud_info: antifraud_info,
      name: `Referencia credito ${client.name}`,
      quantity: 1,
      unit_price: contract.financial.weeklyPayment * 100,
    }

    const lineItems: oConektaNewOrderLineItem[] = [lineItem]

    const orderData: oConektaOrderCreate = {
      customer_info: customer_info,
      charges: charges,
      currency: "MXN",
      line_items: lineItems
    }

    const order: oConektaNewOrder = {
      data: orderData,
      id: client.id
    }

    if (dateTime != undefined) order.date = dateTime

    return order
  }

  public static _createOrder(
    client: oClient,
    contract: oContract,
    dateTime?: number,
    type?: string
  ): oConektaOrderCreate {

    console.log("CONEKTAID", client)

    if (client.conekta_id == undefined) return {
      charges: [], currency: '', customer_info: {}, line_items: []
    }

    let typeDef = "cash"

    const customer_info: oConektaNewOrderCustomerInfo = {}

    if (type == eOrderType.CONEKTA_SPEI) {
      typeDef = "spei"
      customer_info.name = client.name
      customer_info.email = client.email
      customer_info.phone = client.phone
    } else {
      customer_info.customer_id = client.conekta_id
    }

    const week = ((3600 * 24) * 30) * 1000
    let next = new Date().getTime() + week
    next = Math.floor(next / 1000)

    const method: oConektaNewOrderPymMethod = {
      type: typeDef,
      expires_at: next,
    }
    const charge: oConektaNewOrderCharge = {
      amount: contract.financial.weeklyPayment * 100,
      payment_method: method
    }
    const charges = [charge]

    const antifraud_info: oConektaNewOrderAntifraudInfo = {
      newKey: "Key"
    }

    const lineItem: oConektaNewOrderLineItem = {
      antifraud_info: antifraud_info,
      name: `Referencia credito ${client.name}`,
      quantity: 1,
      unit_price: contract.financial.weeklyPayment * 100,
    }

    const lineItems: oConektaNewOrderLineItem[] = [lineItem]

    const orderData: oConektaOrderCreate = {
      customer_info: customer_info,
      charges: charges,
      currency: "MXN",
      line_items: lineItems
    }

    return orderData
  }


  public static defineObject(
    client: oClient,
    type: eOrderType,
    order: oConektaOrderCreate,
    dateTime?: number
  ): oConektaNewOrder | oConektaOrderSpei {

    let o: oConektaNewOrder | oConektaOrderSpei
    if (type == eOrderType.CONEKTA_SPEI) {

      o = {
        data: order,
        client: client
      }
    } else {
      o = {
        data: order,
        id: client.id
      }
    }

    if (dateTime != undefined) o.date = dateTime

    return o
  }
}

// '
// {
//   "customer_info": {
//   "name": "DevTest",
//     "email": "test@femsa.com",
//     "phone": "5522997233"
// },
//   "currency": "MXN",
//   "line_items": [
//   {
//     "name": "Box of Cohiba S1s",
//     "quantity": 1,
//     "unit_price": 20000
//   }
// ]
// }
// '
