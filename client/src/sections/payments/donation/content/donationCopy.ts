import type { DonationCopy, Lang } from "../types/donationTypes";

export const DONATION_COPY: Record<Lang, DonationCopy> = {
  en: {
    donationTitle: "Make a donation",

    amountLabel: "Donation amount",
    otherAmount: "Other",

    amountPlaceholder: "Enter amount",

    amountDecimalPlaces:
      "Please enter an amount with no more than 2 digits after the decimal, for example $25.50.",

    amountMinimum: "The minimum donation amount is $1.00 CAD.",

    detailsTitle: "Your details",

    emailLabel: "Email address",

    emailPlaceholder: "Enter your email address",

    firstNameLabel: "First name",

    firstNamePlaceholder: "Enter your first name",

    lastNameLabel: "Last name",

    lastNamePlaceholder: "Enter your last name",

    anonymousLabel: "Make my donation anonymous",

    messageTitle: "Message",

    messageLabel: "Add a message (optional)",

    messagePlaceholder: "Is there a program or event you’d like to support?",

    total: "Total",

    checkout: "Continue to payment",

    processing: "Preparing payment...",

    required: "Please complete the required information.",

    duplicateRequest: "This request is already being handled. No new payment was started. Please wait before trying again.",
    error: "We could not check your payment. Please try again shortly.",

    existingPaymentTitle: "You already have a payment in progress",

    existingPaymentDescription:
      "There is already a payment associated with your current session.",

    existingDonationDescription:
      "You currently have a donation payment in progress. You can continue that donation or cancel it and start again.",

    existingEventDescription:
      "You currently have an event registration payment in progress. Finish or cancel that registration before starting a new donation.",

    existingPaymentType: "Type",

    existingPaymentAmount: "Amount",

    existingPaymentEmail: "Email",

    existingPaymentInitiative: "Initiative",

    existingPaymentRegistrant: "Registrant",
    existingPaymentPayer: "Payer",
    existingPaymentMissingDetails: "Not provided",

    existingPaymentAttendees: "Attendees",

    donation: "Donation",

    eventRegistration: "Event registration",

    continueExisting: "Continue payment",

    cancelling: "Cancelling…",
    cancelExisting: "Cancel and start again",

    cancellingPayment: "Cancelling payment…",

    paymentTitle: "Complete your donation",

    paymentDescription:
      "Enter your payment information below to securely complete your donation.",

    eventPaymentTitle: "Complete event registration",

    eventPaymentDescription:
      "Complete your existing event registration payment.",

    paymentTotal: "Total",

    paymentCancel: "Cancel payment",

    paymentProcessing: "Processing payment...",

    paymentSuccessTitle: "Thank you for your donation",

    paymentSuccessDescription:
      "Your payment was successful and your donation has been accepted.",

    paymentSuccessEmail: "You will receive a confirmation email shortly.",

    eventSuccessTitle: "Registration payment successful",

    eventSuccessDescription:
      "Your payment was successful and your event registration has been accepted.",

    queuedDescription: "Your payment is now queued for processing.",

    safeToLeave:
      "You may safely leave this page. Processing will continue in the background.",

    paymentDone: "Back to home",

    backToEvents: "Back to events",

    paymentProcessingTitle: "Your payment is processing",

    paymentProcessingDescription:
      "Your payment has been submitted and is still being processed. We'll send you an email once it has been confirmed.",

    paymentCancelError: "We could not cancel the payment. Please try again.",

    paymentInvalidTitle: "Payment session unavailable",

    paymentInvalidDescription:
      "This payment session is no longer valid and cannot be safely continued. Please return and start a new payment.",

    confirmEmailLabel: "Confirm email address",

    confirmEmailPlaceholder: "Enter your email address again",

    emailsDoNotMatch: "Email addresses do not match.",
  },

  mn: {
    donationTitle: "Хандив өгөх",

    amountLabel: "Хандивын хэмжээ",
    otherAmount: "Бусад",

    amountPlaceholder: "Дүн оруулна уу",

    amountDecimalPlaces:
      "Дүнг аравтын бутархайн дараа хамгийн ихдээ 2 оронтой оруулна уу. Жишээ нь: $25.50.",

    amountMinimum: "Хандивын доод хэмжээ $1.00 CAD байна.",

    detailsTitle: "Таны мэдээлэл",

    emailLabel: "Имэйл хаяг",

    emailPlaceholder: "Имэйл хаягаа оруулна уу",

    firstNameLabel: "Нэр",

    firstNamePlaceholder: "Нэрээ оруулна уу",

    lastNameLabel: "Овог",

    lastNamePlaceholder: "Овгоо оруулна уу",

    anonymousLabel: "Нэрээ нууцлах",

    messageTitle: "Зурвас",

    messageLabel: "Зурвас нэмэх (заавал биш)",

    messagePlaceholder: "Та ямар нэгэн хөтөлбөр, арга хэмжээг дэмжихийг хүсэж байна уу?",

    total: "Нийт",

    checkout: "Төлбөр рүү үргэлжлүүлэх",

    processing: "Төлбөр бэлдэж байна...",

    required: "Шаардлагатай мэдээллийг бөглөнө үү.",

    duplicateRequest: "Энэ хүсэлтийг боловсруулж байна. Шинэ төлбөр үүсгээгүй. Түр хүлээгээд дахин оролдоно уу.",
    error: "Төлбөрийг шалгаж чадсангүй. Түр хүлээгээд дахин оролдоно уу.",

    existingPaymentTitle: "Танд үргэлжилж буй төлбөр байна",

    existingPaymentDescription: "Таны одоогийн сесстэй холбоотой төлбөр байна.",

    existingDonationDescription:
      "Танд үргэлжилж буй хандивын төлбөр байна. Та уг төлбөрийг үргэлжлүүлэх эсвэл цуцлаад дахин эхлэх боломжтой.",

    existingEventDescription:
      "Танд үргэлжилж буй арга хэмжээний бүртгэлийн төлбөр байна. Шинэ хандив эхлүүлэхээс өмнө уг төлбөрийг дуусгах эсвэл цуцална уу.",

    existingPaymentType: "Төрөл",

    existingPaymentAmount: "Дүн",

    existingPaymentEmail: "Имэйл",

    existingPaymentInitiative: "Арга хэмжээ / хөтөлбөр",

    existingPaymentRegistrant: "Бүртгүүлэгч",
    existingPaymentPayer: "Төлөгч",
    existingPaymentMissingDetails: "Оруулаагүй",

    existingPaymentAttendees: "Оролцогчид",

    donation: "Хандив",

    eventRegistration: "Арга хэмжээний бүртгэл",

    continueExisting: "Төлбөрийг үргэлжлүүлэх",

    cancelling: "Цуцалж байна…",
    cancelExisting: "Цуцлаад дахин эхлэх",

    cancellingPayment: "Төлбөр цуцалж байна…",

    paymentTitle: "Хандиваа дуусгах",

    paymentDescription:
      "Хандиваа аюулгүй дуусгахын тулд төлбөрийн мэдээллээ доор оруулна уу.",

    eventPaymentTitle: "Арга хэмжээний бүртгэлээ дуусгах",

    eventPaymentDescription:
      "Үргэлжилж буй арга хэмжээний бүртгэлийн төлбөрөө дуусгана уу.",

    paymentTotal: "Нийт",

    paymentCancel: "Төлбөр цуцлах",

    paymentProcessing: "Төлбөр боловсруулж байна...",

    paymentSuccessTitle: "Хандив өгсөнд баярлалаа",

    paymentSuccessDescription:
      "Таны төлбөр амжилттай болж, хандив хүлээн авлаа.",

    paymentSuccessEmail: "Баталгаажуулах имэйл удахгүй танд илгээгдэх болно.",

    eventSuccessTitle: "Бүртгэлийн төлбөр амжилттай",

    eventSuccessDescription:
      "Таны төлбөр амжилттай болж, арга хэмжээний бүртгэл хүлээн авлаа.",

    queuedDescription: "Таны төлбөр одоо боловсруулалтын дараалалд орлоо.",

    safeToLeave:
      "Та энэ хуудсыг аюулгүй хааж болно. Боловсруулалт цаана үргэлжилнэ.",

    paymentDone: "Нүүр хуудас руу",

    backToEvents: "Арга хэмжээнүүд рүү",

    paymentProcessingTitle: "Таны төлбөр боловсруулагдаж байна",

    paymentProcessingDescription:
      "Таны төлбөр илгээгдсэн бөгөөд одоогоор боловсруулагдаж байна. Баталгаажмагц бид танд имэйл илгээнэ.",

    paymentCancelError: "Төлбөрийг цуцалж чадсангүй. Дахин оролдоно уу.",

    paymentInvalidTitle: "Төлбөрийн сесс ашиглах боломжгүй",

    paymentInvalidDescription:
      "Энэ төлбөрийн сесс цааш үргэлжлүүлэх боломжгүй болсон байна. Буцаж шинэ төлбөр эхлүүлнэ үү.",

    confirmEmailLabel: "Имэйл хаягаа баталгаажуулах",

    confirmEmailPlaceholder: "Имэйл хаягаа дахин оруулна уу",

    emailsDoNotMatch: "Имэйл хаягууд таарахгүй байна.",
  },
};

