// Types

type InvoiceStatusParameter = 'open' | 'overdue' | 'paid' | 'unsent' | 'creditloss' | 'rejected';
type InvoiceSubStatusParameter = 'open' | 'overdue' | 'reminded' | 'requested' | 'collected';
type SalesInvoiceListInvoiceStatus =
  | 'open'
  | 'paid'
  | 'unsent'
  | 'creditloss'
  | 'rejected'
  | 'archived'
  | 'undelivered'
  | 'delivered'
  | 'billed';
type SalesInvoiceInvoiceStatus =
  | 'open'
  | 'paid'
  | 'unsent'
  | 'overdue'
  | 'reminded'
  | 'requested'
  | 'collected'
  | 'creditloss'
  | 'rejected'
  | 'archived'
  | 'undelivered'
  | 'delivered'
  | 'billed';
export type VatCode =
  | 'NONE'
  | 'KOOS'
  | 'EUOS'
  | 'EUUO'
  | 'EUPO'
  | '100'
  | 'KOMY'
  | 'EUMY'
  | 'EUUM'
  | 'EUPM312'
  | 'EUPM309'
  | 'MUUL'
  | 'EVTO'
  | 'EVPO'
  | 'RAMY'
  | 'RAOS'
  | 'EVRO';

/*
 * RESOURCE
 * salesinvoicelist.nv
 */

export interface SalesInvoiceListParameters {
  /** Ei arvoa kun haetaan myyntilaskulistaa ja 'preinvoice' kun haetaan tilauslistaa */
  listType?: '' | 'preinvoice';
  /** Rajaa kaikki laskut/tilaukset jälkeen annetun tietokannan id:n */
  invoicesAboveNetvisorKey?: number;
  /** Laskut/tilaukset, joissa päivämäärä suurempi tai yhtäsuuri (YYYY-MM-DD) */
  beginInvoiceDate?: string;
  /** Laskut/tilaukset, joissa päivämäärä pienempi tai yhtäsuuri (YYYY-MM-DD) */
  endInvoiceDate?: string;
  /** Rajaa listan lasku-/tilausnumerolla */
  invoiceNumber?: string;
  /** Rajaa listan laskun tilalla (ei käytetä tilauksiin). Hakee sekä InvoiceStatus kentästä että SubStatus attribuutista. */
  invoiceStatus?: InvoiceStatusParameter | InvoiceSubStatusParameter;
  /** Hakee myyntilaskut, joita on muutettu annetun päivämäärän jälkeen */
  lastModifiedStart?: string;
  /** Hakee myyntilaskut, joita on muutettu ennen annettua päivämäärää */
  lastModifiedEnd?: string;
  /** Rajaa myyntilaskuerässä tuodut myyntilaskut annetun erä ID:n mukaisesti. */
  salesInvoiceBatchId?: number;
  /** Rajaa listan asiakaskoodilla */
  customerCode?: string;
  /** Rajaa listan asiakkaan Netvisor ID:llä */
  customerNetvisorKey?: number;
  /** Rajaa listaan myyntilaskut aputoiminimen nimellä */
  secondName?: string;
  /** Rajaa listaan myyntilaskut aputoiminimen Netvisor ID:llä */
  secondNameNetvisorKey?: number;
  /** Rajaa listaan myyntilaskut asiakkaan laskutusmaan mukaan */
  invoicingCustomerCountryCode?: string;
  /** Arvolla 1 palautetaan laskun sisäinen kommentti. Arvolla 2 palautetaan laskun valuuttasumma ja avoin valuuttasumma. Arvolla 3 palautetaan kaikki edellämainitut. */
  replyOption?: 1 | 2 | 3;
  /** Parametria käytettäessä tulee käyttää myös parametreja lastmodifiedstart ja lastmodifiedend.
   * Arvolla 1 pyyntö palauttaa myyntilaskut, joilla on muuttuneita (muokattuja tai uusia) suorituksia aikavälillä. */
  includeModifiedPayments?: 1;
}

export interface SalesInvoiceListItem {
  netvisorKey: number;
  invoiceNumber: string;
  invoiceDate: {
    value: string;
    attr: { format: 'ansi' };
  };
  invcoiceDueDate: {
    value: string;
    attr: { format: 'ansi' };
  };
  invoiceStatus: {
    value: SalesInvoiceListInvoiceStatus;
    attr: { substatus?: InvoiceSubStatusParameter; isincollection: number };
  };
  CustomerNetvisorKey: number;
  customerCode: string;
  customerName: string;
  referenceNumber: string;
  invoiceSum: number;
  openSum: number;
  uri: string;
  additionalInformation?: {
    privateComment?: string;
    invoiceCurrencySum?: {
      value: number;
      attr: { currencycode: string; type: 'ISO-4217' };
    };
    openCurrencySum?: {
      value: number;
      attr: { currencycode: string; type: 'ISO-4217' };
    };
  };
}

/*
 * RESOURCE
 * getsalesinvoice.nv
 */

export interface GetSalesInvoiceParameters {
  /** Haettavan laskun Netvisor tunnus (Huom. ei pakollinen jos annetaan parametrille netvisorkeylist arvo; vaihtoehtoinen parametri netvisorkeylist:in kanssa) */
  netvisorKey?: number;
  /** Jos ei anneta parametria, tekee saman kuin jos antaa pdfimage=lastsentprintservice
  palauttaa mahdollisen tulostuspalveluun lähetetyn pdf:n LastSentInvoicePDFBase64Data-kentässä
  palauttaa laskun kuvan pdf-muodossa LastSentInvoicePDFBase64Data-kentässä
  ei palauta mitään */
  pdfImage?: 'lastsentprintservice' | 'pdf' | 'nopdf';
  /** Palauttaa myyntilaskullakin näkyvän tulostus/lähetyshistoriatiedon ProcessHistory-elementissä */
  showProcessHistory?: 0 | 1;
  /** Palauttaa kaikki laskun liitteet Base64-enkoodattuna */
  includeAttachments?: 0 | 1;
  /** Palauttaa InvoiceLine aggregaatin sisään laskun kommenttirivit */
  showCommentLines?: 0 | 1;
  /** Palauttaa yhdessä pyynnössä täydet tiedot kaikista halutuista laskuista, max. 500 ID:tä (Huom. vaihtoehtoinen parametrin netvisorkey kanssa, vain toinen annetaan) */
  netvisorKeyList?: string;
  /** Palauttaa myyntilaskua noudettaessa laskulle liittyvät tilaukset. */
  includeDocuments?: 0 | 1;
  /** Palauttaa lisäkenttiä myyntilaskun noudossa seuraavasti:
  arvolla 1: Events (ks. dokumentaatio alta)
  arvolla 2: Accrual
  arvolla 3: Events + Accrual
  arvolla 4: Factoring
  arvolla 5: Events + Factoring
  arvolla 8: PaymentPlan
  arvolla 16: CreditedInvoice NetvisorKey ja InvoiceNumber eli hyvityslaskulla tieto mikä lasku on hyvitetty.Tieto palautuu, kun hyvitys on tehty Netvisorin käyttöliittymässä myyntilaskulta.
  arvolla 32: Palauttaa tiedon hyvitetystä tai hyvitettävästä laskusta, johon kohdistettu
  arvolla 63: Palauttaa kaikki replyoption liput */
  replyOption?: number;
}

export interface GetSalesInvoiceSalesInvoice {
  salesInvoiceNetvisorKey: string;
  salesInvoiceNumber: string;
  salesInvoiceDate: {
    value: string;
    attr: { format: 'ansi' };
  };
  salesInvoiceEventDate: {
    value?: string;
    attr: { format: 'ansi' };
  };
  salesInvoiceValueDate: {
    value: string;
    attr: { format: 'ansi' };
  };
  salesInvoiceDeliveryDate: {
    value: string;
    attr: { format: 'ansi' };
  };
  salesInvoiceDueDate: {
    value: string;
    attr: { format: 'ansi' };
  };
  salesInvoiceReferencenumber: string;
  salesInvoiceAmount: {
    value: number;
    attr: { iso4217currencycode?: string; currencyrate?: number };
  };
  foreignCurrencyAmount?: number;
  salesInvoiceCollectionCost?: number;
  sellerIdentifier: {
    value: string;
    attr: { type: 'name' };
  };
  invoiceStatus: {
    value: string;
    attr: { status: SalesInvoiceInvoiceStatus };
  };
  invoiceVoucher?: {
    value: string;
    attr: { netvisorkey: string };
  };
  salesInvoiceFreeTextBeforeLines: string;
  salesInvoiceFreeTextAfterLines: string;
  salesInvoiceOurReference: string;
  salesInvoiceYourReference: string;
  salesInvoicePrivateComment: string;
  salesInvoiceAgreementIdentifier: string;
  invoicingCustomerCode: string;
  invoicingCustomerName: string;
  invoicingCustomerNameExtension: string;
  invoicingCustomerNetvisorKey: string;
  invoicingCustomerOrganizationIdentifier: string;
  invoicingCustomerAddressline: string;
  invoicingCustomerAdditionalAddressLine: string;
  invoicingCustomerPostnumber: string;
  invoicingCustomerTown: string;
  invoicingCustomerCountryCode: {
    value: string;
    attr: { 'iso-3166': string };
  };
  invoicingCustomerInCollectionProhibitation: number;
  matchPartialPaymentsByDefault: string;
  deliveryAddressName: string;
  deliveryAddressLine: string;
  deliveryAddressPostnumber: string;
  deliveryAddressTown: string;
  deliveryAddressCountryCode: string;
  deliveryMethod: string;
  deliveryTerm: string;
  paymentTermNetDays: string;
  paymentTermCashDiscountDays: string;
  paymentTermCashDiscount: {
    value: string;
    attr: { type: 'percentage' };
  };
  waybillIdentifier: string;
  deliveryToCustomerDate?: {
    value: string;
    attr: { format: 'ansi' };
  };
  deliveryToCustomerWeek?: string;
  taxHandlingClause: {
    value: string;
    attr: { netvisorkey: string };
  };
  deliveryOfficeIdentifier: string;
  contactPersonNetvisorKey?: number;
  contactPersonFirstName?: string;
  contactPersonLastName?: string;
  contactPersonPhoneNumber?: string;
  contactPersonEmail?: string;
  lastSentInvoicePDFBase64Data?: string;
  creditedInvoiceNetvisorKey?: number;
  invoiceLines: {
    invoiceLine: {
      salesInvoiceProductLine?: GetSalesInvoiceSalesInvoiceProductLine[];
      salesInvoiceCommentLine?: GetSalesInvoiceSalesInvoiceCommentLine[];
    };
  };
  salesInvoiceAttachments?: {
    salesInvoiceAttachment: GetSalesInvoiceAttachment[];
  };
  documents?: {
    salesOrder?: {
      netvisorKey: number;
      orderNumber: number;
    };
    salesInvoice?: {
      netvisorKey: number;
      invoiceNumber: number;
    };
  }[];
  processHistory?: {
    processHistoryLine: SalesInvoiceProcessHistoryLine[];
  };
}

export interface GetSalesInvoiceSalesInvoiceProductLine {
  netvisorKey: string;
  productIdentifier: {
    value: string;
    attr: { type: 'customer' };
  };
  productName: string;
  productNetvisorKey: string;
  productUnitPrice: number;
  productPurchasePrice: number;
  productVatPercentage: {
    value: string;
    attr: { vatcode: VatCode };
  };
  productPrimaryEanCode: string;
  productSecondaryEanCode: string;
  salesInvoiceProductLineQuantity: number;
  salesInvoiceProductLineUnit: string;
  salesInvoiceProductLineDeliveryDate?: string;
  salesInvoiceProductLineDiscountPercentage: number;
  salesInvoiceProductLineFreeText: string;
  salesInvoiceProductLineVatSum: number;
  salesInvoiceProductLineSum: number;
  salesInvoiceProductLineInventoryID?: number;
  salesInvoiceProductLineInventoryName?: string;
  accountingAccountSuggestion: number | null;
  accountingAccountSuggestionAccountNumber: number | null;
  dimension?: SalesInvoiceDimension[];
  provisionPercentage: number;
  orderNumber?: string;
}

export interface GetSalesInvoiceSalesInvoiceCommentLine {
  comment: string;
}

interface SalesInvoiceDimension {
  dimensionName: string;
  dimensionItem: string;
  /**Dimension item code (when this is given, the dimensionitem element is ignored) */
  dimensionItemCode?: string;
  /**Dimension item name (when this is given, the dimensionitem element is ignored) */
  dimensionItemName?: string;
}

interface GetSalesInvoiceAttachment {
  mimeType: string;
  attachmentDescription: string;
  fileName: string;
  documentData: string;
}

interface SalesInvoiceProcessHistoryLine {
  processedTimeStamp: {
    value: string;
    attr: { format: 'ansi' };
  };
  materialTypeName: string;
  userName: string;
  processChannelName: string;
  processStatus: string;
}

/*
 * RESOURCE
 * salesinvoice.nv
 */

export interface SalesInvoiceParameters {
  method: 'add' | 'edit';
  id?: number;
  /** Prevents new dimension headers and dimension items from being created automatically.
   * Returns an error if the specified dimension item does not exist.
   * 1 = blocking enabled */
  useOnlyExistingDimensions?: number;
}

export interface SalesInvoice {
  /** If not given, Netvisor will create invoice number automatically */
  salesInvoiceNumber?: number;
  salesInvoiceDate: {
    value: string;
    attr: { format: 'ansi' };
  };
  salesInvoiceEventDate?: {
    value: string;
    attr: { format: 'ansi' };
  };
  /** paymentTerm, paymentTermNetDays or salesInvoiceDueDate must be given */
  salesInvoiceDueDate?: {
    value: string;
    attr: { format: 'ansi' };
  };
  salesInvoiceValueDate?: {
    value: string;
    attr: { format: 'ansi' };
  };
  salesInvoiceDeliveryDate?: {
    value: string;
    attr: { format: 'ansi' };
  };
  /** Date or weeknumber (2020-W12) */
  salesInvoiceDeliveryToCustomerDate?: {
    value: string;
    attr: {
      format: 'ansi';
      type: 'date' | 'weeknumber';
    };
  };
  salesInvoiceWaybillIdentifier?: string;
  /** Can be used ONLY on sales order */
  salesInvoiceProductPackagePallet?: {
    value: number;
    attr: {
      type: string;
      amount?: string;
    };
  };
  salesInvoiceReferenceNumber?: string;
  /** If given, this amount will be used and total sum will NOT be calculated from product lines */
  salesInvoiceAmount:
    | {
        value: number;
        attr: {
          iso4217CurrencyCode?: string;
          currencyRate?: string;
          priceType?: 'netvisor' | 'customer';
        };
      }
    | '';
  sellerIdentifier?: {
    value: string;
    attr: { type: 'netvisor' | 'customer' };
  };
  sellerName?: string;
  invoiceType?: 'invoice' | 'order' | 'invoicedraft';
  /** Draft: ''; Invoice: 'open' | 'unsent'; Order: 'delivered' | 'undelivered'*/
  salesInvoiceStatus: {
    value: '' | 'open' | 'unsent' | 'delivered' | 'undelivered';
    attr: { type: 'netvisor' };
  };
  salesInvoiceFreeTextBeforeLines?: string;
  salesInvoiceFreeTextAfterLines?: string;
  salesInvoiceOurReference?: string;
  salesInvoiceYourReference?: string;
  salesInvoicePrivateComment?: string;
  invoicingCustomerIdentifier: {
    value: string;
    attr: {
      type: 'netvisor' | 'customer' | 'organizationunitnumber';
      contactpersonid?: string;
    };
  };
  invoicingCustomerName?: string;
  invoicingCustomerNameExtension?: string;
  invoicingCustomerAddressLine?: string;
  invoicingCustomerAdditionalAddressLine?: string;
  invoicingCustomerPostNumber?: string;
  invoicingCustomerTown?: string;
  invoicingCustomerCountryCode?: {
    value: string;
    attr?: { type: 'ISO-3166' };
  };
  /** If type attribute is used, new office will be created to Netvisor. If new office is created, all the delivery information must be given. */
  officeIdentifier?:
    | {
        value: string;
        attr: { type: 'automatic' };
      }
    | string;
  deliveryOffice?: {
    value: string;
    attr: { type: 'customer' | 'netvisor' };
  };
  deliveryAddressName?: string;
  deliveryAddressLine?: string;
  deliveryAddressPostNumber?: string;
  deliveryAddressTown?: string;
  deliveryAddressCountryCode?: {
    value: string;
    attr: { type: 'ISO-3166' };
  };
  deliveryMethod?: string;
  deliveryTerm?: string;
  salesInvoiceTaxHandlingType?: string;
  /** paymentTerm, paymentTermNetDays or salesInvoiceDueDate must be given */
  paymentTerm?: {
    value: number;
    attr: { type: 'netvisor' | 'customerdefault' | 'companydefault' | 'default' };
  };
  /** paymentTerm, paymentTermNetDays or salesInvoiceDueDate must be given */
  paymentTermNetDays?: number;
  paymentTermCashDiscountDays?: number;
  paymentTermCashDiscount?: {
    value: number;
    attr: { type: 'percentage' };
  };
  expectPartialPayments?: 0 | 1;
  overrideVoucherSalesReceivablesAccountNumber?: number;
  salesInvoiceAgreementIdentifier?: string;
  /** type 'netvisor': '1' | '2'; type 'customer': 'Lasku + tilisiirto' | 'Lasku' */
  printChannelFormat?: {
    value: '1' | '2' | 'Lasku + tilisiirto' | 'Lasku';
    attr: {
      type: 'netvisor' | 'customer';
    };
  };
  secondName?: {
    value: string;
    attr: { type: 'netvisor' | 'customer' };
  };
  overrideRateOfOverdue?: number;
  orderNumber?: string;
  proposedAccount?: {
    value: number;
    attr: { type: 'customer' };
  };
  accountDimensionText?: string;
  /** Only positive values and 0 allowed */
  collectionCost?: number;
  isThirdPartySales?: 0 | 1;
  invoiceLines: {
    /** Sales invoice lines will be in the same order as they are in the array. At least one item must be given to invoiceLine array. */
    invoiceLine: (SalesInvoiceProductLine | SalesInvoiceCommentLine | SalesInvoiceSubLine)[];
  };
  invoiceVoucherLines?: SalesInvoiceVoucherLine[];
  accuralRule?: SalesInvoiceAccrualRule;
  salesInvoiceAttachments?: SalesInvoiceAttachment[];
  customTags?: Tag[];
}

export interface SalesInvoiceProductLine {
  salesInvoiceProductLine: {
    productIdentifier: {
      value: string;
      attr: { type: 'customer' | 'netvisor' | 'primaryeancode' | 'secondaryeancode' };
    };
    /** If left empty, Netvisor's product name will be used */
    productName: string;
    productUnitPrice: {
      value: number;
      attr: { type: 'net' | 'gross' };
    };
    productUnitPurchasePrice?: {
      value: number;
      attr: { type: 'net' };
    };
    productVatPercentage: {
      value: number;
      attr: { vatcode: VatCode };
    };
    salesInvoiceProductLineQuantity: number;
    /** Give either just a number value OR only the attribute without number value (then customer's own discount percent is used) */
    salesInvoiceProductLineDiscountPercentage?:
      | {
          attr: { type: 'netvisor' };
        }
      | number;
    salesInvoiceProductLineFreetext?: string;
    /** If used, remember to give salesInvoiceProductLineSum as well or else these values will NOT be used */
    salesInvoiceProductLineVatSum?: number;
    /** If used, remember to give salesInvoiceProductLineVatSum as well or else these values will NOT be used */
    salesInvoiceProductLineSum?: number;
    salesInvoiceProductLineInventoryId?: number;
    accountingAccountSuggestion?: number;
    dimension?: SalesInvoiceDimension[];
    provisionPercentage?: number;
    accrualrule?: SalesInvoiceAccrualRule;
    productUnitName?: string;
    deliveryDate?: {
      value: string;
      attr: { format: 'ansi' };
    };
    orderNumber?: string;
    proposedAccount?: {
      value: number;
      attr: { type: 'customer' };
    };
    accountDimensionText?: string;
  };
}

export interface SalesInvoiceCommentLine {
  salesInvoiceCommentLine: {
    comment: string;
  };
}

export interface SalesInvoiceSubLine {
  salesInvoiceSubLine: {
    sublineArticleIdentifier?: string;
    sublineArticleName: string;
    sublineDescription?: string;
    sublineUnitCode?: string;
    sublineUnitPrice?: number;
    sublineDeliveredQuantity?: number;
    sublineDiscountPercent?: number;
    sublineVatPercent?: number;
    sublineSum?: number;
    sublineVatSum?: number;
  };
}

export interface SalesInvoiceVoucherLine {
  voucherLine: {
    lineSum: {
      value: number;
      attr: { type: 'net' | 'gross' };
    };
    description?: string;
    accountNumber: string;
    vatPercent: {
      value: number;
      attr: { vatcode: VatCode };
    };
    dimension?: SalesInvoiceDimension[];
  };
}

export interface SalesInvoiceAccrualRule {
  startmonth: number;
  startyear: number;
  endmonth?: number;
  endyear?: number;
  divisioncurvename?: string;
}

export interface SalesInvoiceAttachment {
  salesInvoiceAttachment: {
    mimeType: string;
    attachmentDescription: string;
    fileName: string;
    documentData: {
      value: string;
      attr: { type: 'finvoice' | 'pdf' };
    };
    /** Do not give this property if documenData type is 'finvoice' */
    printbydefault?: 0 | 1;
  };
}

export interface Tag {
  tag: {
    tagName: string;
    tagValue: {
      value: string;
      attr: { type: 'float' | 'date' | 'text' | 'enum' };
    };
  };
}

/*
 * RESOURCE
 * updatesalesinvoicestatus.nv
 */

export interface UpdateSalesInvoiceStatusParameters {
  netvisorKey?: number;
  netvisorKeyList?: string;
  status: 'open' | 'paid' | 'unsent' | 'overdue' | 'reminded' | 'requested' | 'collected' | 'creditloss';
}

export interface DeletedSalesInvoices {
  deletedsalesinvoices: {
    deletedsalesinvoice: DeletedSalesInvoice[];
  };
}

export interface DeletedSalesInvoice {
  netvisorkey: string;
  deletedate: {
    value: string;
    attr: {
      format: string;
    };
  };
}

export interface DeletedSalesOrders {
  deletedsalesorders: {
    deletedsalesorder: DeletedSalesInvoice[];
  };
}
