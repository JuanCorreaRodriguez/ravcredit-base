import {UntypedFormArray, UntypedFormControl, Validators} from "@angular/forms";
import {
  cAddress, cBusinessConfig,
  cBusinessInfo,
  cDaySchedule,
  oAddress, oBusinessConfig, oBusinessDeadlines,
  oBusinessInfo,
  oTmpBusinessConfig,
  oWeekSchedule
} from 'ravcredit-core';

export class FactoryBusiness {

  public static FormBusinessInfo(info?: oBusinessInfo) {
    let data = cBusinessInfo

    if (info) data = info

    if (!info?.address) data.address = cAddress

    return {
      name: new UntypedFormControl(data.name, Validators.required),
      email: new UntypedFormControl(data.email, [Validators.required, Validators.email]),
      desc: new UntypedFormControl(data.desc, [Validators.required, Validators.email]),
      street: new UntypedFormControl(data.address.street, Validators.required),
      neighbor: new UntypedFormControl(data.address.neighbor, Validators.required),
      cp: new UntypedFormControl(data.address.zip, Validators.required),
      ext: new UntypedFormControl(data.address.ext, Validators.required),
      int: new UntypedFormControl(data.address.int),
      city: new UntypedFormControl(data.address.city, Validators.required),
      state: new UntypedFormControl(data.address.state, Validators.required),
      phones: new UntypedFormControl(data.phones),
      mondayOpen: new UntypedFormControl(data.schedule?.monday.open),
      mondayClose: new UntypedFormControl(data.schedule?.monday.close),
      tuesdayOpen: new UntypedFormControl(data.schedule?.tuesday.open),
      tuesdayClose: new UntypedFormControl(data.schedule?.tuesday.close),
      wednesdayOpen: new UntypedFormControl(data.schedule?.wednesday.open),
      wednesdayClose: new UntypedFormControl(data.schedule?.wednesday.close),
      thursdayOpen: new UntypedFormControl(data.schedule?.thursday.open),
      thursdayClose: new UntypedFormControl(data.schedule?.thursday.close),
      fridayOpen: new UntypedFormControl(data.schedule?.friday.open),
      fridayClose: new UntypedFormControl(data.schedule?.friday.close),
      saturdayOpen: new UntypedFormControl(data.schedule?.saturday.open),
      saturdayClose: new UntypedFormControl(data.schedule?.saturday.close),
      sundayOpen: new UntypedFormControl(data.schedule?.sunday.open),
      sundayClose: new UntypedFormControl(data.schedule?.sunday.close),
    }

  }

  public static CreateBusinessInfoObj(data: oTmpBusinessConfig) {
    const address: oAddress = cAddress

    const schedule: oWeekSchedule = {
      monday: cDaySchedule,
      tuesday: cDaySchedule,
      wednesday: cDaySchedule,
      thursday: cDaySchedule,
      friday: cDaySchedule,
      saturday: cDaySchedule,
      sunday: cDaySchedule
    }

    if (data.street) address.street = data.street
    if (data.state) address.state = data.state
    if (data.neighbor) address.neighbor = data.neighbor
    if (data.city) address.city = data.city
    if (data.ext) address.ext = data.ext
    if (data.int) address.int = data.int
    if (data.cp) address.zip = data.cp

    if (data.mondayOpen) schedule.monday.open = Number(data.mondayOpen)
    if (data.mondayClose) schedule.monday.close = Number(data.mondayClose)

    if (data.tuesdayOpen) schedule.tuesday.open = Number(data.tuesdayOpen)
    if (data.tuesdayClose) schedule.tuesday.close = Number(data.tuesdayClose)

    if (data.wednesdayOpen) schedule.wednesday.open = Number(data.wednesdayOpen)
    if (data.wednesdayClose) schedule.wednesday.close = Number(data.wednesdayClose)

    if (data.thursdayOpen) schedule.thursday.open = Number(data.thursdayOpen)
    if (data.thursdayClose) schedule.thursday.close = Number(data.thursdayClose)

    if (data.fridayOpen) schedule.friday.open = Number(data.fridayOpen)
    if (data.fridayClose) schedule.friday.close = Number(data.fridayClose)

    if (data.saturdayOpen) schedule.saturday.open = Number(data.saturdayOpen)
    if (data.saturdayClose) schedule.saturday.close = Number(data.saturdayClose)

    if (data.sundayOpen) schedule.sunday.open = Number(data.sundayOpen)
    if (data.sundayClose) schedule.sunday.close = Number(data.sundayClose)

    const info: oBusinessInfo = {
      version: "v2024",
      name: data.name ? data.name : "",
      address: address,
      phones: data.phones ? data.phones : [],
      email: data.email ? data.email : "",
      schedule: schedule,
      desc: data.desc ? data.desc : ""
    }

    return info
  }

  public static FormDeadlineConfig(data: oBusinessDeadlines) {
    // if (!data) data = cBusinessDeadlines

    return {
      weeks: new UntypedFormControl(data.weeks),
      interest: new UntypedFormControl(data.interest),
    }
  }

  public static FormBusinessConfig(config?: oBusinessConfig) {
    let data = cBusinessConfig
    if (config) data = config

    return {
      downloadsClient: new UntypedFormControl(data.downloadsClient),
      passportPaymentReference: new UntypedFormControl(data.passportPaymentReference),
      conektaPaymentReference: new UntypedFormControl(data.conektaPaymentReference),
      conektaPaymentLink: new UntypedFormControl(data.conektaPaymentLink),
      dynamicPaymentReference: new UntypedFormControl(data.dynamicPaymentReference),
      deadlines: new UntypedFormArray([])
    }
  }

  public static testBusiness(message: string) {
    return `Message ${message}`
  }
}
