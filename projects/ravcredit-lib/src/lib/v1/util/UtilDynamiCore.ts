import {UntypedFormControl, Validators} from "@angular/forms";
import {
  cIDCCustomer, IDCAccount, IDCClient, IDCCredit, IDCCreditConfig, IDCCreditProperties,
  IDCNewReference, IDCPayment,
  IDCRefCustInfo,
  IDCRefItems,
  IDCRefPymtMethod,
  oClientBase,
  oContract,
  partialIDCData
} from 'ravcredit-core';

/**
 * Common Factory Dynamic
 * */
export class FactoryDynamiCore {

  public static CreateReferenceBody(
    client: oClientBase,
    contract: oContract,
    dateTime?: number
  ): IDCNewReference | null {

    const customerInfo: IDCRefCustInfo = {
      name: client.name,
      email: client.email,
      phone: client.phone,
    }

    const customerItems: IDCRefItems = {
      name: "Referencia Oxxo",
      unit_price: contract.financial.weeklyPayment,
      quantity: 1
    }

    const paymentMethod: IDCRefPymtMethod = {
      type: "oxxo_cash"
    }

    if (!client.dynamic_account) return null

    const body: IDCNewReference = {
      id: client.id,
      data: {
        account: Number(client.dynamic_account),
        operation: 98,
        customer_info: customerInfo,
        items: customerItems,
        payment_method: paymentMethod
      }
    }

    if (dateTime != undefined) body.date = dateTime

    return body
  }

  public static CreateEmptyCustomer(): partialIDCData {
    return cIDCCustomer
  }

  public static CreateCustomerFromOClient(client: oClientBase, contract: oContract): partialIDCData {
    const o: partialIDCData = cIDCCustomer

    o.pii.email = client.email
    o.pii.name = client.name
    o.pii.curp = client.curp
    o.pii.phone = client.phone
    o.pii.amount = String(contract.financial.total)
    o.pii.financed = String(contract.financial.financed)
    o.pii.amount_by_period = String(contract.financial.weeklyPayment)

    o.pii.zipcode = contract.address.zip
    o.pii.street = contract.address.street
    o.pii.city = contract.address.city
    o.pii.state = contract.address.state
    o.pii.colony = contract.address.neighbor
    o.pii.num_ext = contract.address.ext

    return o
  }

  public static CreateDynamicCredit(
    client: oClientBase,
    contract: oContract,
    clientDynamic: IDCClient,
  ): Partial<IDCCredit> | null {
    const properties: IDCCreditProperties = {
      start_date: "",
      principal_disbursed: 0,
      expected_disbursed: 0,
      amount_commission_opening: 0
    }

    const config: IDCCreditConfig = {
      contract: `FP-${client.name}`,
      credit_type: "Arrendamiento",
      interest_rate: 528,
      installments: 0,
      periodicity: "WEEK",
      interest_base: "ACT/ACT",
      commission_opening: 40,
      financed_amount: contract.financial.financed,
      interest_arrears: 0
    }

    if (!client.dynamic_account) return null

    return {
      id: Number(client.dynamic_account),
      group: clientDynamic.group,
      company: clientDynamic.company,
      client: clientDynamic.id,
      created_at: "",
      currency: "484",
      status: "pending",
      properties: properties,
      product: 1756,
      enabled: "1",
      config: config,
      amount: 0,
      type: "liabilities",
      identifier: null,
      start_at: null
    }
  }

  public static CreatePayment(
    contract: oContract,
    clientDynamic: IDCAccount,
  ): IDCPayment {
    return {
      account: String(clientDynamic.id),
      amount: contract.financial.weeklyPayment,
      date: "",
      dst_account: String(clientDynamic.id),
      external_id: "",
      extras: {},
      operation: 98,
      reference: ""
    }
  }

  public static getNextDateTime(): string {
    const now = new Date();
    const nextDateTime = new Date(now.getTime() + 1000); // Add 1 second as an example

    const year = nextDateTime.getFullYear();
    const month = String(nextDateTime.getMonth() + 1).padStart(2, '0');
    const day = String(nextDateTime.getDate()).padStart(2, '0');
    const hours = String(nextDateTime.getHours()).padStart(2, '0');
    const minutes = String(nextDateTime.getMinutes()).padStart(2, '0');
    const seconds = String(nextDateTime.getSeconds()).padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
  }

  public static getIsoDate(): string {
    const now = new Date();
    return now.toISOString();
  }

  public static FormPayment(
    contract: oContract,
    account: IDCAccount) {

    let data = FactoryDynamiCore.CreatePayment(contract, account)

    return {
      amount: new UntypedFormControl(data.amount, [Validators.required, Validators.min(0)]),
    }
  }
}
